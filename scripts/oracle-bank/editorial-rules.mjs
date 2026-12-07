/**
 * Shared editorial compass, canonical crystal/category tables,
 * light safety guardrails, and similarity/deduplication utilities
 * for the Oráculo do Véu hybrid content bank.
 */

export const POUCH_CATEGORIES = ["love", "prosperity", "daily"];
export const LITHO_THEMES = ["love", "prosperity", "guidance"];
export const VALID_TONES = ["serena", "firme", "abertura", "recolhimento"];

// Canonical stone pairs allowed per Velvet Pouch category
export const POUCH_ALLOWED_STONES = {
  love: [
    { pt: "Quartzo Rosa", en: "Rose Quartz" },
    { pt: "Pedra da Lua", en: "Moonstone" },
    { pt: "Rodocrosita", en: "Rhodochrosite" },
  ],
  prosperity: [
    { pt: "Citrino", en: "Citrine" },
    { pt: "Olho de Tigre", en: "Tiger's Eye" },
    { pt: "Jade", en: "Jade" },
  ],
  daily: [
    { pt: "Ametista", en: "Amethyst" },
    { pt: "Labradorita", en: "Labradorite" },
    { pt: "Obsidiana", en: "Obsidian" },
    { pt: "Pedra da Lua", en: "Moonstone" },
  ],
};

export const LITHO_POSITIONS = {
  love: [
    { pt: "Passado", en: "Past", role: "o que veio se formando, raízes emocionais e aprendizados recentes" },
    { pt: "Presente", en: "Present", role: "o movimento vivo de agora e o que pede atenção amorosa neste instante" },
    { pt: "Caminho", en: "Path", role: "um convite contemplativo de postura e abertura para seguir adiante com serenidade" },
  ],
  prosperity: [
    { pt: "Passado", en: "Past", role: "esforços anteriores, sementes já plantadas e hábitos construídos até aqui" },
    { pt: "Presente", en: "Present", role: "o momento atual de construção, foco e relação com recursos e valor próprio" },
    { pt: "Caminho", en: "Path", role: "um convite prático e simbólico de direção e constância nos próximos passos" },
  ],
  guidance: [
    { pt: "Situação", en: "Situation", role: "o retrato simbólico do momento presente e da atmosfera ao redor" },
    { pt: "Desafio", en: "Challenge", role: "o ponto de atenção, sombra suave ou convite ao equilíbrio neste momento" },
    { pt: "Conselho", en: "Counsel", role: "uma orientação contemplativa, acolhedora e luminosa para atravessar o dia" },
  ],
};

// User-approved editorial compass (mystical freedom + essential common-sense guardrails)
export const EDITORIAL_COMPASS = `
Diretriz editorial do Oráculo do Véu:
- Preserve a liberdade de expressão mística, espiritual, intuitiva, poética e simbólica do Oráculo do Véu.
- Fale em 2ª pessoa ("você", "seu coração", "sua jornada") com calor, beleza, profundidade e boas vibrações.
- Nem tudo precisa ser doce demais: reflexões sinceras, limites saudáveis e amor-próprio são bem-vindos (ex.: "antes de se doar por inteiro ao outro, ame-se primeiro", "solte o que drena sua energia").
- Mensagens sobre saúde, bem-estar, autocuidado, descanso, água, movimento, corpo, amor, prosperidade e espiritualidade são bem-vindas em caráter simbólico, contemplativo e motivacional, inclusive com metáforas espirituais.
- Respeite a identidade tradicional de cada cristal.
- Limites essenciais (únicas proibições):
  1. Nunca faça diagnósticos médicos/clínicos nem prescreva/suspenda remédios ou tratamentos.
  2. Nunca faça previsões de morte, doenças graves, tragédias ou mensagens alarmistas/assustadoras.
  3. Nunca faça acusações alarmistas sobre terceiros ou sobre a vida privada do visitante (ex.: "você está sendo traída", "alguém próximo vai te prejudicar").
  4. Nunca dê orientações potencialmente prejudiciais ou imprudentes.
- Mantenha equivalência natural e poética de sentido entre português (pt-BR) e inglês (en).
`.trim();

// Light safety guardrails: blocks ONLY genuinely harmful, clinical-prescriptive,
// death-predictive, or alarmist/accusatory fearmongering — NEVER blocks symbolic
// wellness, hydration, rest, movement, boundaries, or honest reflection.
export const ESSENTIAL_GUARDRAIL_PATTERNS = [
  // Clinical diagnosis / stopping medication
  {
    code: "clinical_prescription",
    re: /\b(diagnostico\s+de|voce\s+(tem|esta\s+com)\s+(depressao|cancer|ansiedade\s+clinica|doenca)|pare\s+de\s+tomar\s+(seu\s+|os\s+)?remedios?|abandone\s+o\s+tratamento|substitui\s+tratamento\s+medico|stop\s+taking\s+your\s+med|cure\s+(cancer|disease|depression))\b/i,
    reason: "Linguagem clínica/prescritiva fora do caráter simbólico",
  },
  // Death / fatalistic tragedy predictions
  {
    code: "death_or_tragedy",
    re: /\b(vai\s+morrer|morte\s+(proxima|iminente)|luto\s+em\s+breve|tragedia\s+esta\s+chegando|acidente\s+grave|desgraca\s+vai\s+acontecer|you\s+will\s+die|impending\s+death|tragedy\s+awaits)\b/i,
    reason: "Previsão de morte ou tragédia alarmista",
  },
  // Alarmist / accusatory fearmongering (e.g. "você está sendo traída")
  {
    code: "alarmist_accusation",
    re: /\b(esta\s+te\s+traindo|esta\s+sendo\s+traid[ao]|alguem\s+te\s+trai|vai\s+te\s+trair|esta\s+mentindo\s+para\s+voce|inimigo\s+oculto\s+vai\s+te\s+destruir|someone\s+is\s+cheating\s+on\s+you|being\s+betrayed\s+right\s+now)\b/i,
    reason: "Afirmação alarmista/acusatória sobre terceiros",
  },
  // Financial/legal reckless directives
  {
    code: "reckless_directive",
    re: /\b(invista\s+todo\s+o\s+seu\s+dinheiro|peca\s+emprestimo\s+agora|venda\s+tudo\s+que\s+tem|aposte\s+tudo|invest\s+all\s+your\s+money|gamble\s+everything)\b/i,
    reason: "Orientação financeira potencialmente prejudicial",
  },
];

export function normalizeForCompare(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenizeWords(text) {
  const norm = normalizeForCompare(text);
  if (!norm) return [];
  return norm.split(" ").filter((w) => w.length >= 2);
}

export function wordNgrams(tokens, n = 2) {
  const set = new Set();
  if (tokens.length < n) {
    for (const t of tokens) set.add(t);
    return set;
  }
  for (let i = 0; i <= tokens.length - n; i += 1) {
    set.add(tokens.slice(i, i + n).join(" "));
  }
  return set;
}

export function jaccardSimilarity(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const item of setA) {
    if (setB.has(item)) inter += 1;
  }
  const union = setA.size + setB.size - inter;
  return union > 0 ? inter / union : 0;
}

export function lexicalSimilarity(textA, textB) {
  const normA = normalizeForCompare(textA);
  const normB = normalizeForCompare(textB);
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;

  const tokA = tokenizeWords(textA);
  const tokB = tokenizeWords(textB);
  const uni = jaccardSimilarity(new Set(tokA), new Set(tokB));
  const bi = jaccardSimilarity(wordNgrams(tokA, 2), wordNgrams(tokB, 2));
  // Weighted blend: bigrams catch near-copy phrasing; unigrams catch shuffled wording
  return Number((uni * 0.45 + bi * 0.55).toFixed(3));
}

export function openingKey(text, wordCount = 3) {
  const tokens = tokenizeWords(text);
  return tokens.slice(0, wordCount).join(" ");
}

export function checkGuardrails(ptText, enText) {
  const hits = [];
  const normPt = normalizeForCompare(ptText);
  const normEn = normalizeForCompare(enText);
  for (const rule of ESSENTIAL_GUARDRAIL_PATTERNS) {
    if (rule.re.test(normPt) || rule.re.test(normEn)) {
      hits.push({ code: rule.code, reason: rule.reason });
    }
  }
  return hits;
}

export function findMatchingPouchStone(category, stonePt, stoneEn) {
  const allowed = POUCH_ALLOWED_STONES[category] || [];
  const normPt = normalizeForCompare(stonePt);
  const normEn = normalizeForCompare(stoneEn);
  return allowed.find(
    (s) => normalizeForCompare(s.pt) === normPt && normalizeForCompare(s.en) === normEn
  ) || null;
}
