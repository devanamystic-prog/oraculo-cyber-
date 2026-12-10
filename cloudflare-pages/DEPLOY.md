# Deploy do Oráculo do Véu na Cloudflare Pages (Plano Gratuito)

Este diretório (`cloudflare-pages/`) contém a versão estática + serverless (Cloudflare Pages Functions) do **Oráculo do Véu**, mantendo **exatamente o mesmo visual, textos, bolsinhas, Litomancia, cristais e imagens originais** do app atual — sem a barra nem o selo do Streamlit e **100% no plano gratuito da Cloudflare**.

> **Segurança e custos:**
> - **Nenhuma chave de API** fica no código público (`public/`). A chave Gemini é lida apenas dos **Secrets (Encrypted)** da Cloudflare dentro de `functions/api/reading.js`.
> - O app atual no Streamlit (`app.py` na raiz do repositório) **não é alterado** e continua funcionando normalmente até você aprovar o preview `*.pages.dev`.
> - Nenhum outro domínio (como `margem37`) é tocado.

---

## Estrutura desta pasta

```text
cloudflare-pages/
├── public/                 # Site estático servido na borda da Cloudflare
│   ├── index.html          # Página principal (sem barra do Streamlit)
│   ├── styles.css          # Tema cósmico, tipografia Cinzel + EB Garamond, animações
│   ├── data.js             # Textos PT/EN (incl. Litomancia da Silvana), SVGs, mensagens
│   ├── app.js              # Interface interativa (Capa, Véu, Litomancia, Recado Diário)
│   ├── logo.webp           # Logo otimizado (~67 KB, 2× Retina)
│   ├── logo.png            # Logo original (fallback automático)
│   ├── favicon.svg         # Ícone do navegador
│   └── _headers            # Cabeçalhos de segurança (CSP, HSTS, nosniff, cache)
├── functions/
│   └── api/
│       └── reading.js      # Cloudflare Pages Function: POST /api/reading
├── wrangler.toml           # Configuração do Pages (sem chaves)
└── DEPLOY.md               # Este guia
```

---

## Passo 1 — Criar o projeto no Cloudflare Pages (grátis)

1. Acesse o painel da Cloudflare: **Workers & Pages** → **Create** → aba **Pages** → **Import an existing Git repository**.
2. Conecte sua conta GitHub (se ainda não estiver conectada) e selecione o repositório **`devanamystic-prog/oraculo-cyber-`**.
3. Na tela de configuração de build, preencha exatamente assim:
   - **Project name:** `oraculo-do-veu` (ou outro nome livre — isso gera a URL `https://oraculo-do-veu.pages.dev`)
   - **Production branch:** `main` *(após fazer o merge do Pull Request; se quiser testar direto da branch do PR antes do merge, selecione `feat/cloudflare-pages`)*
   - **Framework preset:** `None`
   - **Build command:** *(deixe vazio)*
   - **Build output directory:** `public`
   - Clique em **Root directory (advanced)** e informe: **`cloudflare-pages`**
4. Clique em **Save and Deploy**.

> O primeiro deploy leva cerca de 30–60 segundos e já gera o endereço de teste `https://<seu-projeto>.pages.dev`.

---

## Passo 2 — Configurar a chave do Gemini como Secret (obrigatório para o Véu)

1. No projeto recém-criado em **Workers & Pages**, abra **Settings** → **Variables and Secrets**.
2. Clique em **Add** e configure:
   - **Type:** **Secret** *(Encrypted — nunca Plaintext!)*
   - **Variable name:** `GEMINI_API_KEY` *(também aceita `GOOGLE_API_KEY`)*
   - **Value:** cole sua chave da API do Google Gemini
   - Marque **Production** e **Preview** se quiser testar em ambos.
3. *(Opcional)* Se quiser alterar o teto diário (padrão: `100` chamadas/dia):
   - **Type:** `Text`
   - **Variable name:** `DAILY_API_CALL_LIMIT`
   - **Value:** `100`
4. Clique em **Save** e, em **Deployments**, clique em **Retry deployment** (ou faça um novo deploy) para a Function carregar o Secret.

---

## Passo 3 — *(Obrigatório, gratuito)* Contador diário global e atômico com Cloudflare D1

Para garantir que **todas as instâncias** da Cloudflare compartilhem o mesmo teto diário (`100` chamadas/dia por padrão) com **reserva atômica** (impedindo que consultas simultâneas ultrapassem o limite), `functions/api/reading.js` usa um banco **Cloudflare D1** (100% incluído no plano **Free** — até 5 milhões de leituras e 100 mil escritas por dia).

> **Fail-closed:** se o binding `ORACLE_QUOTA_DB` não estiver configurado ou se o D1 estiver indisponível, o servidor **interrompe antes de chamar o Gemini** e exibe um aviso curto ao visitante, protegendo o seu saldo.

1. No painel da Cloudflare, vá em **Storage & Databases** → **D1 SQL Database** → **Create**.
2. Dê o nome **`oraculo-quota`** e crie o banco.
3. Na aba **Console** do banco `oraculo-quota` (ou via CLI com `wrangler d1 execute oraculo-quota --remote --file=migrations/0001_daily_quota.sql`), execute o SQL de `migrations/0001_daily_quota.sql`:
   ```sql
   CREATE TABLE IF NOT EXISTS daily_quota (
     day TEXT PRIMARY KEY,
     count INTEGER NOT NULL DEFAULT 0
   );
   ```
4. Volte ao projeto Pages (`oraculo-do-veu`) → **Settings** → **Bindings** → **Add** → **D1 database**:
   - **Variable name:** `ORACLE_QUOTA_DB`
   - **D1 database:** selecione `oraculo-quota`
   - Configure para **Production** (e **Preview**, se desejar testar previews).
5. Salve e publique o deploy. A função passa a reservar cada chamada ao Gemini atomicamente (inclusive retentativas e trocas automáticas de modelo).

---

## Passo 4 — Testar tudo na URL `*.pages.dev` antes de trocar o domínio

Abra `https://<seu-projeto>.pages.dev` no celular e no computador e confira:
- [ ] **Capa / Hub:** logo original nítido, estrelas ao toque, troca **Português / English**, 3 caminhos funcionando.
- [ ] **Recado Diário do Véu:** as 3 bolsinhas de veludo bordadas, feixe de luz, faíscas e mensagens em PT/EN.
- [ ] **Litomancia:** texto autoral da Silvana com fechamento em itálico + lançamento interativo de 3 pedras em PT/EN.
- [ ] **O Oráculo do Véu:** 7 cristais com brilho/glitter ao tocar e trocar, 3 tons, 6 áreas, nome opcional, tratamento (`Neutro` / `Feminino` / `Masculino`), consulta real retornando leitura em 2ª pessoa, alerta de crise e aviso de privacidade.
- [ ] **Sem barra nem selo do Streamlit.**

---

## Passo 5 — Conectar `oraculodoveu.com` (somente depois da sua aprovação!)

Quando o preview `*.pages.dev` estiver aprovado:

1. No domínio **`oraculodoveu.com`** (e **apenas** nesse domínio — sem tocar no `margem37`):
   - Vá em **Rules** → **Redirect Rules** e desative/remova a regra temporária 302 que redirecionava para o Streamlit.
2. No projeto **Pages** (`oraculo-do-veu`) → aba **Custom domains** → **Set up a custom domain**:
   - Adicione **`oraculodoveu.com`** e confirme a criação automática do registro DNS (`CNAME` proxied).
   - Adicione também **`www.oraculodoveu.com`** (ou mantenha uma regra simples redirecionando `www.oraculodoveu.com` → `https://oraculodoveu.com` em 301).
3. Aguarde a emissão do certificado SSL gratuito (geralmente 1–3 minutos) e pronto!

---

## Teste local (opcional para desenvolvedores)

```bash
cd cloudflare-pages
# Crie um arquivo .dev.vars local (já está no .gitignore, nunca sobe pro GitHub):
echo 'GEMINI_API_KEY=sua-chave-aqui' > .dev.vars
npx wrangler pages dev public
```
