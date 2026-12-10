-- Contador diário global e atômico de chamadas à API Gemini (Oráculo do Véu)
-- Armazena apenas a data UTC (YYYY-MM-DD) e o total numérico anônimo do dia (zero dados pessoais).
CREATE TABLE IF NOT EXISTS daily_quota (
  day TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0
);
