#!/usr/bin/env node
/**
 * Promotes human-approved items from a validated candidate batch JSON
 * into content-bank/approved/{pouches,lithomancy}.json, then rebuilds
 * the static JSON banks in cloudflare-pages/public/banks/.
 *
 * Honors checkboxes ([x] vs [ ]) in content-bank/review/<batch-id>.md if present,
 * as well as optional CLI flag --reject id1,id2.
 * Never promotes items with validation.status === "reject" unless forced explicitly.
 *
 * Usage:
 *   node scripts/oracle-bank/approve.mjs content-bank/candidates/<batch>.json [--reject id1,id2]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateBatch } from "./validate.mjs";
import { publishBanks } from "./publish.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const APPROVED_DIR = path.join(ROOT, "content-bank", "approved");
const REVIEW_DIR = path.join(ROOT, "content-bank", "review");

function parseReviewCheckboxes(reviewPath) {
  if (!fs.existsSync(reviewPath)) return null;
  const text = fs.readFileSync(reviewPath, "utf-8");
  const map = new Map();
  const re = /^- \[([ xX])\]\s+(?:✅|⚠️|❌)\s+`([^`]+)`/gm;
  let m;
  while ((m = re.exec(text)) !== null) {
    map.set(m[2], m[1].toLowerCase() === "x");
  }
  return map.size ? map : null;
}

export function approveBatch(
  batch,
  { approvedDir = APPROVED_DIR, reviewPath = null, rejectIds = new Set(), outDir } = {}
) {
  // Always re-validate against the latest approved bank so no duplicate slips in
  const validated = validateBatch(batch, { approvedDir });
  const checkboxes = reviewPath ? parseReviewCheckboxes(reviewPath) : null;
  const today = new Date().toISOString().slice(0, 10);

  let added = 0;
  let skipped = 0;

  if (validated.type === "pouches") {
    const filePath = path.join(approvedDir, "pouches.json");
    const bank = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const existingIds = new Set();
    for (const arr of Object.values(bank.categories || {})) {
      for (const item of arr) existingIds.add(item.id);
    }

    for (const item of validated.items) {
      const checkedInMd = checkboxes ? checkboxes.get(item.id) !== false : true;
      if (
        item.validation.status === "reject" ||
        rejectIds.has(item.id) ||
        !checkedInMd ||
        existingIds.has(item.id)
      ) {
        skipped += 1;
        continue;
      }
      if (!bank.categories[item.category]) bank.categories[item.category] = [];
      bank.categories[item.category].push({
        id: item.id,
        category: item.category,
        stone: { pt: item.stone.pt, en: item.stone.en },
        text: { pt: item.text.pt.trim(), en: item.text.en.trim() },
        tone: item.tone || "serena",
        origin: `gemini:${validated.batchId}`,
        approvedAt: today,
      });
      existingIds.add(item.id);
      added += 1;
    }

    bank.updatedAt = today;
    fs.writeFileSync(filePath, JSON.stringify(bank, null, 2) + "\n", "utf-8");
  } else if (validated.type === "litho-stones" || validated.type === "litho-closings") {
    const filePath = path.join(approvedDir, "lithomancy.json");
    const bank = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const stoneMap = new Map((bank.stones || []).map((s) => [s.key, s]));
    const existingIds = new Set();
    for (const s of bank.stones || []) {
      for (const theme of ["love", "prosperity", "guidance"]) {
        if (s.base?.[theme]?.id) existingIds.add(s.base[theme].id);
        for (const pos of ["0", "1", "2"]) {
          for (const e of s.positions?.[theme]?.[pos] || []) existingIds.add(e.id);
        }
      }
    }
    for (const arr of Object.values(bank.closings || {})) {
      for (const c of arr) existingIds.add(c.id);
    }

    for (const item of validated.items) {
      const checkedInMd = checkboxes ? checkboxes.get(item.id) !== false : true;
      if (
        item.validation.status === "reject" ||
        rejectIds.has(item.id) ||
        !checkedInMd ||
        existingIds.has(item.id)
      ) {
        skipped += 1;
        continue;
      }
      if (validated.type === "litho-stones") {
        const stone = stoneMap.get(item.stoneKey);
        if (!stone) {
          skipped += 1;
          continue;
        }
        const posKey = String(item.position);
        stone.positions[item.theme][posKey].push({
          id: item.id,
          pt: item.pt.trim(),
          en: item.en.trim(),
          tone: item.tone || "serena",
          origin: `gemini:${validated.batchId}`,
          approvedAt: today,
        });
      } else {
        bank.closings[item.theme].push({
          id: item.id,
          pt: item.pt.trim(),
          en: item.en.trim(),
          tone: item.tone || "serena",
          origin: `gemini:${validated.batchId}`,
          approvedAt: today,
        });
      }
      existingIds.add(item.id);
      added += 1;
    }

    bank.updatedAt = today;
    fs.writeFileSync(filePath, JSON.stringify(bank, null, 2) + "\n", "utf-8");
  } else {
    throw new Error(`Tipo de lote desconhecido: ${validated.type}`);
  }

  const published = publishBanks({ approvedDir, ...(outDir ? { outDir } : {}) });
  return { added, skipped, published };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const inputPath = args[0];
  if (!inputPath) {
    console.error("Uso: node scripts/oracle-bank/approve.mjs <lote.json> [--reject id1,id2]");
    process.exit(1);
  }
  const rejectIdx = args.indexOf("--reject");
  const rejectIds = new Set(
    rejectIdx >= 0 && args[rejectIdx + 1]
      ? args[rejectIdx + 1].split(",").map((s) => s.trim()).filter(Boolean)
      : []
  );
  const absPath = path.resolve(inputPath);
  const batch = JSON.parse(fs.readFileSync(absPath, "utf-8"));
  const reviewPath = path.join(REVIEW_DIR, `${batch.batchId}.md`);
  const result = approveBatch(batch, { reviewPath, rejectIds });
  console.log(`Aprovação concluída: +${result.added} promovidas, ${result.skipped} ignoradas/rejeitadas.`);
  console.log("Bancos públicos atualizados:", JSON.stringify(result.published, null, 2));
}
