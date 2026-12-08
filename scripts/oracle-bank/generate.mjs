#!/usr/bin/env node
/**
 * Offline Gemini batch generator for the Oráculo do Véu hybrid content bank.
 *
 * Security & operational guarantees:
 * - Reads GEMINI_API_KEY (or GOOGLE_API_KEY) ONLY from local environment variables.
 * - Runs manually on demand (zero impact on the live site's daily API quota).
 * - Enforces a strict --max-calls cap per run so credits are never burned unexpectedly.
 * - Writes ONLY to content-bank/candidates/ + content-bank/review/ (NEVER auto-publishes!).
 *
 * Examples:
 *   GEMINI_API_KEY=... node scripts/oracle-bank/generate.mjs --type pouches --category love --count 20
 *   GEMINI_API_KEY=... node scripts/oracle-bank/generate.mjs --type litho-stones --theme love --position 2 --count-per-stone 3
 *   GEMINI_API_KEY=... node scripts/oracle-bank/generate.mjs --type litho-closings --theme guidance --count 20
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  EDITORIAL_COMPASS,
  POUCH_ALLOWED_STONES,
  POUCH_CATEGORIES,
  LITHO_THEMES,
  LITHO_POSITIONS,
  VALID_TONES,
} from "./editorial-rules.mjs";
import { validateBatch, renderReviewMarkdown } from "./validate.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const APPROVED_DIR = path.join(ROOT, "content-bank", "approved");
const CANDIDATES_DIR = path.join(ROOT, "content-bank", "candidates");
const REVIEW_DIR = path.join(ROOT, "content-bank", "review");

const DEFAULT_MODEL = "gemini-3.6-flash";
const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        out[k] = true;
      } else {
        out[k] = next;
        i += 1;
      }
    }
  }
  return out;
}

async function callGeminiJson({ apiKey, model, prompt }) {
  const models = [model, ...FALLBACK_MODELS.filter((m) => m !== model)];
  let lastErr = null;

  for (const candidate of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(candidate)}:generateContent`;
    const body = {
      systemInstruction: { parts: [{ text: EDITORIAL_COMPASS }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.92,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
      },
    };
    const resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(body),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const msg = data?.error?.message || resp.statusText || `HTTP ${resp.status}`;
      lastErr = new Error(`[${candidate}] HTTP ${resp.status}: ${msg}`);
      if (resp.status === 503 || /unavailable|overloaded|high demand/i.test(msg)) {
        console.warn(`Modelo ${candidate} indisponível temporariamente; tentando fallback...`);
        continue;
      }
      throw lastErr;
    }

    const text = (data?.candidates?.[0]?.content?.parts || [])
      .filter((p) => p && typeof p.text === "string" && !p.thought)
      .map((p) => p.text)
      .join("")
      .trim();
    if (!text) throw new Error(`[${candidate}] Resposta vazia do Gemini`);

    const cleaned = text.replace(/^```json\s*/i, "").replace(/\s*```$/i, "").trim();
    return { modelUsed: candidate, parsed: JSON.parse(cleaned) };
  }
  throw lastErr || new Error("Nenhum modelo disponível");
}

function buildPouchesPrompt(category, count, existingSamples) {
  const catNames = {
    love: "Amor (vínculos, afeto, amor-próprio, escuta, presença, limites carinhosos)",
    prosperity: "Prosperidade (trabalho, valor próprio, abundância serena, constância, coragem prática, equilíbrio)",
    daily: "Conselho do Dia (serenidade, intuição, descanso, corpo e bem-estar, presença, soltar o que pesa)",
  };
  const stones = POUCH_ALLOWED_STONES[category]
    .map((s) => `${s.pt} / ${s.en}`)
    .join("; ");

  return `
Crie exatamente ${count} mensagens inéditas para as **Bolsinhas de Veludo do Oráculo do Véu** na categoria **${catNames[category]}**.

Requisitos de formato:
- Cada mensagem deve ter 1 a 2 frases curtas e poéticas (entre 65 e 165 caracteres), perfeitas para aparecerem no cartão de recado do dia.
- Distribua equilibradamente entre os cristais permitidos para esta categoria: ${stones}.
- Varie bem as aberturas das frases (evite repetir começos como "Hoje é dia de..." ou "Permita-se...").
- Misture acolhimento suave com reflexões sinceras e sábias (como amor-próprio, limites gentis, descanso, cuidado com o corpo e presença).
- Para cada item, escolha um tom em: ${VALID_TONES.join(", ")}.

Exemplos de mensagens já existentes (NÃO repita nem parafraseie estas):
${existingSamples.slice(-18).map((s) => `- ${s}`).join("\n")}

Responda EXCLUSIVAMENTE em JSON válido com este formato:
{
  "items": [
    {
      "stonePt": "Nome exato em PT de um cristal permitido",
      "stoneEn": "Exact EN name of that same crystal",
      "pt": "Mensagem curta e poética em português do Brasil.",
      "en": "Natural, poetic equivalent in English.",
      "tone": "serena"
    }
  ]
}
`.trim();
}

function buildLithoStonesPrompt(stonesChunk, theme, position, countPerStone) {
  const posMeta = LITHO_POSITIONS[theme][position];
  const themeNames = {
    love: "Amor",
    prosperity: "Prosperidade",
    guidance: "Caminho / Orientação",
  };
  const stoneList = stonesChunk
    .map(
      (s) =>
        `- key="${s.key}" | ${s.pt.name} (${s.en.name}) | Simbolismo: ${s.pt.meaning} | Frase base existente (não repetir): "${s.base[theme].pt}"`
    )
    .join("\n");

  return `
Crie ${countPerStone} interpretações inéditas para CADA pedra abaixo na **Litomancia do Oráculo do Véu**.

Contexto da leitura:
- Tema: **${themeNames[theme]}**
- Posição ${position + 1}: **${posMeta.pt} (${posMeta.en})** — papel nesta posição: ${posMeta.role}.

Pedras deste lote:
${stoneList}

Requisitos:
- Cada interpretação deve ter 1 frase (ou 2 bem breves), entre 55 e 165 caracteres, evocando claramente o simbolismo daquela pedra e o papel da posição **${posMeta.pt}**.
- Na posição Caminho/Conselho, traga sempre um convite contemplativo e luminoso de postura ou abertura (sem determinismo nem alarmismo).
- Varie o ritmo e o começo das frases entre as variações da mesma pedra.
- Escolha para cada item um tom em: ${VALID_TONES.join(", ")}.

Responda EXCLUSIVAMENTE em JSON válido:
{
  "items": [
    {
      "stoneKey": "rose_quartz",
      "pt": "Frase poética em português do Brasil.",
      "en": "Natural poetic equivalent in English.",
      "tone": "serena"
    }
  ]
}
`.trim();
}

function buildLithoClosingsPrompt(theme, count, existingSamples) {
  const themeNames = {
    love: "Amor",
    prosperity: "Prosperidade",
    guidance: "Caminho / Orientação",
  };
  return `
Crie exatamente ${count} frases inéditas de **encerramento contemplativo** para a Litomancia do Oráculo do Véu no tema **${themeNames[theme]}**.

Requisitos:
- 1 frase curta e luminosa (entre 45 e 125 caracteres) que fecha uma leitura de 3 pedras com calor, poesia e boas vibrações.
- Varie os tons entre: ${VALID_TONES.join(", ")}.
- Não repita nem parafraseie os encerramentos já existentes:
${existingSamples.map((s) => `- ${s}`).join("\n")}

Responda EXCLUSIVAMENTE em JSON válido:
{
  "items": [
    {
      "pt": "Frase de encerramento em português do Brasil.",
      "en": "Natural poetic closing in English.",
      "tone": "serena"
    }
  ]
}
`.trim();
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const apiKey = String(
    process.env.ORACLE_GEMINI_KEY || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || ""
  ).trim();
  if (!apiKey) {
    console.error("Erro: defina ORACLE_GEMINI_KEY ou GEMINI_API_KEY no ambiente local antes de rodar.");
    process.exit(1);
  }

  const type = args.type;
  const model = String(args.model || DEFAULT_MODEL);
  const maxCalls = Math.max(1, Number.parseInt(args["max-calls"] || "10", 10) || 10);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const approvedPouches = JSON.parse(fs.readFileSync(path.join(APPROVED_DIR, "pouches.json"), "utf-8"));
  const approvedLitho = JSON.parse(fs.readFileSync(path.join(APPROVED_DIR, "lithomancy.json"), "utf-8"));

  let callsMade = 0;
  let batchId = "";
  let modelUsed = model;
  const collected = [];

  if (type === "pouches") {
    const category = args.category;
    if (!POUCH_CATEGORIES.includes(category)) {
      console.error(`Informe --category (${POUCH_CATEGORIES.join(" | ")})`);
      process.exit(1);
    }
    const targetCount = Math.max(1, Number.parseInt(args.count || "20", 10) || 20);
    const perCall = Math.min(20, targetCount);
    batchId = `pouches-${category}-${stamp}`;
    const existingSamples = (approvedPouches.categories[category] || []).map((x) => x.text.pt);
    let seq = (approvedPouches.categories[category] || []).length + 1;

    while (collected.length < targetCount && callsMade < maxCalls) {
      const need = Math.min(perCall, targetCount - collected.length);
      callsMade += 1;
      console.log(`[${callsMade}/${maxCalls}] Gerando ${need} mensagens para bolsinha "${category}"...`);
      const prompt = buildPouchesPrompt(category, need, [
        ...existingSamples,
        ...collected.map((x) => x.text.pt),
      ]);
      const res = await callGeminiJson({ apiKey, model, prompt });
      modelUsed = res.modelUsed;
      for (const raw of res.parsed.items || []) {
        collected.push({
          id: `pouch-${category}-${String(seq).padStart(3, "0")}-${stamp.slice(-4)}`,
          category,
          stone: { pt: raw.stonePt, en: raw.stoneEn },
          text: { pt: raw.pt, en: raw.en },
          tone: raw.tone || "serena",
        });
        seq += 1;
      }
    }
  } else if (type === "litho-stones") {
    const theme = args.theme;
    const position = Number.parseInt(args.position, 10);
    if (!LITHO_THEMES.includes(theme) || ![0, 1, 2].includes(position)) {
      console.error(`Informe --theme (${LITHO_THEMES.join("|")}) e --position (0|1|2)`);
      process.exit(1);
    }
    const countPerStone = Math.max(1, Math.min(5, Number.parseInt(args["count-per-stone"] || "3", 10) || 3));
    batchId = `litho-stones-${theme}-p${position}-${stamp}`;
    const allStones = approvedLitho.stones || [];
    const chunkSize = 4; // 4 stones × 3 items = 12 pairs per call (clean, high-quality JSON)

    for (let i = 0; i < allStones.length && callsMade < maxCalls; i += chunkSize) {
      const chunk = allStones.slice(i, i + chunkSize);
      callsMade += 1;
      console.log(
        `[${callsMade}/${maxCalls}] Gerando ${countPerStone}× interpretações (${theme}, pos ${position + 1}) para ${chunk.map((s) => s.key).join(", ")}...`
      );
      const prompt = buildLithoStonesPrompt(chunk, theme, position, countPerStone);
      const res = await callGeminiJson({ apiKey, model, prompt });
      modelUsed = res.modelUsed;
      const counters = new Map();
      for (const raw of res.parsed.items || []) {
        const c = (counters.get(raw.stoneKey) || 0) + 1;
        counters.set(raw.stoneKey, c);
        collected.push({
          id: `litho-${raw.stoneKey}-${theme}-p${position}-${String(c).padStart(2, "0")}-${stamp.slice(-4)}`,
          stoneKey: raw.stoneKey,
          theme,
          position,
          pt: raw.pt,
          en: raw.en,
          tone: raw.tone || "serena",
        });
      }
    }
  } else if (type === "litho-closings") {
    const theme = args.theme;
    if (!LITHO_THEMES.includes(theme)) {
      console.error(`Informe --theme (${LITHO_THEMES.join("|")})`);
      process.exit(1);
    }
    const targetCount = Math.max(1, Number.parseInt(args.count || "20", 10) || 20);
    batchId = `litho-closings-${theme}-${stamp}`;
    const existingSamples = (approvedLitho.closings[theme] || []).map((c) => c.pt);
    let seq = existingSamples.length + 1;

    while (collected.length < targetCount && callsMade < maxCalls) {
      const need = Math.min(20, targetCount - collected.length);
      callsMade += 1;
      console.log(`[${callsMade}/${maxCalls}] Gerando ${need} encerramentos para Litomancia (${theme})...`);
      const prompt = buildLithoClosingsPrompt(theme, need, [
        ...existingSamples,
        ...collected.map((c) => c.pt),
      ]);
      const res = await callGeminiJson({ apiKey, model, prompt });
      modelUsed = res.modelUsed;
      for (const raw of res.parsed.items || []) {
        collected.push({
          id: `litho-close-${theme}-${String(seq).padStart(3, "0")}-${stamp.slice(-4)}`,
          theme,
          pt: raw.pt,
          en: raw.en,
          tone: raw.tone || "serena",
        });
        seq += 1;
      }
    }
  } else {
    console.error("Informe --type (pouches | litho-stones | litho-closings)");
    process.exit(1);
  }

  const batch = {
    batchId,
    type,
    model: modelUsed,
    callsMade,
    generatedAt: new Date().toISOString(),
    items: collected,
  };

  const validated = validateBatch(batch);
  fs.mkdirSync(CANDIDATES_DIR, { recursive: true });
  fs.mkdirSync(REVIEW_DIR, { recursive: true });

  const outJson = path.join(CANDIDATES_DIR, `${batchId}.json`);
  const outMd = path.join(REVIEW_DIR, `${batchId}.md`);
  fs.writeFileSync(outJson, JSON.stringify(validated, null, 2) + "\n", "utf-8");
  fs.writeFileSync(outMd, renderReviewMarkdown(validated), "utf-8");

  console.log(`\nConcluído (${callsMade} chamadas à API). NENHUM item foi publicado automaticamente.`);
  console.log(`Resumo validação: ✅ ${validated.summary.pass} | ⚠️ ${validated.summary.warn} | ❌ ${validated.summary.reject}`);
  console.log(`Candidatas: ${outJson}`);
  console.log(`Arquivo para revisão humana: ${outMd}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error("Erro ao gerar lote:", err.message);
    process.exit(1);
  });
}
