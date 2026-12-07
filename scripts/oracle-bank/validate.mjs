#!/usr/bin/env node
/**
 * Validates a candidate batch JSON against:
 *  - Schema & canonical crystal/category/theme/position integrity
 *  - Length & formatting cleanliness (no HTML/control chars)
 *  - Essential common-sense guardrails (no clinical prescription, death/tragedy, alarmism)
 *  - Exact & near-duplicate detection against approved bank + within the batch
 *  - PT <-> EN completeness
 *
 * Produces:
 *  - Updated candidate JSON with validation status ("pass" | "warn" | "reject") & notes
 *  - Human-friendly Markdown review file in content-bank/review/<batch-id>.md
 *
 * Usage:
 *   node scripts/oracle-bank/validate.mjs content-bank/candidates/<batch>.json
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  POUCH_CATEGORIES,
  LITHO_THEMES,
  VALID_TONES,
  LITHO_POSITIONS,
  checkGuardrails,
  findMatchingPouchStone,
  lexicalSimilarity,
  openingKey,
} from "./editorial-rules.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const APPROVED_DIR = path.join(ROOT, "content-bank", "approved");
const REVIEW_DIR = path.join(ROOT, "content-bank", "review");

const SIM_REJECT_THRESHOLD = 0.72;
const SIM_WARN_THRESHOLD = 0.54;
const CONTROL_OR_HTML_RE = /[\x00-\x1f\x7f<>]/;

function loadExistingCorpus(batchType, approvedDir) {
  const items = [];
  if (batchType === "pouches") {
    const data = JSON.parse(fs.readFileSync(path.join(approvedDir, "pouches.json"), "utf-8"));
    for (const [cat, arr] of Object.entries(data.categories || {})) {
      for (const item of arr) {
        items.push({ id: item.id, scope: cat, pt: item.text.pt, en: item.text.en });
      }
    }
  } else {
    const data = JSON.parse(fs.readFileSync(path.join(approvedDir, "lithomancy.json"), "utf-8"));
    for (const stone of data.stones || []) {
      for (const theme of LITHO_THEMES) {
        if (stone.base && stone.base[theme]) {
          items.push({
            id: stone.base[theme].id,
            scope: `${stone.key}:${theme}`,
            pt: stone.base[theme].pt,
            en: stone.base[theme].en,
          });
        }
        for (const pos of ["0", "1", "2"]) {
          for (const entry of (stone.positions?.[theme]?.[pos]) || []) {
            items.push({
              id: entry.id,
              scope: `${stone.key}:${theme}:${pos}`,
              pt: entry.pt,
              en: entry.en,
            });
          }
        }
      }
    }
    for (const theme of LITHO_THEMES) {
      for (const c of (data.closings?.[theme]) || []) {
        items.push({ id: c.id, scope: `closing:${theme}`, pt: c.pt, en: c.en });
      }
    }
  }
  return items;
}

export function validateBatch(batch, { approvedDir = APPROVED_DIR } = {}) {
  const approvedLitho = JSON.parse(fs.readFileSync(path.join(approvedDir, "lithomancy.json"), "utf-8"));
  const validStoneKeys = new Set((approvedLitho.stones || []).map((s) => s.key));

  const existing = loadExistingCorpus(batch.type, approvedDir);
  const openingCounts = new Map();
  for (const ex of existing) {
    const op = openingKey(ex.pt);
    if (op) openingCounts.set(op, (openingCounts.get(op) || 0) + 1);
  }

  const acceptedSoFar = [];
  const results = [];
  const counts = { pass: 0, warn: 0, reject: 0 };

  for (const rawItem of batch.items || []) {
    const errors = [];
    const warnings = [];
    const ptText = String(batch.type === "pouches" ? rawItem.text?.pt : rawItem.pt || "").trim();
    const enText = String(batch.type === "pouches" ? rawItem.text?.en : rawItem.en || "").trim();

    if (!rawItem.id) errors.push("ID ausente");
    if (!ptText || !enText) errors.push("Texto PT ou EN ausente");
    if (CONTROL_OR_HTML_RE.test(ptText) || CONTROL_OR_HTML_RE.test(enText)) {
      errors.push("Contém HTML ou caracteres de controle");
    }

    // Length bounds (short poetic style)
    const minChars = batch.type === "litho-closings" ? 28 : 40;
    const maxChars = batch.type === "pouches" ? 210 : 195;
    if (ptText.length < minChars || ptText.length > maxChars) {
      warnings.push(`Tamanho PT (${ptText.length} chars) fora da faixa ideal (${minChars}–${maxChars})`);
    }
    if (enText.length < minChars || enText.length > maxChars + 25) {
      warnings.push(`Tamanho EN (${enText.length} chars) fora da faixa ideal`);
    }
    if (ptText.length > 0 && enText.length > 0) {
      const ratio = enText.length / ptText.length;
      if (ratio < 0.55 || ratio > 1.75) {
        warnings.push(`Equivalência PT/EN desbalanceada (razão ${ratio.toFixed(2)})`);
      }
    }

    // Type-specific schema checks
    if (batch.type === "pouches") {
      if (!POUCH_CATEGORIES.includes(rawItem.category)) {
        errors.push(`Categoria inválida: ${rawItem.category}`);
      } else if (!findMatchingPouchStone(rawItem.category, rawItem.stone?.pt, rawItem.stone?.en)) {
        errors.push(`Cristal não permitido para ${rawItem.category}: ${rawItem.stone?.pt} / ${rawItem.stone?.en}`);
      }
    } else if (batch.type === "litho-stones") {
      if (!validStoneKeys.has(rawItem.stoneKey)) errors.push(`Pedra desconhecida: ${rawItem.stoneKey}`);
      if (!LITHO_THEMES.includes(rawItem.theme)) errors.push(`Tema inválido: ${rawItem.theme}`);
      if (![0, 1, 2].includes(Number(rawItem.position))) errors.push(`Posição inválida: ${rawItem.position}`);
    } else if (batch.type === "litho-closings") {
      if (!LITHO_THEMES.includes(rawItem.theme)) errors.push(`Tema inválido: ${rawItem.theme}`);
    } else {
      errors.push(`Tipo de lote desconhecido: ${batch.type}`);
    }

    if (rawItem.tone && !VALID_TONES.includes(rawItem.tone)) {
      warnings.push(`Tom desconhecido (${rawItem.tone}); será ajustado para "serena"`);
    }

    // Essential common-sense safety guardrails
    const guardrailHits = checkGuardrails(ptText, enText);
    for (const hit of guardrailHits) {
      errors.push(`${hit.reason} [${hit.code}]`);
    }

    // Duplicate & near-duplicate check against approved bank + prior candidates
    let maxSim = 0;
    let simTarget = null;
    for (const ref of [...existing, ...acceptedSoFar]) {
      const simPt = lexicalSimilarity(ptText, ref.pt);
      const simEn = lexicalSimilarity(enText, ref.en);
      const best = Math.max(simPt, simEn);
      if (best > maxSim) {
        maxSim = best;
        simTarget = ref.id;
      }
    }
    if (maxSim >= SIM_REJECT_THRESHOLD) {
      errors.push(`Duplicata ou muito semelhante a ${simTarget} (similaridade ${(maxSim * 100).toFixed(0)}%)`);
    } else if (maxSim >= SIM_WARN_THRESHOLD) {
      warnings.push(`Semelhança moderada com ${simTarget} (${(maxSim * 100).toFixed(0)}%)`);
    }

    // Repetitive opening check
    const op = openingKey(ptText);
    const opCount = openingCounts.get(op) || 0;
    if (op && opCount >= 4) {
      warnings.push(`Abertura "${op}..." já aparece ${opCount}× no acervo`);
    }

    const status = errors.length > 0 ? "reject" : warnings.length > 0 ? "warn" : "pass";
    counts[status] += 1;

    if (status !== "reject") {
      acceptedSoFar.push({ id: rawItem.id, pt: ptText, en: enText });
      if (op) openingCounts.set(op, opCount + 1);
    }

    results.push({
      ...rawItem,
      tone: VALID_TONES.includes(rawItem.tone) ? rawItem.tone : "serena",
      validation: {
        status,
        maxSimilarity: maxSim,
        similarTo: simTarget,
        errors,
        warnings,
      },
    });
  }

  return {
    ...batch,
    validatedAt: new Date().toISOString(),
    summary: counts,
    items: results,
  };
}

export function renderReviewMarkdown(validatedBatch) {
  const lines = [
    `# Revisão Humana — Lote \`${validatedBatch.batchId}\``,
    "",
    `- **Tipo:** \`${validatedBatch.type}\``,
    `- **Gerado em:** ${validatedBatch.generatedAt || "n/a"}`,
    `- **Modelo:** ${validatedBatch.model || "n/a"}`,
    `- **Resumo da validação:** ✅ ${validatedBatch.summary.pass} aprovadas automaticamente | ⚠️ ${validatedBatch.summary.warn} com aviso | ❌ ${validatedBatch.summary.reject} rejeitadas`,
    "",
    "> **Como revisar:** desmarque `[ ]` qualquer mensagem que não quiser publicar (ou edite o texto no JSON do lote antes de aprovar). Itens marcados com ❌ já vêm desmarcados por padrão.",
    "> Para publicar os itens marcados, rode:",
    `> \`node scripts/oracle-bank/approve.mjs content-bank/candidates/${validatedBatch.batchId}.json\``,
    "",
    "---",
    "",
  ];

  for (const item of validatedBatch.items) {
    const st = item.validation?.status || "pass";
    const checked = st === "reject" ? " " : "x";
    const badge = st === "pass" ? "✅" : st === "warn" ? "⚠️" : "❌";
    let meta = `\`${item.id}\``;
    if (validatedBatch.type === "pouches") {
      meta += ` · **${item.category}** · ${item.stone?.pt} / ${item.stone?.en} · tom: *${item.tone}*`;
    } else if (validatedBatch.type === "litho-stones") {
      const posLabel = LITHO_POSITIONS[item.theme]?.[item.position]?.pt || item.position;
      meta += ` · **${item.stoneKey}** · ${item.theme} · pos ${Number(item.position) + 1} (${posLabel}) · tom: *${item.tone}*`;
    } else {
      meta += ` · encerramento **${item.theme}** · tom: *${item.tone}*`;
    }
    const pt = validatedBatch.type === "pouches" ? item.text?.pt : item.pt;
    const en = validatedBatch.type === "pouches" ? item.text?.en : item.en;

    lines.push(`- [${checked}] ${badge} ${meta}`);
    lines.push(`  - **PT:** ${pt}`);
    lines.push(`  - **EN:** ${en}`);
    for (const err of item.validation?.errors || []) {
      lines.push(`  - ❌ *Erro:* ${err}`);
    }
    for (const warn of item.validation?.warnings || []) {
      lines.push(`  - ⚠️ *Aviso:* ${warn}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const inputPath = process.argv[2];
  if (!inputPath) {
    console.error("Uso: node scripts/oracle-bank/validate.mjs <caminho-do-lote.json>");
    process.exit(1);
  }
  const absPath = path.resolve(inputPath);
  const raw = JSON.parse(fs.readFileSync(absPath, "utf-8"));
  const validated = validateBatch(raw);
  fs.writeFileSync(absPath, JSON.stringify(validated, null, 2) + "\n", "utf-8");

  fs.mkdirSync(REVIEW_DIR, { recursive: true });
  const reviewPath = path.join(REVIEW_DIR, `${validated.batchId}.md`);
  fs.writeFileSync(reviewPath, renderReviewMarkdown(validated), "utf-8");

  console.log(`Validado: ${absPath}`);
  console.log(`Resumo: ✅ ${validated.summary.pass} | ⚠️ ${validated.summary.warn} | ❌ ${validated.summary.reject}`);
  console.log(`Revisão gerada em: ${reviewPath}`);
}
