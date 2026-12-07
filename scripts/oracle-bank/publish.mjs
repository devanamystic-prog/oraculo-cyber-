#!/usr/bin/env node
/**
 * Compiles content-bank/approved/{pouches,lithomancy}.json into compact
 * per-language static JSON files served from cloudflare-pages/public/banks/.
 *
 * Usage:
 *   node scripts/oracle-bank/publish.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const APPROVED_DIR = path.join(ROOT, "content-bank", "approved");
const OUT_DIR = path.join(ROOT, "cloudflare-pages", "public", "banks");

export function publishBanks({ approvedDir = APPROVED_DIR, outDir = OUT_DIR } = {}) {
  const pouches = JSON.parse(fs.readFileSync(path.join(approvedDir, "pouches.json"), "utf-8"));
  const litho = JSON.parse(fs.readFileSync(path.join(approvedDir, "lithomancy.json"), "utf-8"));

  fs.mkdirSync(outDir, { recursive: true });
  const summary = { pouches: {}, litho: {} };

  for (const lang of ["pt", "en"]) {
    // 1. Pouches per-language bank
    const pouchOut = {
      version: pouches.version || 1,
      updatedAt: pouches.updatedAt || new Date().toISOString().slice(0, 10),
      lang,
      categories: {},
    };
    let pouchTotal = 0;
    for (const [cat, items] of Object.entries(pouches.categories || {})) {
      pouchOut.categories[cat] = items.map((item) => ({
        id: item.id,
        stone: item.stone[lang],
        text: item.text[lang],
        tone: item.tone || "serena",
      }));
      pouchTotal += pouchOut.categories[cat].length;
    }
    const pouchFile = path.join(outDir, `pouches-${lang}.json`);
    const pouchJson = JSON.stringify(pouchOut);
    fs.writeFileSync(pouchFile, pouchJson + "\n", "utf-8");
    summary.pouches[lang] = { count: pouchTotal, bytes: Buffer.byteLength(pouchJson, "utf-8") };

    // 2. Lithomancy per-language bank
    let posTotal = 0;
    let closeTotal = 0;
    const lithoOut = {
      version: litho.version || 1,
      updatedAt: litho.updatedAt || new Date().toISOString().slice(0, 10),
      lang,
      stones: (litho.stones || []).map((stone) => {
        const themes = {};
        for (const theme of ["love", "prosperity", "guidance"]) {
          const baseItem = stone.base && stone.base[theme];
          const posMap = {};
          for (const posKey of ["0", "1", "2"]) {
            const list = (stone.positions && stone.positions[theme] && stone.positions[theme][posKey]) || [];
            posMap[posKey] = list.map((entry) => ({
              id: entry.id,
              text: entry[lang],
              tone: entry.tone || "serena",
            }));
            posTotal += posMap[posKey].length;
          }
          themes[theme] = {
            base: baseItem
              ? { id: baseItem.id, text: baseItem[lang], tone: baseItem.tone || "serena" }
              : null,
            positions: posMap,
          };
        }
        return {
          key: stone.key,
          colors: stone.colors,
          name: stone[lang].name,
          meaning: stone[lang].meaning,
          themes,
        };
      }),
      closings: Object.fromEntries(
        ["love", "prosperity", "guidance"].map((theme) => {
          const list = (litho.closings && litho.closings[theme]) || [];
          closeTotal += list.length;
          return [
            theme,
            list.map((c) => ({
              id: c.id,
              text: c[lang],
              tone: c.tone || "serena",
            })),
          ];
        })
      ),
    };
    const lithoFile = path.join(outDir, `litho-${lang}.json`);
    const lithoJson = JSON.stringify(lithoOut);
    fs.writeFileSync(lithoFile, lithoJson + "\n", "utf-8");
    summary.litho[lang] = {
      stones: lithoOut.stones.length,
      positionalInterpretations: posTotal,
      closings: closeTotal,
      bytes: Buffer.byteLength(lithoJson, "utf-8"),
    };
  }

  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const res = publishBanks();
  console.log("Published static banks to cloudflare-pages/public/banks/:");
  console.log(JSON.stringify(res, null, 2));
}
