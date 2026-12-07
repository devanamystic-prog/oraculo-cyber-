# Banco Híbrido de Mensagens — Oráculo do Véu

Esta pasta (`content-bank/`) guarda o acervo curado e o fluxo de geração/revisão em lotes das **Bolsinhas do Véu** e da **Litomancia**, **fora de `cloudflare-pages/public/`**.

- **`approved/`**: banco canônico aprovado (começa com todas as mensagens originais preservadas intactas).
- **`candidates/`**: lotes recém-gerados pelo Gemini aguardando validação e revisão humana (nunca servidos ao site).
- **`review/`**: arquivos `.md` fáceis de ler (PT + EN lado a lado) com caixinhas `[x]` / `[ ]` para você revisar antes de publicar.

## Diretriz editorial
- Liberdade de expressão mística, espiritual, intuitiva e poética.
- Reflexões sinceras, boas vibrações, autocuidado, bem-estar, descanso, movimento, corpo, amor, prosperidade e equilíbrio interior são bem-vindos em caráter simbólico e contemplativo.
- Apenas os limites essenciais: sem diagnósticos/prescrições clínicas, sem previsões de morte, sem mensagens alarmistas/acusatórias e sem orientações prejudiciais.

## Fluxo em 3 passos (offline, sem gastar o limite diário do site)

1. **Gerar um lote candidato** (lê `GEMINI_API_KEY` apenas do ambiente local):
   ```bash
   # Bolsinhas (ex.: 20 novas de Amor)
   GEMINI_API_KEY="..." node scripts/oracle-bank/generate.mjs --type pouches --category love --count 20 --max-calls 3

   # Litomancia — interpretações por pedra, tema e posição (0=Passado/Situação, 1=Presente/Desafio, 2=Caminho/Conselho)
   GEMINI_API_KEY="..." node scripts/oracle-bank/generate.mjs --type litho-stones --theme love --position 2 --count-per-stone 3 --max-calls 5

   # Litomancia — encerramentos
   GEMINI_API_KEY="..." node scripts/oracle-bank/generate.mjs --type litho-closings --theme guidance --count 20 --max-calls 2
   ```

2. **Revisar o arquivo gerado** em `content-bank/review/<lote>.md`:
   - Desmarque `[ ]` qualquer mensagem que não quiser incluir.

3. **Aprovar e compilar os bancos públicos** em `cloudflare-pages/public/banks/`:
   ```bash
   node scripts/oracle-bank/approve.mjs content-bank/candidates/<lote>.json
   ```
   *(Ou apenas recompilar a partir de `approved/`: `node scripts/oracle-bank/publish.mjs`.)*
