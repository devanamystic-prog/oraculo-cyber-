/* Oráculo do Véu / The Oracle of the Veil — Static data & SVG artwork.
 * Extracted faithfully from app.py (commit 6db53eb) with zero API keys or secrets.
 */
(function () {
  "use strict";
  window.ORACLE_DATA = {
  "MAX_NAME_CHARS": 60,
  "MAX_ANSWER_CHARS": 450,
  "COOLDOWN_SECONDS": 15,
  "MAX_CONSULTATIONS_PER_SESSION": 5,
  "STYLE_KEYS": [
    "wise",
    "enigmatic",
    "direct"
  ],
  "CRYSTAL_KEYS": [
    "amethyst",
    "rose_quartz",
    "obsidian",
    "citrine",
    "labradorite",
    "moonstone",
    "jade"
  ],
  "CATEGORY_KEYS": [
    "love",
    "spirituality",
    "finances",
    "intuition",
    "destiny",
    "daily"
  ],
  "ADDRESSING_KEYS": [
    "neutral",
    "feminine",
    "masculine"
  ],
  "POUCH_KEYS": [
    "love",
    "prosperity",
    "daily"
  ],
  "LITHO_THEME_KEYS": [
    "love",
    "prosperity",
    "guidance"
  ],
  "LITHO_STONE_COUNT": 3,
  "TRANSLATIONS": {
    "pt": {
      "page_title": "Oráculo do Véu",
      "title": "O Oráculo do Véu",
      "language_label": "Idioma / Language",
      "intro_title": "Bem-vindo(a) ao Véu",
      "intro_body": "Escolha um cristal, revele sua dúvida e permita que o Oráculo interprete os sinais do seu caminho.",
      "style_label": "☽ Como o Oráculo deve responder?",
      "styles": {
        "wise": "Sábio e acolhedor",
        "enigmatic": "Enigmático e poético",
        "direct": "Direto do Véu"
      },
      "crystal_label": "Escolha um cristal",
      "crystal_tap_hint": "Toque no cristal para ressoar",
      "crystals": {
        "amethyst": "Ametista",
        "rose_quartz": "Quartzo Rosa",
        "obsidian": "Obsidiana",
        "citrine": "Citrino",
        "labradorite": "Labradorita",
        "moonstone": "Pedra da Lua",
        "jade": "Jade"
      },
      "category_label": "☽ Que área deseja consultar?",
      "categories": {
        "love": "♡ Amor",
        "spirituality": "☽ Espiritualidade",
        "finances": "◈ Caminhos Financeiros",
        "intuition": "✦ Intuição",
        "destiny": "✧ Destino",
        "daily": "◇ Conselho do Dia"
      },
      "questions": {
        "love": [
          "♡ Como está o seu coração agora?",
          "♡ O que você busca em uma conexão?",
          "♡ Há algo que te impede de amar?"
        ],
        "spirituality": [
          "☽ Como está sua conexão interior?",
          "☽ O que você busca espiritualmente?",
          "☽ Há algo bloqueando seu crescimento espiritual?"
        ],
        "finances": [
          "◈ Como está sua relação com o dinheiro?",
          "◈ O que você deseja conquistar financeiramente?",
          "◈ Há algo que te impede de prosperar?"
        ],
        "intuition": [
          "✦ Você tem ouvido sua intuição?",
          "✦ Há um sinal que você está ignorando?",
          "✦ O que seu interior está tentando te dizer?"
        ],
        "destiny": [
          "✧ Você sente que está no caminho certo?",
          "✧ O que você deseja para o seu futuro?",
          "✧ Há algo que precisa mudar na sua jornada?"
        ],
        "daily": [
          "◇ Como você está se sentindo hoje?",
          "◇ Qual é o seu maior desafio agora?",
          "◇ O que você precisa ouvir hoje?"
        ]
      },
      "name_label": "✦ Como devo te chamar? (opcional)",
      "name_placeholder": "Seu nome ou apelido (opcional)",
      "addressing_label": "♡ Como o Oráculo deve se dirigir a você?",
      "addressings": {
        "neutral": "Neutro",
        "feminine": "Feminino",
        "masculine": "Masculino"
      },
      "questions_heading": "Responda às perguntas do Véu",
      "consult_button": "◇ Consultar o Oráculo",
      "clear_button": "↺ Limpar tudo",
      "spinner": "☽ O Véu está se abrindo...",
      "success": "O Oráculo respondeu",
      "missing_fields": "☽ O Véu precisa das três respostas para revelar os sinais ✦",
      "privacy_notice": "☽ Sua leitura será elaborada com auxílio do Google Gemini. Preserve sua privacidade ao compartilhar suas reflexões, evitando informações pessoais ou sensíveis.",
      "daily_limit_warning": "☽ O Véu já atendeu todas as consultas de hoje — o limite diário foi atingido. Volte amanhã para uma nova leitura ✦",
      "quota_unavailable_warning": "☽ O Véu está em pausa momentânea para proteger suas consultas. Tente novamente em instantes ✦",
      "config_error": "☽ O Véu não conseguiu despertar... Tente novamente mais tarde.",
      "quota_error": "◇ Ops! Hoje o limite de consultas foi atingido.\nTente novamente mais tarde!",
      "generic_error": "☽ O Véu entrou em repouso... Tente novamente mais tarde ✦",
      "blocked_error": "☽ O Véu preferiu permanecer em silêncio diante deste pedido. Tente reformular sua reflexão com serenidade.",
      "cooldown_warning": "☽ Respire fundo por mais {seconds}s antes de abrir o Véu novamente.",
      "session_limit_warning": "☽ Você atingiu o limite de consultas desta sessão. Recarregue a página mais tarde se quiser consultar novamente.",
      "crisis_title": "♡ Você não precisa atravessar isso só.",
      "crisis_body": "Quando a dor pesa tanto assim, pedir ajuda humana é um ato de coragem e cuidado. O Oráculo não substitui acolhimento real — por favor, converse com alguém agora:\n\n- **Brasil (CVV):** ligue **188** (gratuito, 24h, sigiloso) ou acesse [cvv.org.br](https://www.cvv.org.br)\n- **Portugal (SOS Voz Amiga):** ligue **213 544 545** / **912 802 669**\n- **Outros países:** encontre apoio gratuito em [findahelpline.com](https://findahelpline.com)",
      "cover_hint": "Toque para despertar as estrelas ✧",
      "cover_alt": "Olho violeta em uma bola de cristal, acima da palavra Oráculo e de três luas",
      "enter_button": "✦ Entrar no Véu",
      "back_to_cover": "← Voltar ao Portal",
      "pouch_title": "As Bolsinhas do Véu",
      "pouch_hint": "Toque uma bolsinha de veludo e receba o recado de hoje ✧",
      "pouch_again": "Toque de novo para outra mensagem",
      "hub_enter_desc": "Sua leitura completa com o Oráculo, guiada pelo cristal que você escolher.",
      "hub_litho_button": "🔮 Litomancia",
      "hub_litho_desc": "Conheça a arte de ler pedras e lance três cristais para o seu tema.",
      "hub_daily_button": "💜 Recado Diário do Véu",
      "hub_daily_desc": "Escolha uma bolsinha de veludo e receba o recado de hoje.",
      "daily_title": "Recado Diário do Véu",
      "daily_intro": "Três bolsinhas de veludo guardam um recado para o seu dia. Toque na que mais te chama.",
      "litho_title": "Litomancia — A sabedoria das pedras",
      "litho_paragraphs": [
        "Do grego lithos, pedra, e manteia, adivinhação, a litomancia é uma antiga arte oracular que utiliza pedras e cristais como instrumentos de conexão, interpretação e descoberta.",
        "Desde a Antiguidade, diferentes povos atribuíam às pedras propriedades sagradas e misteriosas. Suas cores, formas e características eram associadas às forças da natureza, aos elementos e aos mistérios da existência.",
        "Na tradição grega, o poema Lithika, atribuído a Orfeu, narra a história de Heleno, profeta troiano que recebeu de Apolo uma pedra oracular, por meio da qual teria conhecido o destino de Troia.",
        "Outros relatos antigos mencionam pedras capazes de transmitir mensagens oraculares, como aquela que acompanhava o médico Eusébio. Na antiga Assíria, pedras claras e escuras também eram utilizadas em práticas divinatórias. A litomancia atravessa o imaginário de diferentes culturas, despertando o fascínio daqueles que buscam compreender a linguagem simbólica da natureza.",
        "No Oráculo do Véu, cada cristal carrega seu próprio simbolismo. A disposição das pedras revela uma composição de significados, convidando você a explorar suas inquietações, possibilidades e caminhos.",
        "Permita-se atravessar o véu, despertar sua intuição e descobrir o que as pedras têm a revelar."
      ],
      "litho_closing": "Há mistérios que não se apresentam em palavras, mas na delicada linguagem dos símbolos.",
      "litho_reading_title": "Lance as suas três pedras",
      "pouches": {
        "love": "Amor",
        "prosperity": "Prosperidade",
        "daily": "Conselho do Dia"
      },
      "portal_invitation": "A porta do Véu se abre diante de você.\n\nRespire fundo, desperte as estrelas e entre quando o coração estiver pronto.",
      "footer_title": "O Oráculo do Véu não revela destinos absolutos.",
      "footer_body": "Ele reflete emoções, ciclos e movimentos internos por meio de interpretações simbólicas e atmosferas intuitivas. Não substitui acompanhamento médico, psicológico, jurídico ou financeiro.",
      "consult_terms_before": "Tenho 18 anos ou mais e concordo com os ",
      "consult_terms_and": " e a ",
      "consult_terms_after": ".",
      "consent_required": "☽ Antes de consultar o Véu, marque a caixa confirmando que tem 18 anos ou mais e concorda com os Termos de Uso e a Política de Privacidade ✦",
      "nav_about": "Sobre o Oráculo",
      "nav_terms": "Termos de Uso",
      "nav_privacy": "Política de Privacidade",
      "nav_contact": "Contato",
      "site_footer_quote": "Há mistérios que somente a alma sabe interpretar.",
      "site_footer_copy": "© 2026 Oráculo do Véu",
      "contact_copy": "Copiar e-mail",
      "contact_copied": "E-mail copiado ✦",
      "reading_actions_label": "Guardar ou compartilhar sua leitura",
      "reading_pdf_btn": "✦ Baixar PDF da leitura",
      "reading_pdf_busy": "✧ Preparando PDF...",
      "reading_pdf_done": "✦ PDF baixado",
      "reading_pdf_tip": "No iPhone, toque em Compartilhar › Salvar em Arquivos para guardar sua leitura.",
      "reading_share_btn": "✉ Enviar por e-mail",
      "reading_copy_btn": "◇ Copiar leitura",
      "reading_copied_btn": "Leitura copiada ✦",
      "reading_pdf_thanks": "O Oráculo do Véu agradece a sua visita. Que a luz deste encontro acompanhe seus passos com calma, clareza e beleza.",
      "reading_pdf_for": "Para",
      "reading_pdf_page": "Página {current} de {total}",
      "reading_email_subject": "Sua leitura no Oráculo do Véu"
    },
    "en": {
      "page_title": "The Oracle of the Veil",
      "title": "The Oracle of the Veil",
      "language_label": "Idioma / Language",
      "intro_title": "Welcome to the Veil",
      "intro_body": "Choose a crystal, share what is on your mind, and let the Oracle interpret the symbols along your path.",
      "style_label": "☽ How should the Oracle speak?",
      "styles": {
        "wise": "Wise & comforting",
        "enigmatic": "Enigmatic & poetic",
        "direct": "Direct from the Veil"
      },
      "crystal_label": "Choose a crystal",
      "crystal_tap_hint": "Tap the crystal to resonate",
      "crystals": {
        "amethyst": "Amethyst",
        "rose_quartz": "Rose Quartz",
        "obsidian": "Obsidian",
        "citrine": "Citrine",
        "labradorite": "Labradorite",
        "moonstone": "Moonstone",
        "jade": "Jade"
      },
      "category_label": "☽ Which area would you like to explore?",
      "categories": {
        "love": "♡ Love",
        "spirituality": "☽ Spirituality",
        "finances": "◈ Financial Path",
        "intuition": "✦ Intuition",
        "destiny": "✧ Destiny",
        "daily": "◇ Daily Guidance"
      },
      "questions": {
        "love": [
          "♡ How is your heart feeling right now?",
          "♡ What are you seeking in a connection?",
          "♡ Is there anything holding you back from love?"
        ],
        "spirituality": [
          "☽ How is your inner connection right now?",
          "☽ What are you seeking spiritually?",
          "☽ Is something blocking your spiritual growth?"
        ],
        "finances": [
          "◈ How is your relationship with money right now?",
          "◈ What would you like to achieve financially?",
          "◈ Is there anything standing in the way of your prosperity?"
        ],
        "intuition": [
          "✦ Have you been listening to your intuition?",
          "✦ Is there a sign you have been ignoring?",
          "✦ What is your inner voice trying to tell you?"
        ],
        "destiny": [
          "✧ Do you feel you are on the right path?",
          "✧ What do you envision for your future?",
          "✧ Is there something that needs to shift on your journey?"
        ],
        "daily": [
          "◇ How are you feeling today?",
          "◇ What is your biggest challenge right now?",
          "◇ What do you need to hear today?"
        ]
      },
      "name_label": "✦ What should I call you? (optional)",
      "name_placeholder": "Your name or nickname (optional)",
      "addressing_label": "♡ How should the Oracle address you?",
      "addressings": {
        "neutral": "Neutral",
        "feminine": "Feminine",
        "masculine": "Masculine"
      },
      "questions_heading": "Answer the questions of the Veil",
      "consult_button": "◇ Consult the Oracle",
      "clear_button": "↺ Clear all",
      "spinner": "☽ The Veil is parting...",
      "success": "The Oracle has spoken",
      "missing_fields": "☽ The Veil needs all three answers to reveal the signs ✦",
      "privacy_notice": "☽ Your reading will be crafted with the assistance of Google Gemini. Please protect your privacy when sharing your reflections by avoiding personal or sensitive information.",
      "daily_limit_warning": "☽ The Veil has answered all of today's readings — the daily reading limit has been reached. Please return tomorrow ✦",
      "quota_unavailable_warning": "☽ The Veil is pausing briefly to safeguard its consultations. Please try again in a moment ✦",
      "config_error": "☽ The Veil could not awaken right now... Please try again later.",
      "quota_error": "◇ Oops! Today's reading limit has been reached.\nPlease try again later!",
      "generic_error": "☽ The Veil has entered rest... Please try again later ✦",
      "blocked_error": "☽ The Veil chose silence for this reflection. Please try rephrasing your answers gently.",
      "cooldown_warning": "☽ Take a deep breath for {seconds}s before opening the Veil again.",
      "session_limit_warning": "☽ You have reached the consultation limit for this session. Please refresh the page later if you wish to consult again.",
      "crisis_title": "♡ You do not have to carry this alone.",
      "crisis_body": "When things feel this heavy, reaching out to a real person is an act of courage and care. An AI oracle cannot replace human support — please talk to someone right now:\n\n- **US & Canada:** Call or text **988** (24/7 Suicide & Crisis Lifeline)\n- **UK:** Call **111** or Samaritans at **116 123**\n- **Brazil (CVV):** Call **188** (24/7, free)\n- **Worldwide:** Find free, confidential local support at [findahelpline.com](https://findahelpline.com)",
      "cover_hint": "Tap to awaken the stars ✧",
      "cover_alt": "Violet eye inside a crystal ball above the word Oráculo and three moons",
      "enter_button": "✦ Enter the Veil",
      "back_to_cover": "← Return to the Portal",
      "pouch_title": "The Veil's Velvet Pouches",
      "pouch_hint": "Touch a velvet pouch and receive today's message ✧",
      "pouch_again": "Touch again for another message",
      "hub_enter_desc": "Your full reading with the Oracle, guided by the crystal you choose.",
      "hub_litho_button": "🔮 Lithomancy",
      "hub_litho_desc": "Discover the art of reading stones and cast three crystals for your theme.",
      "hub_daily_button": "💜 Daily Message of the Veil",
      "hub_daily_desc": "Choose a velvet pouch and receive today's message.",
      "daily_title": "Daily Message of the Veil",
      "daily_intro": "Three velvet pouches hold a message for your day. Touch the one that calls to you.",
      "litho_title": "Lithomancy — The Wisdom of Stones",
      "litho_paragraphs": [
        "From the Greek lithos, stone, and manteia, divination, lithomancy is an ancient oracular art that uses stones and crystals as instruments of connection, interpretation, and discovery.",
        "Since Antiquity, different peoples attributed sacred and mysterious properties to stones. Their colors, forms, and characteristics were associated with the forces of nature, the elements, and the mysteries of existence.",
        "In the Greek tradition, the poem Lithika, attributed to Orpheus, tells the story of Helenus, the Trojan prophet who received from Apollo an oracular stone, through which he is said to have learned the fate of Troy.",
        "Other ancient accounts mention stones capable of conveying oracular messages, such as the one that accompanied the physician Eusebius. In ancient Assyria, light and dark stones were also used in divinatory practices. Lithomancy runs through the imagination of different cultures, awakening the fascination of those who seek to understand the symbolic language of nature.",
        "In the Oracle of the Veil, each crystal carries its own symbolism. The arrangement of the stones reveals a composition of meanings, inviting you to explore your concerns, possibilities, and paths.",
        "Allow yourself to cross the veil, awaken your intuition, and discover what the stones have to reveal."
      ],
      "litho_closing": "There are mysteries that do not present themselves in words, but in the delicate language of symbols.",
      "litho_reading_title": "Cast your three stones",
      "pouches": {
        "love": "Love",
        "prosperity": "Prosperity",
        "daily": "Daily Guidance"
      },
      "portal_invitation": "The door of the Veil stands open before you.\n\nTake a breath, awaken the stars, and enter when your heart is ready.",
      "footer_title": "The Oracle of the Veil does not predict absolute fate.",
      "footer_body": "It reflects emotions, cycles, and inner movements through symbolic interpretation and intuitive atmosphere. It does not replace medical, psychological, legal, or financial advice.",
      "consult_terms_before": "I am 18 or older and agree to the ",
      "consult_terms_and": " and the ",
      "consult_terms_after": ".",
      "consent_required": "☽ Before consulting the Veil, please check the box confirming you are 18 or older and agree to the Terms of Use and the Privacy Policy ✦",
      "nav_about": "About the Oracle",
      "nav_terms": "Terms of Use",
      "nav_privacy": "Privacy Policy",
      "nav_contact": "Contact",
      "site_footer_quote": "There are mysteries that only the soul knows how to interpret.",
      "site_footer_copy": "© 2026 The Oracle of the Veil",
      "contact_copy": "Copy email",
      "contact_copied": "Email copied ✦",
      "reading_actions_label": "Save or share your reading",
      "reading_pdf_btn": "✦ Download reading PDF",
      "reading_pdf_busy": "✧ Preparing PDF...",
      "reading_pdf_done": "✦ PDF downloaded",
      "reading_pdf_tip": "On iPhone, tap Share › Save to Files to keep your reading.",
      "reading_share_btn": "✉ Email / Share",
      "reading_copy_btn": "◇ Copy reading",
      "reading_copied_btn": "Reading copied ✦",
      "reading_pdf_thanks": "The Oracle of the Veil thanks you for your visit. May the light of this encounter accompany your steps with calm, clarity, and beauty.",
      "reading_pdf_for": "For",
      "reading_pdf_page": "Page {current} of {total}",
      "reading_email_subject": "Your reading from The Oracle of the Veil"
    }
  },
  "POUCH_MESSAGES": {
    "pt": {
      "love": [
        {
          "stone": "Quartzo Rosa",
          "text": "Hoje o coração pede suavidade. Deixa o afeto chegar na mesma medida em que você também se acolhe."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Há um ritmo novo na sua forma de amar. Não force a maré: ela já conhece o caminho de volta."
        },
        {
          "stone": "Quartzo Rosa",
          "text": "O que você oferece com verdade encontra eco. Cuide do que já pulsa, em vez de caçar o que parece faltar."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Um gesto pequeno pode reabrir uma porta. A coragem de hoje cabe numa palavra dita com calma."
        },
        {
          "stone": "Quartzo Rosa",
          "text": "Seu coração não precisa se provar. Permita-se receber o mesmo cuidado que você tanto sabe dar."
        },
        {
          "stone": "Rodocrosita",
          "text": "Há doçura possível mesmo onde ainda existe receio. Dê um passo honesto, sem entregar o que ainda não está pronto."
        },
        {
          "stone": "Quartzo Rosa",
          "text": "Amar também é escolher presença. Hoje, ofereça atenção plena ao encontro que já está diante de você."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Se algo pede silêncio, honre esse recuo. O amor maduro também sabe esperar o momento certo."
        },
        {
          "stone": "Quartzo Rosa",
          "text": "A ternura que você procura já vive em gestos simples. Repare em quem se aproxima sem exigência."
        },
        {
          "stone": "Rodocrosita",
          "text": "Hoje é dia de soltar a cobrança. O vínculo cresce melhor quando respira, não quando é medido."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Uma conversa sincera pode desfazer um nó antigo. Fale o que é verdade, e ouça o que vier com a mesma abertura."
        },
        {
          "stone": "Quartzo Rosa",
          "text": "Você merece um afeto que não diminui a sua luz. Não encolha o coração para caber em espaços estreitos."
        },
        {
          "stone": "Rodocrosita",
          "text": "Reconcilie-se primeiro com o próprio peito. De lá, o amor encontra um caminho mais claro para o outro."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Ciclos de aproximação e distância fazem parte. Confie no movimento, sem transformar a espera em medo."
        },
        {
          "stone": "Quartzo Rosa",
          "text": "Deixe que a delicadeza seja a sua força hoje. Um toque de honestidade vale mais do que mil promessas."
        },
        {
          "stone": "Quartzo Rosa",
          "text": "O coração reconhece o que é verdadeiro antes da mente explicar. Confie nesse reconhecimento silencioso."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Se houver saudade, trate-a com respeito. Ela aponta o que importa, não o que precisa ser forçado."
        },
        {
          "stone": "Rodocrosita",
          "text": "Abra um pouco mais a porta do cuidado. O amor que permanece começa no jeito como você se trata."
        },
        {
          "stone": "Quartzo Rosa",
          "text": "Hoje, escolha palavras que aquecem. O que é dito com doçura também tem o poder de curar."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Nem todo encontro precisa de pressa. Há beleza em deixar o sentimento se revelar no seu próprio tempo."
        }
      ],
      "prosperity": [
        {
          "stone": "Citrino",
          "text": "Há um fio de clareza no que você constrói. Siga o trabalho que te devolve energia, não só resultado."
        },
        {
          "stone": "Olho de Tigre",
          "text": "A coragem de hoje é prática: um passo firme, uma escolha nítida, sem se perder em comparações."
        },
        {
          "stone": "Jade",
          "text": "A prosperidade prefere consistência. Cuide do que já está crescendo antes de abrir mil frentes novas."
        },
        {
          "stone": "Citrino",
          "text": "Uma ideia ou um convite pode abrir caminho. Esteja presente o bastante para reconhecer a oportunidade quando ela chegar."
        },
        {
          "stone": "Olho de Tigre",
          "text": "Não subestime o valor do seu esforço silencioso. O que você tem feito com constância já prepara o próximo capítulo."
        },
        {
          "stone": "Jade",
          "text": "Hoje, organize o terreno. Ordem e calma também são formas de atrair o que você deseja colher."
        },
        {
          "stone": "Citrino",
          "text": "Peça o que é justo, e ofereça o que é excelente. A troca equilibrada é o ouro deste dia."
        },
        {
          "stone": "Olho de Tigre",
          "text": "Se um receio travar o avanço, encare-o de frente. A confiança se constrói depois do primeiro movimento."
        },
        {
          "stone": "Citrino",
          "text": "Há luz suficiente para decidir. Escolha o caminho que honra o seu tempo e o seu talento."
        },
        {
          "stone": "Jade",
          "text": "Proteja suas reservas — de energia, de atenção, de dinheiro. O que é bem guardado depois se multiplica."
        },
        {
          "stone": "Olho de Tigre",
          "text": "Um obstáculo visível já é metade do mapa. Nomeie o que trava, e o próximo passo aparece."
        },
        {
          "stone": "Citrino",
          "text": "Sua competência não precisa gritar. Deixe o trabalho bem feito falar por você hoje."
        },
        {
          "stone": "Jade",
          "text": "Plante com paciência o que você quer colher daqui a meses. O futuro respeita o que é cultivado agora."
        },
        {
          "stone": "Citrino",
          "text": "Há espaço para expandir sem se apressar. Cresça na medida da sua verdade, não da pressa alheia."
        },
        {
          "stone": "Olho de Tigre",
          "text": "Mantenha o foco no essencial. A dispersão custa caro; a presença constrói riqueza."
        },
        {
          "stone": "Jade",
          "text": "Agradeça o que já circula na sua vida. O reconhecimento abre espaço para o que ainda está a caminho."
        },
        {
          "stone": "Citrino",
          "text": "Uma porta prática pode se abrir por meio de uma conversa. Ofereça clareza e receba o retorno com a mesma objetividade."
        },
        {
          "stone": "Olho de Tigre",
          "text": "Hoje não é dia de recuar por hábito. Avance com os pés no chão e o olhar firme no que importa."
        },
        {
          "stone": "Citrino",
          "text": "O valor que você gera merece ser visto. Não esconda o que já está maduro o bastante para ser oferecido."
        },
        {
          "stone": "Jade",
          "text": "Equilíbrio é prosperidade também. Trabalhe com intensidade, e reserve um tempo para respirar o que conquistou."
        }
      ],
      "daily": [
        {
          "stone": "Ametista",
          "text": "Respire antes de responder ao dia. A clareza chega quando a mente deixa de correr na frente da alma."
        },
        {
          "stone": "Labradorita",
          "text": "Há um brilho quieto sob a superfície. Confie no sinal sutil que você já percebeu, mesmo sem nomeá-lo."
        },
        {
          "stone": "Obsidiana",
          "text": "Olhe com honestidade para o que pesa. Nomear o que é difícil já é um ato de libertação."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Honre o seu ritmo. Nem todo progresso precisa ser visível para ser real."
        },
        {
          "stone": "Ametista",
          "text": "Um silêncio breve pode reordenar o dia. Afaste o ruído e ouça o que realmente precisa da sua atenção."
        },
        {
          "stone": "Labradorita",
          "text": "Nem tudo pede uma decisão imediata. Deixe a intuição trabalhar enquanto você cuida do próximo passo simples."
        },
        {
          "stone": "Obsidiana",
          "text": "Solte o que já cumpriu o seu papel. Fazer espaço também é um conselho de coragem."
        },
        {
          "stone": "Ametista",
          "text": "Hoje, escolha a serenidade como bússola. O que é essencial permanece quando o resto se acalma."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Seja gentil com os seus próprios ciclos. Há dias de semear e dias de apenas guardar a semente."
        },
        {
          "stone": "Labradorita",
          "text": "Um detalhe esquecido pode ser o recado. Preste atenção ao que se repete com suavidade."
        },
        {
          "stone": "Ametista",
          "text": "Proteja a sua paz como quem protege uma chama. Nem todo convite merece a sua energia hoje."
        },
        {
          "stone": "Obsidiana",
          "text": "A verdade simples é suficiente. Não complique o que já está claro no fundo de você."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Permita-se uma pausa sem culpa. O descanso também é parte do caminho que você está trilhando."
        },
        {
          "stone": "Labradorita",
          "text": "Há mais apoio ao seu redor do que os olhos cansados conseguem ver. Peça, e deixe-se ajudar."
        },
        {
          "stone": "Ametista",
          "text": "Traga o pensamento de volta ao agora. O presente é o único lugar onde a sua força está inteira."
        },
        {
          "stone": "Obsidiana",
          "text": "Corte com delicadeza o que drena. Um limite claro é um gesto de respeito consigo."
        },
        {
          "stone": "Pedra da Lua",
          "text": "Confie no tempo entre a pergunta e a resposta. Nem todo conselho precisa chegar apressado."
        },
        {
          "stone": "Ametista",
          "text": "A calma não é ausência de movimento; é a forma mais lúcida de seguir. Comece por ela."
        },
        {
          "stone": "Labradorita",
          "text": "Hoje, um insight pode chegar de lado. Deixe-se surpreender pelo que aparece fora do plano."
        },
        {
          "stone": "Ametista",
          "text": "Leve consigo uma só intenção clara. O dia se organiza melhor quando o coração escolhe um norte."
        }
      ]
    },
    "en": {
      "love": [
        {
          "stone": "Rose Quartz",
          "text": "Your heart asks for gentleness today. Let affection arrive in the same measure that you also tend to yourself."
        },
        {
          "stone": "Moonstone",
          "text": "There is a new rhythm in the way you love. Do not force the tide; it already knows the way back."
        },
        {
          "stone": "Rose Quartz",
          "text": "What you offer with truth finds an echo. Tend what already pulses, rather than chasing what seems missing."
        },
        {
          "stone": "Moonstone",
          "text": "A small gesture can reopen a door. Today's courage fits inside one calmly spoken word."
        },
        {
          "stone": "Rose Quartz",
          "text": "Your heart does not need to prove itself. Allow yourself to receive the same care you so readily give."
        },
        {
          "stone": "Rhodochrosite",
          "text": "Sweetness is possible even where caution remains. Take an honest step, without giving away what is not yet ready."
        },
        {
          "stone": "Rose Quartz",
          "text": "To love is also to choose presence. Offer your full attention to the encounter already before you."
        },
        {
          "stone": "Moonstone",
          "text": "If something asks for silence, honor that retreat. Mature love also knows how to wait for the right moment."
        },
        {
          "stone": "Rose Quartz",
          "text": "The tenderness you seek already lives in simple gestures. Notice who approaches without making demands."
        },
        {
          "stone": "Rhodochrosite",
          "text": "Today is a day to release the tally. A bond grows better when it can breathe, not when it is measured."
        },
        {
          "stone": "Moonstone",
          "text": "A sincere conversation can loosen an old knot. Speak what is true, and listen with the same openness."
        },
        {
          "stone": "Rose Quartz",
          "text": "You deserve an affection that does not dim your light. Do not shrink your heart to fit a narrow space."
        },
        {
          "stone": "Rhodochrosite",
          "text": "Reconcile first with your own chest. From there, love finds a clearer path toward the other."
        },
        {
          "stone": "Moonstone",
          "text": "Cycles of closeness and distance belong to love. Trust the movement, without turning waiting into fear."
        },
        {
          "stone": "Rose Quartz",
          "text": "Let softness be your strength today. A touch of honesty is worth more than a thousand promises."
        },
        {
          "stone": "Rose Quartz",
          "text": "The heart recognizes what is true before the mind can explain it. Trust that quiet recognition."
        },
        {
          "stone": "Moonstone",
          "text": "If longing appears, treat it with respect. It points to what matters, not to what must be forced."
        },
        {
          "stone": "Rhodochrosite",
          "text": "Open the door of care a little wider. The love that stays begins in the way you treat yourself."
        },
        {
          "stone": "Rose Quartz",
          "text": "Choose words that warm today. What is spoken with kindness also has the power to heal."
        },
        {
          "stone": "Moonstone",
          "text": "Not every meeting needs haste. There is beauty in letting a feeling reveal itself in its own time."
        }
      ],
      "prosperity": [
        {
          "stone": "Citrine",
          "text": "There is a thread of clarity in what you are building. Follow the work that returns energy to you, not only results."
        },
        {
          "stone": "Tiger's Eye",
          "text": "Today's courage is practical: one steady step, one clear choice, without losing yourself in comparison."
        },
        {
          "stone": "Jade",
          "text": "Prosperity prefers consistency. Tend what is already growing before opening a thousand new fronts."
        },
        {
          "stone": "Citrine",
          "text": "An idea or an invitation may open a path. Be present enough to recognize the opportunity when it arrives."
        },
        {
          "stone": "Tiger's Eye",
          "text": "Do not underestimate your quiet effort. What you have done with constancy is already preparing the next chapter."
        },
        {
          "stone": "Jade",
          "text": "Clear the ground today. Order and calm are also ways of inviting what you wish to harvest."
        },
        {
          "stone": "Citrine",
          "text": "Ask for what is fair, and offer what is excellent. Balanced exchange is the gold of this day."
        },
        {
          "stone": "Tiger's Eye",
          "text": "If fear stalls your advance, meet it directly. Confidence is built after the first movement."
        },
        {
          "stone": "Citrine",
          "text": "There is light enough to decide. Choose the path that honors your time and your talent."
        },
        {
          "stone": "Jade",
          "text": "Protect your reserves — of energy, attention, and money. What is well kept later multiplies."
        },
        {
          "stone": "Tiger's Eye",
          "text": "A visible obstacle is already half the map. Name what is blocking you, and the next step appears."
        },
        {
          "stone": "Citrine",
          "text": "Your competence does not need to shout. Let work well done speak for you today."
        },
        {
          "stone": "Jade",
          "text": "Plant with patience what you hope to harvest in the months ahead. The future respects what is cultivated now."
        },
        {
          "stone": "Citrine",
          "text": "There is room to expand without rushing. Grow in the measure of your truth, not of someone else's haste."
        },
        {
          "stone": "Tiger's Eye",
          "text": "Keep your focus on what is essential. Scatter costs dearly; presence builds wealth."
        },
        {
          "stone": "Jade",
          "text": "Give thanks for what already circulates in your life. Recognition makes room for what is still on its way."
        },
        {
          "stone": "Citrine",
          "text": "A practical door may open through a conversation. Offer clarity, and receive the reply with the same poise."
        },
        {
          "stone": "Tiger's Eye",
          "text": "Today is not a day to retreat out of habit. Move forward with both feet on the ground and a steady eye on what matters."
        },
        {
          "stone": "Citrine",
          "text": "The value you create deserves to be seen. Do not hide what is already ripe enough to be offered."
        },
        {
          "stone": "Jade",
          "text": "Balance is prosperity too. Work with intensity, and keep time to breathe in what you have already won."
        }
      ],
      "daily": [
        {
          "stone": "Amethyst",
          "text": "Breathe before you answer the day. Clarity arrives when the mind stops running ahead of the soul."
        },
        {
          "stone": "Labradorite",
          "text": "There is a quiet shimmer beneath the surface. Trust the subtle sign you have already noticed, even if it has no name yet."
        },
        {
          "stone": "Obsidian",
          "text": "Look honestly at what feels heavy. Naming what is difficult is already an act of release."
        },
        {
          "stone": "Moonstone",
          "text": "Honor your own pace. Not all progress needs to be visible in order to be real."
        },
        {
          "stone": "Amethyst",
          "text": "A brief silence can rearrange the day. Step back from the noise and listen for what truly needs your attention."
        },
        {
          "stone": "Labradorite",
          "text": "Not everything asks for an immediate decision. Let intuition work while you tend the next simple step."
        },
        {
          "stone": "Obsidian",
          "text": "Release what has already fulfilled its role. Making space is also a counsel of courage."
        },
        {
          "stone": "Amethyst",
          "text": "Choose serenity as your compass today. What is essential remains when everything else grows still."
        },
        {
          "stone": "Moonstone",
          "text": "Be gentle with your own cycles. There are days for sowing, and days for simply keeping the seed."
        },
        {
          "stone": "Labradorite",
          "text": "A forgotten detail may be the message. Notice what returns with softness."
        },
        {
          "stone": "Amethyst",
          "text": "Protect your peace as you would protect a flame. Not every invitation deserves your energy today."
        },
        {
          "stone": "Obsidian",
          "text": "A simple truth is enough. Do not complicate what is already clear in the depths of you."
        },
        {
          "stone": "Moonstone",
          "text": "Allow yourself a pause without guilt. Rest is also part of the path you are walking."
        },
        {
          "stone": "Labradorite",
          "text": "There is more support around you than tired eyes can see. Ask, and allow yourself to be helped."
        },
        {
          "stone": "Amethyst",
          "text": "Bring your thoughts back to now. The present is the only place where your strength is whole."
        },
        {
          "stone": "Obsidian",
          "text": "Cut away, with care, what drains you. A clear boundary is a gesture of respect toward yourself."
        },
        {
          "stone": "Moonstone",
          "text": "Trust the time between the question and the answer. Not every guidance needs to arrive in a hurry."
        },
        {
          "stone": "Amethyst",
          "text": "Calm is not the absence of movement; it is the clearest way to go on. Begin there."
        },
        {
          "stone": "Labradorite",
          "text": "Today an insight may arrive from the side. Let yourself be surprised by what appears off the plan."
        },
        {
          "stone": "Amethyst",
          "text": "Carry one clear intention with you. The day arranges itself more kindly when the heart chooses a north."
        }
      ]
    }
  },
  "LITHOMANCY_STONES": [
    {
      "key": "rose_quartz",
      "colors": [
        "#fbd5e0",
        "#f0a6c0",
        "#c26a8e"
      ],
      "pt": {
        "name": "Quartzo Rosa",
        "meaning": "Tradicionalmente ligada ao amor gentil, à ternura e ao acolhimento de si.",
        "love": "Ternura chegando devagar: deixe o afeto entrar sem pedir provas.",
        "prosperity": "Trabalhe com carinho pelo que faz; o cuidado vira valor.",
        "guidance": "Seja gentil consigo antes de decidir; a doçura também orienta."
      },
      "en": {
        "name": "Rose Quartz",
        "meaning": "Traditionally linked to gentle love, tenderness, and self-compassion.",
        "love": "Tenderness arriving slowly: let affection in without asking for proof.",
        "prosperity": "Work with care for what you do; care becomes value.",
        "guidance": "Be kind to yourself before deciding; sweetness guides too."
      }
    },
    {
      "key": "amethyst",
      "colors": [
        "#e5d0ff",
        "#a97be8",
        "#5b2f9c"
      ],
      "pt": {
        "name": "Ametista",
        "meaning": "Associada à calma, à intuição e à clareza interior.",
        "love": "Escute o que o coração sabe em silêncio antes de responder.",
        "prosperity": "Acalme a pressa com o dinheiro; a clareza vem antes do próximo passo.",
        "guidance": "Um instante de quietude mostra o que realmente importa agora."
      },
      "en": {
        "name": "Amethyst",
        "meaning": "Associated with calm, intuition, and inner clarity.",
        "love": "Listen to what the heart knows in silence before you answer.",
        "prosperity": "Soften the rush around money; clarity comes before the next step.",
        "guidance": "A moment of stillness shows what truly matters right now."
      }
    },
    {
      "key": "citrine",
      "colors": [
        "#fff0a8",
        "#f2c14a",
        "#b97a10"
      ],
      "pt": {
        "name": "Citrino",
        "meaning": "Ligado à abundância, à alegria e à confiança em si.",
        "love": "Há alegria disponível no vínculo; permita-se rir e receber.",
        "prosperity": "Confie no seu valor e peça o que é justo pelo que oferece.",
        "guidance": "Deixe a confiança iluminar a escolha; você já tem luz suficiente."
      },
      "en": {
        "name": "Citrine",
        "meaning": "Linked to abundance, joy, and self-confidence.",
        "love": "There is joy available in the bond; allow yourself to laugh and receive.",
        "prosperity": "Trust your worth and ask for what is fair for what you offer.",
        "guidance": "Let confidence light the choice; you already have enough light."
      }
    },
    {
      "key": "tigers_eye",
      "colors": [
        "#f0c878",
        "#b9772a",
        "#5a3410"
      ],
      "pt": {
        "name": "Olho de Tigre",
        "meaning": "Associado à coragem, ao foco e à firmeza para agir.",
        "love": "Coragem para dizer o que sente, com firmeza e sem dureza.",
        "prosperity": "Foco no essencial: um passo firme vale mais que mil planos.",
        "guidance": "Encare o que trava com os pés no chão; a coragem é prática."
      },
      "en": {
        "name": "Tiger's Eye",
        "meaning": "Associated with courage, focus, and steadiness to act.",
        "love": "Courage to say what you feel, with firmness and without harshness.",
        "prosperity": "Focus on the essential: one steady step is worth a thousand plans.",
        "guidance": "Face what blocks you with your feet on the ground; courage is practical."
      }
    },
    {
      "key": "moonstone",
      "colors": [
        "#f4f6ff",
        "#c7d2ee",
        "#8090b8"
      ],
      "pt": {
        "name": "Pedra da Lua",
        "meaning": "Ligada aos ciclos, à intuição e à sensibilidade.",
        "love": "Respeite o ritmo do vínculo; aproximação e distância têm seus ciclos.",
        "prosperity": "Observe o ciclo: há tempo de plantar e tempo de colher.",
        "guidance": "Confie na maré do tempo; nem toda resposta chega apressada."
      },
      "en": {
        "name": "Moonstone",
        "meaning": "Linked to cycles, intuition, and sensitivity.",
        "love": "Respect the rhythm of the bond; closeness and distance have their cycles.",
        "prosperity": "Watch the cycle: there is a time to plant and a time to harvest.",
        "guidance": "Trust the tide of time; not every answer arrives in a hurry."
      }
    },
    {
      "key": "obsidian",
      "colors": [
        "#6b6478",
        "#2c2838",
        "#0c0a14"
      ],
      "pt": {
        "name": "Obsidiana",
        "meaning": "Associada à proteção, à verdade e ao ato de soltar.",
        "love": "Olhe com honestidade o que pesa e solte o que já cumpriu seu papel.",
        "prosperity": "Corte o que drena seus recursos e proteja o que sustenta você.",
        "guidance": "A verdade simples basta; nomear o difícil já liberta."
      },
      "en": {
        "name": "Obsidian",
        "meaning": "Associated with protection, truth, and letting go.",
        "love": "Look honestly at what feels heavy and release what has served its purpose.",
        "prosperity": "Cut what drains your resources and protect what sustains you.",
        "guidance": "A simple truth is enough; naming what is hard already frees you."
      }
    },
    {
      "key": "jade",
      "colors": [
        "#b6e8c4",
        "#4fa877",
        "#1f6045"
      ],
      "pt": {
        "name": "Jade",
        "meaning": "Tradicionalmente ligado ao equilíbrio, à harmonia e à prosperidade serena.",
        "love": "Harmonia crescendo aos poucos: cultive o vínculo com constância.",
        "prosperity": "Prosperidade calma: cuide do que já cresce, sem pressa nem excesso.",
        "guidance": "Procure o equilíbrio entre fazer e descansar; ambos fazem parte."
      },
      "en": {
        "name": "Jade",
        "meaning": "Traditionally linked to balance, harmony, and serene prosperity.",
        "love": "Harmony growing little by little: tend the bond with constancy.",
        "prosperity": "Calm prosperity: care for what already grows, without haste or excess.",
        "guidance": "Seek balance between doing and resting; both are part of the way."
      }
    },
    {
      "key": "labradorite",
      "colors": [
        "#a8c4d8",
        "#4f6f94",
        "#1f2f50"
      ],
      "pt": {
        "name": "Labradorita",
        "meaning": "Associada à transformação, ao mistério e à percepção sutil.",
        "love": "Algo se transforma entre vocês; observe os sinais sutis sem forçar.",
        "prosperity": "Uma mudança de rumo pode revelar caminhos que você ainda não via.",
        "guidance": "Um insight pode chegar de lado; deixe-se surpreender pelo inesperado."
      },
      "en": {
        "name": "Labradorite",
        "meaning": "Associated with transformation, mystery, and subtle perception.",
        "love": "Something is transforming between you; notice the subtle signs without forcing.",
        "prosperity": "A change of course may reveal paths you could not yet see.",
        "guidance": "An insight may arrive from the side; let the unexpected surprise you."
      }
    },
    {
      "key": "black_tourmaline",
      "colors": [
        "#6a6a7a",
        "#26262e",
        "#08080c"
      ],
      "pt": {
        "name": "Turmalina Negra",
        "meaning": "Ligada à proteção e ao enraizamento.",
        "love": "Proteja o coração com limites claros; assim o afeto fica mais livre.",
        "prosperity": "Enraíze suas bases e proteja sua energia antes de expandir.",
        "guidance": "Volte ao chão: o que te protege hoje também te sustenta."
      },
      "en": {
        "name": "Black Tourmaline",
        "meaning": "Linked to protection and grounding.",
        "love": "Protect your heart with clear boundaries; that is how affection grows freer.",
        "prosperity": "Root your foundations and protect your energy before expanding.",
        "guidance": "Return to the ground: what protects you today also sustains you."
      }
    },
    {
      "key": "aventurine",
      "colors": [
        "#c4efc8",
        "#6fbf7b",
        "#2d7a45"
      ],
      "pt": {
        "name": "Aventurina Verde",
        "meaning": "Associada à sorte, às oportunidades e aos recomeços.",
        "love": "Um novo começo pode surgir com leveza; deixe a porta aberta para a boa surpresa.",
        "prosperity": "Uma oportunidade pode estar perto; mantenha a atenção desperta.",
        "guidance": "Há sorte nos recomeços; um pequeno passo novo abre o caminho."
      },
      "en": {
        "name": "Green Aventurine",
        "meaning": "Associated with luck, opportunity, and fresh starts.",
        "love": "A new beginning may arrive lightly; leave the door open to a pleasant surprise.",
        "prosperity": "An opportunity may be near; keep your attention awake.",
        "guidance": "There is luck in fresh starts; one small new step opens the way."
      }
    },
    {
      "key": "lapis",
      "colors": [
        "#8fa8f0",
        "#3a55c0",
        "#16246a"
      ],
      "pt": {
        "name": "Lápis-lazúli",
        "meaning": "Ligado à verdade, à sabedoria e à expressão autêntica.",
        "love": "Fale com verdade e escute com a mesma abertura; a honestidade aproxima.",
        "prosperity": "Confie na sua sabedoria e expresse seu valor com clareza.",
        "guidance": "Sua voz autêntica já sabe o caminho; deixe-a falar."
      },
      "en": {
        "name": "Lapis Lazuli",
        "meaning": "Linked to truth, wisdom, and authentic expression.",
        "love": "Speak with truth and listen with the same openness; honesty draws closer.",
        "prosperity": "Trust your wisdom and express your value clearly.",
        "guidance": "Your authentic voice already knows the way; let it speak."
      }
    },
    {
      "key": "carnelian",
      "colors": [
        "#ffc9a0",
        "#e8743c",
        "#a02e10"
      ],
      "pt": {
        "name": "Cornalina",
        "meaning": "Associada à vitalidade, à coragem e ao impulso de agir.",
        "love": "Há calor e vitalidade pedindo expressão; viva o encontro com presença.",
        "prosperity": "Hora de agir: transforme a ideia em um passo concreto.",
        "guidance": "Use sua energia com intenção; a coragem de agora move o resto."
      },
      "en": {
        "name": "Carnelian",
        "meaning": "Associated with vitality, courage, and the drive to act.",
        "love": "Warmth and vitality are asking for expression; live the encounter with presence.",
        "prosperity": "Time to act: turn the idea into one concrete step.",
        "guidance": "Use your energy with intention; today's courage moves the rest."
      }
    },
    {
      "key": "clear_quartz",
      "colors": [
        "#ffffff",
        "#dce8f4",
        "#9bb0c8"
      ],
      "pt": {
        "name": "Quartzo Cristal",
        "meaning": "Ligado à clareza, à amplificação de intenções e ao recomeço limpo.",
        "love": "Clareza sobre o que você deseja deixa o vínculo mais leve e sincero.",
        "prosperity": "Defina uma intenção clara; o foco amplifica o seu esforço.",
        "guidance": "Limpe o ruído e escolha uma intenção só; o dia se organiza."
      },
      "en": {
        "name": "Clear Quartz",
        "meaning": "Linked to clarity, amplified intention, and a clean fresh start.",
        "love": "Clarity about what you desire makes the bond lighter and more sincere.",
        "prosperity": "Set one clear intention; focus amplifies your effort.",
        "guidance": "Clear the noise and choose a single intention; the day arranges itself."
      }
    },
    {
      "key": "sodalite",
      "colors": [
        "#a8b8f0",
        "#4a62b8",
        "#1c2a70"
      ],
      "pt": {
        "name": "Sodalita",
        "meaning": "Associada à serenidade da razão e à comunicação honesta.",
        "love": "Converse com serenidade; a razão calma ajuda o coração a ser ouvido.",
        "prosperity": "Organize as ideias com calma; decisões claras sustentam bons resultados.",
        "guidance": "Pense com serenidade e diga com honestidade; a clareza acalma."
      },
      "en": {
        "name": "Sodalite",
        "meaning": "Associated with the calm of reason and honest communication.",
        "love": "Speak with serenity; calm reason helps the heart be heard.",
        "prosperity": "Organize your ideas calmly; clear decisions sustain good results.",
        "guidance": "Think with serenity and speak honestly; clarity soothes."
      }
    },
    {
      "key": "garnet",
      "colors": [
        "#f08090",
        "#b01830",
        "#5a0818"
      ],
      "pt": {
        "name": "Granada",
        "meaning": "Ligada à paixão, à constância e à lealdade.",
        "love": "Paixão com constância: o fogo dura quando é cuidado com lealdade.",
        "prosperity": "Persistência e compromisso fazem seu projeto ganhar corpo.",
        "guidance": "Mantenha-se fiel ao que importa; a constância é sua força agora."
      },
      "en": {
        "name": "Garnet",
        "meaning": "Linked to passion, constancy, and loyalty.",
        "love": "Passion with constancy: the fire lasts when tended with loyalty.",
        "prosperity": "Persistence and commitment give your project body.",
        "guidance": "Stay true to what matters; constancy is your strength now."
      }
    },
    {
      "key": "aquamarine",
      "colors": [
        "#d0f4f4",
        "#7cd0d8",
        "#2e8aa0"
      ],
      "pt": {
        "name": "Água-marinha",
        "meaning": "Associada à calma, à fluidez e à comunicação gentil.",
        "love": "Deixe a conversa fluir com leveza; a calma abre espaço para o afeto.",
        "prosperity": "Fluidez ajuda: adapte-se com calma e comunique com gentileza.",
        "guidance": "Respire fundo e deixe fluir; a calma é uma forma de avançar."
      },
      "en": {
        "name": "Aquamarine",
        "meaning": "Associated with calm, flow, and gentle communication.",
        "love": "Let the conversation flow lightly; calm makes room for affection.",
        "prosperity": "Flow helps: adapt calmly and communicate with kindness.",
        "guidance": "Breathe deeply and let it flow; calm is a way of moving forward."
      }
    }
  ],
  "LITHOMANCY_UI": {
    "pt": {
      "theme_label": "Escolha o tema da sua leitura",
      "themes": {
        "love": "Amor",
        "prosperity": "Prosperidade",
        "guidance": "Caminho"
      },
      "positions": {
        "love": [
          "Passado",
          "Presente",
          "Caminho"
        ],
        "prosperity": [
          "Passado",
          "Presente",
          "Caminho"
        ],
        "guidance": [
          "Situação",
          "Desafio",
          "Conselho"
        ]
      },
      "cast": "✦ Lançar as pedras",
      "recast": "↺ Lançar novamente",
      "meaning_label": "Simbolismo tradicional",
      "note": "Leitura simbólica e contemplativa: um espelho gentil, não uma previsão.",
      "closings": {
        "love": [
          "Que o amor que você oferece volte a você na mesma medida de verdade.",
          "Cuide do coração como quem cuida de uma chama: com calma e presença.",
          "O afeto que permanece começa na forma como você se trata.",
          "Confie no ritmo do seu coração; ele conhece o caminho."
        ],
        "prosperity": [
          "Que o seu esforço silencioso encontre portas abertas.",
          "Cultive com paciência: o que é bem cuidado floresce no tempo certo.",
          "Valor se constrói com constância e se reconhece com gratidão.",
          "Dê o próximo passo com os pés no chão e o olhar firme."
        ],
        "guidance": [
          "Leve consigo uma só intenção clara e deixe o resto se ajeitar.",
          "A resposta costuma chegar quando a mente se aquieta.",
          "Confie no tempo entre a pergunta e a resposta.",
          "Você já carrega mais luz do que imagina."
        ]
      }
    },
    "en": {
      "theme_label": "Choose the theme of your reading",
      "themes": {
        "love": "Love",
        "prosperity": "Prosperity",
        "guidance": "Path"
      },
      "positions": {
        "love": [
          "Past",
          "Present",
          "Path"
        ],
        "prosperity": [
          "Past",
          "Present",
          "Path"
        ],
        "guidance": [
          "Situation",
          "Challenge",
          "Counsel"
        ]
      },
      "cast": "✦ Cast the stones",
      "recast": "↺ Cast again",
      "meaning_label": "Traditional symbolism",
      "note": "A symbolic, contemplative reading: a gentle mirror, not a prediction.",
      "closings": {
        "love": [
          "May the love you offer return to you in the same measure of truth.",
          "Tend your heart as you would a flame: with calm and presence.",
          "The affection that stays begins in the way you treat yourself.",
          "Trust the rhythm of your heart; it knows the way."
        ],
        "prosperity": [
          "May your quiet effort find open doors.",
          "Cultivate with patience: what is well tended blooms in its own time.",
          "Value is built with constancy and recognized with gratitude.",
          "Take the next step with your feet on the ground and a steady gaze."
        ],
        "guidance": [
          "Carry one clear intention with you and let the rest settle.",
          "The answer often arrives when the mind grows still.",
          "Trust the time between the question and the answer.",
          "You already carry more light than you imagine."
        ]
      }
    }
  },
  "CRYSTAL_ESSENCES": {
    "pt": {
      "amethyst": "Serenidade, intuição e proteção espiritual.",
      "rose_quartz": "Amor suave, cura do coração e autocompaixão.",
      "obsidian": "Escudo, verdade e limpeza das sombras.",
      "citrine": "Prosperidade, alegria e clareza solar.",
      "labradorite": "Magia, transformação e visão do invisível.",
      "moonstone": "Ciclos, sensibilidade e luz do luar.",
      "jade": "Equilíbrio, sorte e harmonia duradoura."
    },
    "en": {
      "amethyst": "Serenity, intuition and spiritual protection.",
      "rose_quartz": "Gentle love, heart healing and self-compassion.",
      "obsidian": "Shielding, truth and clearing of shadows.",
      "citrine": "Prosperity, joy and sunlit clarity.",
      "labradorite": "Magic, transformation and sight of the unseen.",
      "moonstone": "Cycles, sensitivity and moonlit calm.",
      "jade": "Balance, luck and lasting harmony."
    }
  },
  "CRYSTAL_AURA": {
    "amethyst": [
      "#a78bfa",
      "#7c3aed"
    ],
    "rose_quartz": [
      "#f9a8d4",
      "#ec4899"
    ],
    "obsidian": [
      "#818cf8",
      "#4338ca"
    ],
    "citrine": [
      "#fcd34d",
      "#f59e0b"
    ],
    "labradorite": [
      "#22d3ee",
      "#8b5cf6"
    ],
    "moonstone": [
      "#bae6fd",
      "#60a5fa"
    ],
    "jade": [
      "#6ee7b7",
      "#10b981"
    ]
  },
  "CRYSTAL_GLITTER_PALETTES": {
    "amethyst": [
      "#ffffff",
      "#f5f3ff",
      "#e9d5ff",
      "#c4b5fd",
      "#a78bfa",
      "#7c3aed",
      "#67e8f9"
    ],
    "rose_quartz": [
      "#ffffff",
      "#fff1f2",
      "#fce7f3",
      "#f9a8d4",
      "#f472b6",
      "#fb7185",
      "#fde68a"
    ],
    "obsidian": [
      "#eef2ff",
      "#e0e7ff",
      "#c7d2fe",
      "#818cf8",
      "#6366f1",
      "#4338ca",
      "#67e8f9"
    ],
    "citrine": [
      "#fffbeb",
      "#fef3c7",
      "#fde68a",
      "#fcd34d",
      "#fbbf24",
      "#f59e0b",
      "#ffffff"
    ],
    "labradorite": [
      "#ecfeff",
      "#a5f3fc",
      "#67e8f9",
      "#22d3ee",
      "#c4b5fd",
      "#8b5cf6",
      "#ffffff"
    ],
    "moonstone": [
      "#f8fafc",
      "#f0f9ff",
      "#e0f2fe",
      "#bae6fd",
      "#7dd3fc",
      "#c4b5fd",
      "#ffffff"
    ],
    "jade": [
      "#ecfdf5",
      "#d1fae5",
      "#a7f3d0",
      "#6ee7b7",
      "#34d399",
      "#fde68a",
      "#ffffff"
    ]
  },
  "PAGE_STARS": [
    [
      5,
      2,
      18,
      1.2,
      "#c4b5fd",
      "dot"
    ],
    [
      11,
      3.2,
      22,
      4.5,
      "#ffffff",
      "spark"
    ],
    [
      17,
      1.6,
      16,
      8,
      "#67e8f9",
      "dot"
    ],
    [
      23,
      2.6,
      20,
      2.8,
      "#c4b5fd",
      "spark"
    ],
    [
      29,
      1.8,
      17,
      11.4,
      "#ffffff",
      "dot"
    ],
    [
      36,
      3.4,
      24,
      6.1,
      "#67e8f9",
      "spark"
    ],
    [
      42,
      2.2,
      15,
      0.7,
      "#c4b5fd",
      "dot"
    ],
    [
      48,
      1.5,
      19,
      13.2,
      "#ffffff",
      "dot"
    ],
    [
      54,
      2.8,
      21,
      3.9,
      "#67e8f9",
      "spark"
    ],
    [
      61,
      2,
      16.5,
      9.5,
      "#c4b5fd",
      "dot"
    ],
    [
      67,
      3,
      23,
      5.4,
      "#ffffff",
      "spark"
    ],
    [
      73,
      1.7,
      14.5,
      12,
      "#67e8f9",
      "dot"
    ],
    [
      79,
      2.4,
      19.5,
      1.8,
      "#c4b5fd",
      "spark"
    ],
    [
      85,
      1.6,
      17.8,
      7.6,
      "#ffffff",
      "dot"
    ],
    [
      91,
      3.5,
      25,
      10.8,
      "#67e8f9",
      "spark"
    ],
    [
      8,
      2.2,
      21.5,
      15.1,
      "#c4b5fd",
      "dot"
    ],
    [
      33,
      1.9,
      18.4,
      14,
      "#ffffff",
      "spark"
    ],
    [
      58,
      2.5,
      20.2,
      16.6,
      "#67e8f9",
      "dot"
    ],
    [
      70,
      1.5,
      15.8,
      4.2,
      "#c4b5fd",
      "dot"
    ],
    [
      96,
      2.8,
      22.6,
      8.8,
      "#ffffff",
      "spark"
    ],
    [
      14,
      2,
      19.2,
      17.5,
      "#67e8f9",
      "dot"
    ],
    [
      46,
      3.1,
      23.4,
      18.9,
      "#c4b5fd",
      "spark"
    ],
    [
      88,
      1.8,
      16.2,
      2.2,
      "#ffffff",
      "dot"
    ],
    [
      26,
      2.3,
      20.8,
      19.4,
      "#67e8f9",
      "spark"
    ]
  ],
  "SHOWCASE_STARS": [
    [
      12,
      2.2,
      9.5,
      0.8,
      "#ffffff",
      "spark"
    ],
    [
      28,
      1.6,
      8.2,
      2.4,
      "#c4b5fd",
      "dot"
    ],
    [
      47,
      2.8,
      11,
      1.5,
      "#67e8f9",
      "spark"
    ],
    [
      63,
      1.8,
      7.8,
      3.6,
      "#ffffff",
      "dot"
    ],
    [
      78,
      2.4,
      10.4,
      0.4,
      "#c4b5fd",
      "spark"
    ],
    [
      90,
      1.5,
      8.8,
      4.8,
      "#67e8f9",
      "dot"
    ],
    [
      38,
      2,
      9,
      5.5,
      "#ffffff",
      "spark"
    ],
    [
      70,
      1.7,
      7.4,
      6.2,
      "#c4b5fd",
      "dot"
    ]
  ],
  "STAGE_STARS": [
    [
      18,
      2,
      7.6,
      0.6,
      "#ffffff",
      "spark"
    ],
    [
      52,
      1.6,
      6.8,
      2.1,
      "#67e8f9",
      "dot"
    ],
    [
      76,
      2.4,
      8.4,
      3.3,
      "#c4b5fd",
      "spark"
    ],
    [
      34,
      1.5,
      7.2,
      4.4,
      "#ffffff",
      "dot"
    ]
  ],
  "ICON_SHAPES": {
    "moon": [
      "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7Z",
      "M17.5 3.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6Z"
    ],
    "crystal": [
      "M7 3.5h10l4 5.5-9 11.5L3 9Zm-4 5.5h18M9.5 3.5 7.5 9l4.5 11.5L16.5 9l-2-5.5",
      "M12 9.2 13 11l-1 1.8L11 11Z"
    ],
    "lotus": [
      "M12 20.5c-4.8 0-8.5-3.4-8.5-8.2 2.8 0 5.4 1.4 8.5 4.6 3.1-3.2 5.7-4.6 8.5-4.6 0 4.8-3.7 8.2-8.5 8.2ZM12 16.9c-2.9-2.8-3-7.2 0-12.4 3 5.2 2.9 9.6 0 12.4Z",
      "M12 9.4l.8 1.5-.8 1.5-.8-1.5Z"
    ],
    "coin": [
      "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4 1.4 3.6L17 12l-3.6 1.4L12 17l-1.4-3.6L7 12l3.6-1.4Z",
      "M12 10.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"
    ],
    "flame": [
      "M12 2.8c1 4.2 5.2 6.2 5.2 11.2a5.2 5.2 0 0 1-10.4 0c0-2.6 1.3-4 2.7-5.3.3 1.7 1 2.5 2 2.9C11 9.6 10.9 6.2 12 2.8ZM9 21.2h6",
      "M12 12.6c.9 1.2 1.6 2 1.6 3a1.6 1.6 0 0 1-3.2 0c0-1 .7-1.8 1.6-3Z"
    ],
    "compass": [
      "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.7 5.3-2.1 5.3-5.3 2.1 2.1-5.3Z",
      "M12 10.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"
    ],
    "star": [
      "M12 2.5l1.9 6.1 6.1 1.9-6.1 1.9L12 18.5l-1.9-6.1L4 10.5l6.1-1.9Z",
      "M19 15.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7Z"
    ]
  },
  "CATEGORY_ICONS": {
    "love": "lotus",
    "spirituality": "moon",
    "finances": "coin",
    "intuition": "flame",
    "destiny": "compass",
    "daily": "star"
  },
  "POUCH_SVGS": {
    "love": "<svg class=\"pouch-svg\" viewBox=\"0 0 140 166\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\">\n  <defs>\n    <radialGradient id=\"vlvLBack\" cx=\"50%\" cy=\"54%\" r=\"54%\">\n      <stop offset=\"0%\" stop-color=\"rgba(216, 112, 168, 0.42)\"/>\n      <stop offset=\"66%\" stop-color=\"rgba(92, 34, 120, 0.16)\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(42, 14, 61, 0)\"/>\n    </radialGradient>\n    <linearGradient id=\"vlvLVel\" x1=\"0.45\" y1=\"0.12\" x2=\"0.55\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#63216b\"/>\n      <stop offset=\"28%\" stop-color=\"#491656\"/>\n      <stop offset=\"64%\" stop-color=\"#310d3f\"/>\n      <stop offset=\"100%\" stop-color=\"#1a0624\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvLFold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n      <stop offset=\"0%\" stop-color=\"rgba(0,0,0,0.48)\"/>\n      <stop offset=\"16%\" stop-color=\"rgba(0,0,0,0.12)\"/>\n      <stop offset=\"50%\" stop-color=\"rgba(255,255,255,0.09)\"/>\n      <stop offset=\"84%\" stop-color=\"rgba(0,0,0,0.14)\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(0,0,0,0.5)\"/>\n    </linearGradient>\n    <radialGradient id=\"vlvLShine\" cx=\"44%\" cy=\"42%\" r=\"44%\">\n      <stop offset=\"0%\" stop-color=\"rgba(249, 178, 214, 0.34)\"/>\n      <stop offset=\"55%\" stop-color=\"#9d4078\" stop-opacity=\"0.22\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(0,0,0,0)\"/>\n    </radialGradient>\n    <linearGradient id=\"vlvLRuffle\" x1=\"0.5\" y1=\"0\" x2=\"0.5\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#944a9c\"/>\n      <stop offset=\"46%\" stop-color=\"#5b206c\"/>\n      <stop offset=\"100%\" stop-color=\"#300e40\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvLCord\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#fff4d2\"/>\n      <stop offset=\"35%\" stop-color=\"#ecc978\"/>\n      <stop offset=\"72%\" stop-color=\"#c4944e\"/>\n      <stop offset=\"100%\" stop-color=\"#7c5426\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvLRim\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#fde4ec\" stop-opacity=\"0.72\"/>\n      <stop offset=\"50%\" stop-color=\"#f4a9c8\" stop-opacity=\"0.48\"/>\n      <stop offset=\"100%\" stop-color=\"#c4749d\" stop-opacity=\"0.32\"/>\n    </linearGradient>\n    <filter id=\"vlvLGlow\" x=\"-35%\" y=\"-35%\" width=\"170%\" height=\"170%\">\n      <feGaussianBlur in=\"SourceGraphic\" stdDeviation=\"1.05\" result=\"b\"/>\n      <feMerge><feMergeNode in=\"b\"/><feMergeNode in=\"SourceGraphic\"/></feMerge>\n    </filter>\n  </defs>\n\n  <ellipse cx=\"70\" cy=\"96\" rx=\"64\" ry=\"64\" fill=\"url(#vlvLBack)\"/>\n\n  <!-- ambient floating micro-stars around the pouch -->\n  <path class=\"pouch-twinkle pt-a\" d=\"M14.00,30.80 L14.83,33.55 L17.20,34.00 L14.83,34.45 L14.00,37.20 L13.17,34.45 L10.80,34.00 L13.17,33.55 Z\" fill=\"#fff8dc\"/>\n  <path class=\"pouch-twinkle pt-b\" d=\"M126.00,37.30 L126.70,39.62 L128.70,40.00 L126.70,40.38 L126.00,42.70 L125.30,40.38 L123.30,40.00 L125.30,39.62 Z\" fill=\"#fbcfe8\"/>\n  <path class=\"pouch-twinkle pt-c\" d=\"M10.00,119.70 L10.60,121.68 L12.30,122.00 L10.60,122.32 L10.00,124.30 L9.40,122.32 L7.70,122.00 L9.40,121.68 Z\" fill=\"#fbcfe8\"/>\n  <path class=\"pouch-twinkle pt-a\" d=\"M130.00,113.00 L130.78,115.58 L133.00,116.00 L130.78,116.42 L130.00,119.00 L129.22,116.42 L127.00,116.00 L129.22,115.58 Z\" fill=\"#fff8dc\"/>\n\n  <!-- golden satin drawstrings with ornamental beads and silk tassels -->\n  <path d=\"M36 40 C17 48, 11 68, 13 92 C15 114, 17 132, 21 145\" fill=\"none\" stroke=\"url(#vlvLCord)\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M36 40 C17 48, 11 68, 13 92 C15 114, 17 132, 21 145\" fill=\"none\" stroke=\"rgba(255,248,220,0.45)\" stroke-width=\"0.65\" stroke-linecap=\"round\"/>\n  <circle cx=\"21.2\" cy=\"145.5\" r=\"2.3\" fill=\"url(#vlvLCord)\"/>\n  <path d=\"M19.2 147.2 L17.6 155.8 Q21.2 157.5 24.8 155.8 L23.2 147.2 Z\" fill=\"url(#vlvLCord)\"/>\n  <line x1=\"21.2\" y1=\"147.8\" x2=\"21.2\" y2=\"156.2\" stroke=\"rgba(255,248,220,0.55)\" stroke-width=\"0.55\"/>\n\n  <path d=\"M104 40 C123 48, 129 68, 127 92 C125 114, 123 132, 119 145\" fill=\"none\" stroke=\"url(#vlvLCord)\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M104 40 C123 48, 129 68, 127 92 C125 114, 123 132, 119 145\" fill=\"none\" stroke=\"rgba(255,248,220,0.45)\" stroke-width=\"0.65\" stroke-linecap=\"round\"/>\n  <circle cx=\"118.8\" cy=\"145.5\" r=\"2.3\" fill=\"url(#vlvLCord)\"/>\n  <path d=\"M116.8 147.2 L115.2 155.8 Q118.8 157.5 122.4 155.8 L120.8 147.2 Z\" fill=\"url(#vlvLCord)\"/>\n  <line x1=\"118.8\" y1=\"147.8\" x2=\"118.8\" y2=\"156.2\" stroke=\"rgba(255,248,220,0.55)\" stroke-width=\"0.55\"/>\n\n  <!-- plush velvet pouch body -->\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvLVel)\"/>\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvLFold)\"/>\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvLShine)\"/>\n\n  <!-- soft drapery folds & velvet sheen -->\n  <path d=\"M46 45 C44 78, 43 108, 46 140 L50 140 C47 108, 48 78, 51 45 Z\" fill=\"rgba(0,0,0,0.22)\"/>\n  <path d=\"M90 45 C93 78, 94 108, 91 140 L87 140 C90 108, 89 78, 86 45 Z\" fill=\"rgba(0,0,0,0.22)\"/>\n  <path d=\"M58 44 C57 82, 56 112, 58 138 L61 138 C59 112, 60 82, 61 44 Z\" fill=\"rgba(0,0,0,0.11)\"/>\n  <path d=\"M82 44 C83 82, 84 112, 82 138 L79 138 C81 112, 80 82, 79 44 Z\" fill=\"rgba(0,0,0,0.11)\"/>\n  <path class=\"pouch-shimmer\" d=\"M56 62 C62 94, 65 120, 68 142 C60 120, 52 92, 56 62 Z\" fill=\"rgba(255,240,255,0.16)\"/>\n  <!-- subtle embroidered gold border piping around the body -->\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"none\" stroke=\"url(#vlvLRim)\" stroke-width=\"1.05\"/>\n\n  <g transform=\"translate(70 100)\" filter=\"url(#vlvLGlow)\">\n    \n    <g class=\"pouch-emb\" fill=\"none\" stroke=\"#f7d9c4\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n      <path d=\"M-6.5,-18.5 C-22,-16.5 -26.5,-2 -22,12.5 C-18.5,24.5 -6,28 4,22.5\n               C-6,24 -14.5,14 -14,1 C-13.5,-10.5 -8.5,-16.5 -6.5,-18.5 Z\"\n            fill=\"rgba(249, 198, 216, 0.25)\" stroke=\"#f7d9c4\" stroke-width=\"1.25\"/>\n      <path d=\"M-2,8 L6,-22 L13,9 Z\" fill=\"rgba(255,220,232,0.12)\" stroke-width=\"1.15\"/>\n      <path d=\"M6,-22 L6,9\" stroke-width=\"0.6\" opacity=\"0.9\"/>\n      <path d=\"M6,-22 L1,8\" stroke-width=\"0.45\" opacity=\"0.6\"/>\n      <path d=\"M-6,9 L-0.5,-12 L7,10 Z\" fill=\"rgba(255,220,232,0.08)\" stroke-width=\"1.05\"/>\n      <path d=\"M-0.5,-12 L-0.5,10\" stroke-width=\"0.5\" opacity=\"0.85\"/>\n      <path d=\"M5,9 L12,-16 L18,10 Z\" fill=\"rgba(255,220,232,0.09)\" stroke-width=\"1.05\"/>\n      <path d=\"M12,-16 L12,10\" stroke-width=\"0.5\" opacity=\"0.85\"/>\n      <path d=\"M10,10 L16.5,-8 L22,10.5 Z\" stroke-width=\"0.9\"/>\n      <path d=\"M1,11 L5,-4 L10,11 Z\" stroke-width=\"0.8\"/>\n    </g>\n    <path d=\"M-18.00,-24.60 L-17.32,-22.36 L-15.40,-22.00 L-17.32,-21.64 L-18.00,-19.40 L-18.68,-21.64 L-20.60,-22.00 L-18.68,-22.36 Z\" fill=\"#fff2e6\"/>\n    <path d=\"M16.00,-26.00 L16.52,-24.28 L18.00,-24.00 L16.52,-23.72 L16.00,-22.00 L15.48,-23.72 L14.00,-24.00 L15.48,-24.28 Z\" fill=\"#f7d9c4\"/>\n    <path d=\"M22.00,-9.80 L22.47,-8.25 L23.80,-8.00 L22.47,-7.75 L22.00,-6.20 L21.53,-7.75 L20.20,-8.00 L21.53,-8.25 Z\" fill=\"#fff2e6\"/>\n    <path d=\"M-20.00,6.30 L-19.56,7.76 L-18.30,8.00 L-19.56,8.24 L-20.00,9.70 L-20.44,8.24 L-21.70,8.00 L-20.44,7.76 Z\" fill=\"#f7d9c4\"/>\n    <circle cx=\"-14.00\" cy=\"-20.00\" r=\"0.75\" fill=\"#f7d9c4\"/>\n    <circle cx=\"20.00\" cy=\"-16.00\" r=\"0.70\" fill=\"#f7d9c4\"/>\n    <circle cx=\"10.00\" cy=\"-26.00\" r=\"0.60\" fill=\"#fff2e6\"/>\n    <circle cx=\"-8.00\" cy=\"22.00\" r=\"0.65\" fill=\"#f7d9c4\"/>\n    <circle cx=\"20.00\" cy=\"6.00\" r=\"0.55\" fill=\"#f7d9c4\"/>\n    \n  </g>\n\n  <!-- cinched golden drawstring channel + bow knot -->\n  <ellipse cx=\"70\" cy=\"42.8\" rx=\"35\" ry=\"7.4\" fill=\"#210c32\"/>\n  <path d=\"M36 42.5 Q70 36.2 104 42.5\" fill=\"none\" stroke=\"url(#vlvLCord)\" stroke-width=\"2.0\" stroke-linecap=\"round\"/>\n  <path d=\"M40 45 Q70 40.2 100 45\" fill=\"none\" stroke=\"url(#vlvLCord)\" stroke-width=\"0.85\" stroke-linecap=\"round\" opacity=\"0.8\"/>\n  <circle cx=\"70\" cy=\"40.8\" r=\"2.2\" fill=\"#fff2cc\" stroke=\"url(#vlvLCord)\" stroke-width=\"0.9\"/>\n\n  \n  <!-- lush ruffled velvet collar with golden-edged top trim -->\n  <path d=\"M39 40\n           C36 31.5, 40 20, 47 16.8\n           C51 23.2, 55 14.8, 61 16.2\n           C65 23.5, 69 13.4, 75 15.8\n           C80 23, 85 14.4, 91 16.8\n           C97 23.5, 106 20.5, 103 40\n           C94 45.2, 80 47.4, 70 47.4\n           C60 47.4, 46 45.2, 39 40 Z\"\n        fill=\"url(#vlvLRuffle)\"/>\n  <path d=\"M47 16.8 C51 21.8, 55 15.8, 61 16.2\" fill=\"none\" stroke=\"rgba(253, 212, 232, 0.85)\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.72\"/>\n  <path d=\"M61 16.2 C65 21.8, 69 14.8, 75 15.8\" fill=\"none\" stroke=\"#fff2d6\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.78\"/>\n  <path d=\"M75 15.8 C80 21.8, 85 15, 91 16.8\" fill=\"none\" stroke=\"rgba(253, 212, 232, 0.85)\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.72\"/>\n  <path d=\"M50 18 C49 27, 48 35, 49 42.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.4)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M62 16.5 C61 27, 61 35, 61 44.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.32)\" stroke-width=\"1.45\" stroke-linecap=\"round\"/>\n  <path d=\"M75 16 C76 27, 76 35, 75 44.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.32)\" stroke-width=\"1.45\" stroke-linecap=\"round\"/>\n  <path d=\"M89 17.2 C91 27, 92 35, 91 42.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.4)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M39 40\n           C36 31.5, 40 20, 47 16.8\n           C51 23.2, 55 14.8, 61 16.2\n           C65 23.5, 69 13.4, 75 15.8\n           C80 23, 85 14.4, 91 16.8\n           C97 23.5, 106 20.5, 103 40\n           C94 45.2, 80 47.4, 70 47.4\n           C60 47.4, 46 45.2, 39 40 Z\"\n        fill=\"none\" stroke=\"url(#vlvLRim)\" stroke-width=\"0.75\"/>\n\n</svg>",
    "prosperity": "<svg class=\"pouch-svg\" viewBox=\"0 0 140 166\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\">\n  <defs>\n    <radialGradient id=\"vlvPBack\" cx=\"50%\" cy=\"54%\" r=\"54%\">\n      <stop offset=\"0%\" stop-color=\"rgba(224, 178, 86, 0.38)\"/>\n      <stop offset=\"66%\" stop-color=\"rgba(92, 38, 124, 0.16)\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(42, 14, 61, 0)\"/>\n    </radialGradient>\n    <linearGradient id=\"vlvPVel\" x1=\"0.45\" y1=\"0.12\" x2=\"0.55\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#59236b\"/>\n      <stop offset=\"28%\" stop-color=\"#411554\"/>\n      <stop offset=\"64%\" stop-color=\"#2b0d3c\"/>\n      <stop offset=\"100%\" stop-color=\"#180622\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvPFold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n      <stop offset=\"0%\" stop-color=\"rgba(0,0,0,0.48)\"/>\n      <stop offset=\"16%\" stop-color=\"rgba(0,0,0,0.12)\"/>\n      <stop offset=\"50%\" stop-color=\"rgba(255,255,255,0.09)\"/>\n      <stop offset=\"84%\" stop-color=\"rgba(0,0,0,0.14)\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(0,0,0,0.5)\"/>\n    </linearGradient>\n    <radialGradient id=\"vlvPShine\" cx=\"44%\" cy=\"42%\" r=\"44%\">\n      <stop offset=\"0%\" stop-color=\"rgba(250, 219, 138, 0.30)\"/>\n      <stop offset=\"55%\" stop-color=\"#854a78\" stop-opacity=\"0.22\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(0,0,0,0)\"/>\n    </radialGradient>\n    <linearGradient id=\"vlvPRuffle\" x1=\"0.5\" y1=\"0\" x2=\"0.5\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#8a4f96\"/>\n      <stop offset=\"46%\" stop-color=\"#542266\"/>\n      <stop offset=\"100%\" stop-color=\"#2e0f3d\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvPCord\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#fff4d2\"/>\n      <stop offset=\"35%\" stop-color=\"#ecc978\"/>\n      <stop offset=\"72%\" stop-color=\"#c4944e\"/>\n      <stop offset=\"100%\" stop-color=\"#7c5426\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvPRim\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#fff4c2\" stop-opacity=\"0.72\"/>\n      <stop offset=\"50%\" stop-color=\"#ecc86b\" stop-opacity=\"0.48\"/>\n      <stop offset=\"100%\" stop-color=\"#b68838\" stop-opacity=\"0.32\"/>\n    </linearGradient>\n    <filter id=\"vlvPGlow\" x=\"-35%\" y=\"-35%\" width=\"170%\" height=\"170%\">\n      <feGaussianBlur in=\"SourceGraphic\" stdDeviation=\"1.05\" result=\"b\"/>\n      <feMerge><feMergeNode in=\"b\"/><feMergeNode in=\"SourceGraphic\"/></feMerge>\n    </filter>\n  </defs>\n\n  <ellipse cx=\"70\" cy=\"96\" rx=\"64\" ry=\"64\" fill=\"url(#vlvPBack)\"/>\n\n  <!-- ambient floating micro-stars around the pouch -->\n  <path class=\"pouch-twinkle pt-a\" d=\"M14.00,30.80 L14.83,33.55 L17.20,34.00 L14.83,34.45 L14.00,37.20 L13.17,34.45 L10.80,34.00 L13.17,33.55 Z\" fill=\"#fff8dc\"/>\n  <path class=\"pouch-twinkle pt-b\" d=\"M126.00,37.30 L126.70,39.62 L128.70,40.00 L126.70,40.38 L126.00,42.70 L125.30,40.38 L123.30,40.00 L125.30,39.62 Z\" fill=\"#fde68a\"/>\n  <path class=\"pouch-twinkle pt-c\" d=\"M10.00,119.70 L10.60,121.68 L12.30,122.00 L10.60,122.32 L10.00,124.30 L9.40,122.32 L7.70,122.00 L9.40,121.68 Z\" fill=\"#fde68a\"/>\n  <path class=\"pouch-twinkle pt-a\" d=\"M130.00,113.00 L130.78,115.58 L133.00,116.00 L130.78,116.42 L130.00,119.00 L129.22,116.42 L127.00,116.00 L129.22,115.58 Z\" fill=\"#fff8dc\"/>\n\n  <!-- golden satin drawstrings with ornamental beads and silk tassels -->\n  <path d=\"M36 40 C17 48, 11 68, 13 92 C15 114, 17 132, 21 145\" fill=\"none\" stroke=\"url(#vlvPCord)\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M36 40 C17 48, 11 68, 13 92 C15 114, 17 132, 21 145\" fill=\"none\" stroke=\"rgba(255,248,220,0.45)\" stroke-width=\"0.65\" stroke-linecap=\"round\"/>\n  <circle cx=\"21.2\" cy=\"145.5\" r=\"2.3\" fill=\"url(#vlvPCord)\"/>\n  <path d=\"M19.2 147.2 L17.6 155.8 Q21.2 157.5 24.8 155.8 L23.2 147.2 Z\" fill=\"url(#vlvPCord)\"/>\n  <line x1=\"21.2\" y1=\"147.8\" x2=\"21.2\" y2=\"156.2\" stroke=\"rgba(255,248,220,0.55)\" stroke-width=\"0.55\"/>\n\n  <path d=\"M104 40 C123 48, 129 68, 127 92 C125 114, 123 132, 119 145\" fill=\"none\" stroke=\"url(#vlvPCord)\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M104 40 C123 48, 129 68, 127 92 C125 114, 123 132, 119 145\" fill=\"none\" stroke=\"rgba(255,248,220,0.45)\" stroke-width=\"0.65\" stroke-linecap=\"round\"/>\n  <circle cx=\"118.8\" cy=\"145.5\" r=\"2.3\" fill=\"url(#vlvPCord)\"/>\n  <path d=\"M116.8 147.2 L115.2 155.8 Q118.8 157.5 122.4 155.8 L120.8 147.2 Z\" fill=\"url(#vlvPCord)\"/>\n  <line x1=\"118.8\" y1=\"147.8\" x2=\"118.8\" y2=\"156.2\" stroke=\"rgba(255,248,220,0.55)\" stroke-width=\"0.55\"/>\n\n  <!-- plush velvet pouch body -->\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvPVel)\"/>\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvPFold)\"/>\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvPShine)\"/>\n\n  <!-- soft drapery folds & velvet sheen -->\n  <path d=\"M46 45 C44 78, 43 108, 46 140 L50 140 C47 108, 48 78, 51 45 Z\" fill=\"rgba(0,0,0,0.22)\"/>\n  <path d=\"M90 45 C93 78, 94 108, 91 140 L87 140 C90 108, 89 78, 86 45 Z\" fill=\"rgba(0,0,0,0.22)\"/>\n  <path d=\"M58 44 C57 82, 56 112, 58 138 L61 138 C59 112, 60 82, 61 44 Z\" fill=\"rgba(0,0,0,0.11)\"/>\n  <path d=\"M82 44 C83 82, 84 112, 82 138 L79 138 C81 112, 80 82, 79 44 Z\" fill=\"rgba(0,0,0,0.11)\"/>\n  <path class=\"pouch-shimmer\" d=\"M56 62 C62 94, 65 120, 68 142 C60 120, 52 92, 56 62 Z\" fill=\"rgba(255,240,255,0.16)\"/>\n  <!-- subtle embroidered gold border piping around the body -->\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"none\" stroke=\"url(#vlvPRim)\" stroke-width=\"1.05\"/>\n\n  <g transform=\"translate(70 100)\" filter=\"url(#vlvPGlow)\">\n    <g class=\"pouch-emb\" fill=\"none\" stroke=\"#f4d478\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"0\" cy=\"0\" r=\"7.6\" fill=\"rgba(244, 212, 120, 0.23)\" stroke=\"#f4d478\" stroke-width=\"1.3\"/>\n<circle cx=\"0\" cy=\"0\" r=\"4.41\" stroke=\"#fff4cc\" stroke-width=\"0.75\" opacity=\"0.9\"/>\n<circle cx=\"0\" cy=\"0\" r=\"1.4\" fill=\"#fff4cc\" stroke=\"none\"/>\n<line x1=\"0.00\" y1=\"-1.67\" x2=\"0.00\" y2=\"-3.65\" stroke-width=\"0.6\"/>\n<line x1=\"1.18\" y1=\"-1.18\" x2=\"2.58\" y2=\"-2.58\" stroke-width=\"0.6\"/>\n<line x1=\"1.67\" y1=\"0.00\" x2=\"3.65\" y2=\"0.00\" stroke-width=\"0.6\"/>\n<line x1=\"1.18\" y1=\"1.18\" x2=\"2.58\" y2=\"2.58\" stroke-width=\"0.6\"/>\n<line x1=\"0.00\" y1=\"1.67\" x2=\"0.00\" y2=\"3.65\" stroke-width=\"0.6\"/>\n<line x1=\"-1.18\" y1=\"1.18\" x2=\"-2.58\" y2=\"2.58\" stroke-width=\"0.6\"/>\n<line x1=\"-1.67\" y1=\"0.00\" x2=\"-3.65\" y2=\"0.00\" stroke-width=\"0.6\"/>\n<line x1=\"-1.18\" y1=\"-1.18\" x2=\"-2.58\" y2=\"-2.58\" stroke-width=\"0.6\"/>\n<path d=\"M1.65,-9.10 L0.00,-21.80 L-1.65,-9.10\" fill=\"rgba(253,230,138,0.12)\" stroke-width=\"1.1\"/>\n<path d=\"M3.60,-8.68 Q7.88,-12.75 7.73,-18.66\" stroke-width=\"1.1\"/>\n<path d=\"M7.60,-5.27 L15.41,-15.41 L5.27,-7.60\" fill=\"rgba(253,230,138,0.12)\" stroke-width=\"1.1\"/>\n<path d=\"M8.68,-3.60 Q14.59,-3.45 18.66,-7.73\" stroke-width=\"1.1\"/>\n<path d=\"M9.10,1.65 L21.80,0.00 L9.10,-1.65\" fill=\"rgba(253,230,138,0.12)\" stroke-width=\"1.1\"/>\n<path d=\"M8.68,3.60 Q12.75,7.88 18.66,7.73\" stroke-width=\"1.1\"/>\n<path d=\"M5.27,7.60 L15.41,15.41 L7.60,5.27\" fill=\"rgba(253,230,138,0.12)\" stroke-width=\"1.1\"/>\n<path d=\"M3.60,8.68 Q3.45,14.59 7.73,18.66\" stroke-width=\"1.1\"/>\n<path d=\"M-1.65,9.10 L0.00,21.80 L1.65,9.10\" fill=\"rgba(253,230,138,0.12)\" stroke-width=\"1.1\"/>\n<path d=\"M-3.60,8.68 Q-7.88,12.75 -7.73,18.66\" stroke-width=\"1.1\"/>\n<path d=\"M-7.60,5.27 L-15.41,15.41 L-5.27,7.60\" fill=\"rgba(253,230,138,0.12)\" stroke-width=\"1.1\"/>\n<path d=\"M-8.68,3.60 Q-14.59,3.45 -18.66,7.73\" stroke-width=\"1.1\"/>\n<path d=\"M-9.10,-1.65 L-21.80,0.00 L-9.10,1.65\" fill=\"rgba(253,230,138,0.12)\" stroke-width=\"1.1\"/>\n<path d=\"M-8.68,-3.60 Q-12.75,-7.88 -18.66,-7.73\" stroke-width=\"1.1\"/>\n<path d=\"M-5.27,-7.60 L-15.41,-15.41 L-7.60,-5.27\" fill=\"rgba(253,230,138,0.12)\" stroke-width=\"1.1\"/>\n<path d=\"M-3.60,-8.68 Q-3.45,-14.59 -7.73,-18.66\" stroke-width=\"1.1\"/>\n</g>\n<path d=\"M-22.00,-21.80 L-21.53,-20.25 L-20.20,-20.00 L-21.53,-19.75 L-22.00,-18.20 L-22.47,-19.75 L-23.80,-20.00 L-22.47,-20.25 Z\" fill=\"#fff4cc\"/>\n<path d=\"M22.00,-20.80 L22.47,-19.25 L23.80,-19.00 L22.47,-18.75 L22.00,-17.20 L21.53,-18.75 L20.20,-19.00 L21.53,-19.25 Z\" fill=\"#fff4cc\"/>\n<circle cx=\"-23.00\" cy=\"12.00\" r=\"0.70\" fill=\"#f4d478\"/>\n<circle cx=\"23.00\" cy=\"12.00\" r=\"0.70\" fill=\"#f4d478\"/>\n  </g>\n\n  <!-- cinched golden drawstring channel + bow knot -->\n  <ellipse cx=\"70\" cy=\"42.8\" rx=\"35\" ry=\"7.4\" fill=\"#210c32\"/>\n  <path d=\"M36 42.5 Q70 36.2 104 42.5\" fill=\"none\" stroke=\"url(#vlvPCord)\" stroke-width=\"2.0\" stroke-linecap=\"round\"/>\n  <path d=\"M40 45 Q70 40.2 100 45\" fill=\"none\" stroke=\"url(#vlvPCord)\" stroke-width=\"0.85\" stroke-linecap=\"round\" opacity=\"0.8\"/>\n  <circle cx=\"70\" cy=\"40.8\" r=\"2.2\" fill=\"#fff2cc\" stroke=\"url(#vlvPCord)\" stroke-width=\"0.9\"/>\n\n  \n  <!-- lush ruffled velvet collar with golden-edged top trim -->\n  <path d=\"M39 40\n           C36 31.5, 40 20, 47 16.8\n           C51 23.2, 55 14.8, 61 16.2\n           C65 23.5, 69 13.4, 75 15.8\n           C80 23, 85 14.4, 91 16.8\n           C97 23.5, 106 20.5, 103 40\n           C94 45.2, 80 47.4, 70 47.4\n           C60 47.4, 46 45.2, 39 40 Z\"\n        fill=\"url(#vlvPRuffle)\"/>\n  <path d=\"M47 16.8 C51 21.8, 55 15.8, 61 16.2\" fill=\"none\" stroke=\"rgba(253, 230, 138, 0.85)\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.72\"/>\n  <path d=\"M61 16.2 C65 21.8, 69 14.8, 75 15.8\" fill=\"none\" stroke=\"#fff2d6\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.78\"/>\n  <path d=\"M75 15.8 C80 21.8, 85 15, 91 16.8\" fill=\"none\" stroke=\"rgba(253, 230, 138, 0.85)\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.72\"/>\n  <path d=\"M50 18 C49 27, 48 35, 49 42.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.4)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M62 16.5 C61 27, 61 35, 61 44.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.32)\" stroke-width=\"1.45\" stroke-linecap=\"round\"/>\n  <path d=\"M75 16 C76 27, 76 35, 75 44.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.32)\" stroke-width=\"1.45\" stroke-linecap=\"round\"/>\n  <path d=\"M89 17.2 C91 27, 92 35, 91 42.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.4)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M39 40\n           C36 31.5, 40 20, 47 16.8\n           C51 23.2, 55 14.8, 61 16.2\n           C65 23.5, 69 13.4, 75 15.8\n           C80 23, 85 14.4, 91 16.8\n           C97 23.5, 106 20.5, 103 40\n           C94 45.2, 80 47.4, 70 47.4\n           C60 47.4, 46 45.2, 39 40 Z\"\n        fill=\"none\" stroke=\"url(#vlvPRim)\" stroke-width=\"0.75\"/>\n\n</svg>",
    "daily": "<svg class=\"pouch-svg\" viewBox=\"0 0 140 166\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\">\n  <defs>\n    <radialGradient id=\"vlvDBack\" cx=\"50%\" cy=\"54%\" r=\"54%\">\n      <stop offset=\"0%\" stop-color=\"rgba(139, 92, 246, 0.45)\"/>\n      <stop offset=\"66%\" stop-color=\"rgba(56, 189, 248, 0.14)\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(42, 14, 61, 0)\"/>\n    </radialGradient>\n    <linearGradient id=\"vlvDVel\" x1=\"0.45\" y1=\"0.12\" x2=\"0.55\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#4d2482\"/>\n      <stop offset=\"28%\" stop-color=\"#391766\"/>\n      <stop offset=\"64%\" stop-color=\"#250d49\"/>\n      <stop offset=\"100%\" stop-color=\"#14062b\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvDFold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n      <stop offset=\"0%\" stop-color=\"rgba(0,0,0,0.48)\"/>\n      <stop offset=\"16%\" stop-color=\"rgba(0,0,0,0.12)\"/>\n      <stop offset=\"50%\" stop-color=\"rgba(255,255,255,0.09)\"/>\n      <stop offset=\"84%\" stop-color=\"rgba(0,0,0,0.14)\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(0,0,0,0.5)\"/>\n    </linearGradient>\n    <radialGradient id=\"vlvDShine\" cx=\"44%\" cy=\"42%\" r=\"44%\">\n      <stop offset=\"0%\" stop-color=\"rgba(186, 170, 255, 0.34)\"/>\n      <stop offset=\"55%\" stop-color=\"#5c369e\" stop-opacity=\"0.22\"/>\n      <stop offset=\"100%\" stop-color=\"rgba(0,0,0,0)\"/>\n    </radialGradient>\n    <linearGradient id=\"vlvDRuffle\" x1=\"0.5\" y1=\"0\" x2=\"0.5\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#7d52b8\"/>\n      <stop offset=\"46%\" stop-color=\"#4b2380\"/>\n      <stop offset=\"100%\" stop-color=\"#280f4c\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvDCord\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#fff4d2\"/>\n      <stop offset=\"35%\" stop-color=\"#ecc978\"/>\n      <stop offset=\"72%\" stop-color=\"#c4944e\"/>\n      <stop offset=\"100%\" stop-color=\"#7c5426\"/>\n    </linearGradient>\n    <linearGradient id=\"vlvDRim\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0%\" stop-color=\"#e0f7ff\" stop-opacity=\"0.72\"/>\n      <stop offset=\"50%\" stop-color=\"#c4b5fd\" stop-opacity=\"0.48\"/>\n      <stop offset=\"100%\" stop-color=\"#7c5fd4\" stop-opacity=\"0.32\"/>\n    </linearGradient>\n    <filter id=\"vlvDGlow\" x=\"-35%\" y=\"-35%\" width=\"170%\" height=\"170%\">\n      <feGaussianBlur in=\"SourceGraphic\" stdDeviation=\"1.05\" result=\"b\"/>\n      <feMerge><feMergeNode in=\"b\"/><feMergeNode in=\"SourceGraphic\"/></feMerge>\n    </filter>\n  </defs>\n\n  <ellipse cx=\"70\" cy=\"96\" rx=\"64\" ry=\"64\" fill=\"url(#vlvDBack)\"/>\n\n  <!-- ambient floating micro-stars around the pouch -->\n  <path class=\"pouch-twinkle pt-a\" d=\"M14.00,30.80 L14.83,33.55 L17.20,34.00 L14.83,34.45 L14.00,37.20 L13.17,34.45 L10.80,34.00 L13.17,33.55 Z\" fill=\"#fff8dc\"/>\n  <path class=\"pouch-twinkle pt-b\" d=\"M126.00,37.30 L126.70,39.62 L128.70,40.00 L126.70,40.38 L126.00,42.70 L125.30,40.38 L123.30,40.00 L125.30,39.62 Z\" fill=\"#a5f3fc\"/>\n  <path class=\"pouch-twinkle pt-c\" d=\"M10.00,119.70 L10.60,121.68 L12.30,122.00 L10.60,122.32 L10.00,124.30 L9.40,122.32 L7.70,122.00 L9.40,121.68 Z\" fill=\"#a5f3fc\"/>\n  <path class=\"pouch-twinkle pt-a\" d=\"M130.00,113.00 L130.78,115.58 L133.00,116.00 L130.78,116.42 L130.00,119.00 L129.22,116.42 L127.00,116.00 L129.22,115.58 Z\" fill=\"#fff8dc\"/>\n\n  <!-- golden satin drawstrings with ornamental beads and silk tassels -->\n  <path d=\"M36 40 C17 48, 11 68, 13 92 C15 114, 17 132, 21 145\" fill=\"none\" stroke=\"url(#vlvDCord)\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M36 40 C17 48, 11 68, 13 92 C15 114, 17 132, 21 145\" fill=\"none\" stroke=\"rgba(255,248,220,0.45)\" stroke-width=\"0.65\" stroke-linecap=\"round\"/>\n  <circle cx=\"21.2\" cy=\"145.5\" r=\"2.3\" fill=\"url(#vlvDCord)\"/>\n  <path d=\"M19.2 147.2 L17.6 155.8 Q21.2 157.5 24.8 155.8 L23.2 147.2 Z\" fill=\"url(#vlvDCord)\"/>\n  <line x1=\"21.2\" y1=\"147.8\" x2=\"21.2\" y2=\"156.2\" stroke=\"rgba(255,248,220,0.55)\" stroke-width=\"0.55\"/>\n\n  <path d=\"M104 40 C123 48, 129 68, 127 92 C125 114, 123 132, 119 145\" fill=\"none\" stroke=\"url(#vlvDCord)\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"M104 40 C123 48, 129 68, 127 92 C125 114, 123 132, 119 145\" fill=\"none\" stroke=\"rgba(255,248,220,0.45)\" stroke-width=\"0.65\" stroke-linecap=\"round\"/>\n  <circle cx=\"118.8\" cy=\"145.5\" r=\"2.3\" fill=\"url(#vlvDCord)\"/>\n  <path d=\"M116.8 147.2 L115.2 155.8 Q118.8 157.5 122.4 155.8 L120.8 147.2 Z\" fill=\"url(#vlvDCord)\"/>\n  <line x1=\"118.8\" y1=\"147.8\" x2=\"118.8\" y2=\"156.2\" stroke=\"rgba(255,248,220,0.55)\" stroke-width=\"0.55\"/>\n\n  <!-- plush velvet pouch body -->\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvDVel)\"/>\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvDFold)\"/>\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"url(#vlvDShine)\"/>\n\n  <!-- soft drapery folds & velvet sheen -->\n  <path d=\"M46 45 C44 78, 43 108, 46 140 L50 140 C47 108, 48 78, 51 45 Z\" fill=\"rgba(0,0,0,0.22)\"/>\n  <path d=\"M90 45 C93 78, 94 108, 91 140 L87 140 C90 108, 89 78, 86 45 Z\" fill=\"rgba(0,0,0,0.22)\"/>\n  <path d=\"M58 44 C57 82, 56 112, 58 138 L61 138 C59 112, 60 82, 61 44 Z\" fill=\"rgba(0,0,0,0.11)\"/>\n  <path d=\"M82 44 C83 82, 84 112, 82 138 L79 138 C81 112, 80 82, 79 44 Z\" fill=\"rgba(0,0,0,0.11)\"/>\n  <path class=\"pouch-shimmer\" d=\"M56 62 C62 94, 65 120, 68 142 C60 120, 52 92, 56 62 Z\" fill=\"rgba(255,240,255,0.16)\"/>\n  <!-- subtle embroidered gold border piping around the body -->\n  <path d=\"M36 44 C22 54, 17 86, 20 122 C22 140, 38 151, 70 151 C102 151, 118 140, 120 122 C123 86, 118 54, 104 44 Z\" fill=\"none\" stroke=\"url(#vlvDRim)\" stroke-width=\"1.05\"/>\n\n  <g transform=\"translate(70 100)\" filter=\"url(#vlvDGlow)\">\n    <g class=\"pouch-emb\" fill=\"none\" stroke=\"#f0d88c\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M-18,0 C-10,-9.4 10,-9.4 18,0 C10,9.4 -10,9.4 -18,0 Z\" fill=\"rgba(220, 200, 255, 0.22)\" stroke=\"#f0d88c\" stroke-width=\"1.25\"/>\n<circle cx=\"0\" cy=\"0\" r=\"5.4\" fill=\"rgba(165,243,252,0.18)\" stroke=\"#f0d88c\" stroke-width=\"1.05\"/>\n<circle cx=\"0\" cy=\"0\" r=\"2.45\" fill=\"#f0d88c\" stroke=\"none\"/>\n<circle cx=\"-1.1\" cy=\"-1.2\" r=\"0.85\" fill=\"#ffffff\" stroke=\"none\" opacity=\"0.95\"/>\n<path d=\"M-12.60,-8.48 L-17.20,-16.88\" stroke-width=\"0.95\"/>\n<path d=\"M-12.60,8.48 L-17.20,16.88\" stroke-width=\"0.95\"/>\n<path d=\"M-9.45,-7.22 L-12.90,-16.47\" stroke-width=\"0.95\"/>\n<path d=\"M-9.45,7.22 L-12.90,16.47\" stroke-width=\"0.95\"/>\n<path d=\"M-6.30,-6.32 L-8.60,-16.42\" stroke-width=\"0.95\"/>\n<path d=\"M-6.30,6.32 L-8.60,16.42\" stroke-width=\"0.95\"/>\n<path d=\"M-3.15,-5.78 L-4.30,-16.73\" stroke-width=\"0.95\"/>\n<path d=\"M-3.15,5.78 L-4.30,16.73\" stroke-width=\"0.95\"/>\n<path d=\"M0.00,-5.60 L0.00,-17.40\" stroke-width=\"0.95\"/>\n<path d=\"M0.00,5.60 L0.00,17.40\" stroke-width=\"0.95\"/>\n<path d=\"M3.15,-5.78 L4.30,-16.73\" stroke-width=\"0.95\"/>\n<path d=\"M3.15,5.78 L4.30,16.73\" stroke-width=\"0.95\"/>\n<path d=\"M6.30,-6.32 L8.60,-16.42\" stroke-width=\"0.95\"/>\n<path d=\"M6.30,6.32 L8.60,16.42\" stroke-width=\"0.95\"/>\n<path d=\"M9.45,-7.22 L12.90,-16.47\" stroke-width=\"0.95\"/>\n<path d=\"M9.45,7.22 L12.90,16.47\" stroke-width=\"0.95\"/>\n<path d=\"M12.60,-8.48 L17.20,-16.88\" stroke-width=\"0.95\"/>\n<path d=\"M12.60,8.48 L17.20,16.88\" stroke-width=\"0.95\"/>\n<path d=\"M-28,-6 C-34,-2 -34,8 -27,13 C-32,6 -31,-2 -28,-6 Z\" fill=\"rgba(220, 200, 255, 0.22)\" stroke=\"#f0d88c\" stroke-width=\"1.1\"/>\n<path d=\"M28,-6 C34,-2 34,8 27,13 C32,6 31,-2 28,-6 Z\" fill=\"rgba(220, 200, 255, 0.22)\" stroke=\"#f0d88c\" stroke-width=\"1.1\"/>\n</g>\n<path d=\"M-22.00,-22.00 L-21.48,-20.28 L-20.00,-20.00 L-21.48,-19.72 L-22.00,-18.00 L-22.52,-19.72 L-24.00,-20.00 L-22.52,-20.28 Z\" fill=\"#e9d5ff\"/>\n<path d=\"M22.00,-22.00 L22.52,-20.28 L24.00,-20.00 L22.52,-19.72 L22.00,-18.00 L21.48,-19.72 L20.00,-20.00 L21.48,-20.28 Z\" fill=\"#a5f3fc\"/>\n<path d=\"M0.00,-27.70 L0.44,-26.24 L1.70,-26.00 L0.44,-25.76 L0.00,-24.30 L-0.44,-25.76 L-1.70,-26.00 L-0.44,-26.24 Z\" fill=\"#fff4cc\"/>\n<path d=\"M-24.00,16.50 L-23.61,17.79 L-22.50,18.00 L-23.61,18.21 L-24.00,19.50 L-24.39,18.21 L-25.50,18.00 L-24.39,17.79 Z\" fill=\"#f0d88c\"/>\n<path d=\"M24.00,16.50 L24.39,17.79 L25.50,18.00 L24.39,18.21 L24.00,19.50 L23.61,18.21 L22.50,18.00 L23.61,17.79 Z\" fill=\"#f0d88c\"/>\n<circle cx=\"-16.00\" cy=\"-18.00\" r=\"0.65\" fill=\"#f0d88c\"/>\n<circle cx=\"16.00\" cy=\"-18.00\" r=\"0.65\" fill=\"#f0d88c\"/>\n<circle cx=\"-30.00\" cy=\"4.00\" r=\"0.55\" fill=\"#a5f3fc\"/>\n<circle cx=\"30.00\" cy=\"4.00\" r=\"0.55\" fill=\"#a5f3fc\"/>\n  </g>\n\n  <!-- cinched golden drawstring channel + bow knot -->\n  <ellipse cx=\"70\" cy=\"42.8\" rx=\"35\" ry=\"7.4\" fill=\"#210c32\"/>\n  <path d=\"M36 42.5 Q70 36.2 104 42.5\" fill=\"none\" stroke=\"url(#vlvDCord)\" stroke-width=\"2.0\" stroke-linecap=\"round\"/>\n  <path d=\"M40 45 Q70 40.2 100 45\" fill=\"none\" stroke=\"url(#vlvDCord)\" stroke-width=\"0.85\" stroke-linecap=\"round\" opacity=\"0.8\"/>\n  <circle cx=\"70\" cy=\"40.8\" r=\"2.2\" fill=\"#fff2cc\" stroke=\"url(#vlvDCord)\" stroke-width=\"0.9\"/>\n\n  \n  <!-- lush ruffled velvet collar with golden-edged top trim -->\n  <path d=\"M39 40\n           C36 31.5, 40 20, 47 16.8\n           C51 23.2, 55 14.8, 61 16.2\n           C65 23.5, 69 13.4, 75 15.8\n           C80 23, 85 14.4, 91 16.8\n           C97 23.5, 106 20.5, 103 40\n           C94 45.2, 80 47.4, 70 47.4\n           C60 47.4, 46 45.2, 39 40 Z\"\n        fill=\"url(#vlvDRuffle)\"/>\n  <path d=\"M47 16.8 C51 21.8, 55 15.8, 61 16.2\" fill=\"none\" stroke=\"rgba(196, 224, 255, 0.85)\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.72\"/>\n  <path d=\"M61 16.2 C65 21.8, 69 14.8, 75 15.8\" fill=\"none\" stroke=\"#fff2d6\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.78\"/>\n  <path d=\"M75 15.8 C80 21.8, 85 15, 91 16.8\" fill=\"none\" stroke=\"rgba(196, 224, 255, 0.85)\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.72\"/>\n  <path d=\"M50 18 C49 27, 48 35, 49 42.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.4)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M62 16.5 C61 27, 61 35, 61 44.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.32)\" stroke-width=\"1.45\" stroke-linecap=\"round\"/>\n  <path d=\"M75 16 C76 27, 76 35, 75 44.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.32)\" stroke-width=\"1.45\" stroke-linecap=\"round\"/>\n  <path d=\"M89 17.2 C91 27, 92 35, 91 42.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.4)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <path d=\"M39 40\n           C36 31.5, 40 20, 47 16.8\n           C51 23.2, 55 14.8, 61 16.2\n           C65 23.5, 69 13.4, 75 15.8\n           C80 23, 85 14.4, 91 16.8\n           C97 23.5, 106 20.5, 103 40\n           C94 45.2, 80 47.4, 70 47.4\n           C60 47.4, 46 45.2, 39 40 Z\"\n        fill=\"none\" stroke=\"url(#vlvDRim)\" stroke-width=\"0.75\"/>\n\n</svg>"
  },
  "CRYSTAL_SHOWCASE_SVGS": {
    "amethyst": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"158\" height=\"170\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"sc-amethyst-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#a78bfa\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#7c3aed\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#7c3aed\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"sc-amethyst-gc\"><path d=\"M33 44 L50 8 L67 44 L67 106 L33 106Z\"/></clipPath><linearGradient id=\"sc-amethyst-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#sc-amethyst-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#7c3aed\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(-18 27 104)\"><polygon points=\"17,70 23.2,70 23.2,104 17,99\" fill=\"#6d28d9\" class=\"vc-edge\"/><polygon points=\"23.2,70 31.2,70 31.2,107 23.2,104\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"31.2,70 37,70 37,101 31.2,107\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"17,70 23.2,70 26,52\" fill=\"#c4b5fd\" class=\"vc-edge\"/><polygon points=\"23.2,70 31.2,70 26,52\" fill=\"#ede9fe\" class=\"vc-edge\"/><polygon points=\"31.2,70 37,70 26,52\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"26.2,72 31.2,72 31.2,98 26.2,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(16 75 104)\"><polygon points=\"64,66 70.82,66 70.82,104 64,99\" fill=\"#6d28d9\" class=\"vc-edge\"/><polygon points=\"70.82,66 79.62,66 79.62,107 70.82,104\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"79.62,66 86,66 86,101 79.62,107\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"64,66 70.82,66 76,46\" fill=\"#c4b5fd\" class=\"vc-edge\"/><polygon points=\"70.82,66 79.62,66 76,46\" fill=\"#ede9fe\" class=\"vc-edge\"/><polygon points=\"79.62,66 86,66 76,46\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"73.82,68 78.82,68 78.82,98 73.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g><polygon points=\"33,44 43.54,44 43.54,106 33,101\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"43.54,44 57.14,44 57.14,109 43.54,106\" fill=\"#7c3aed\" class=\"vc-edge\"/><polygon points=\"57.14,44 67,44 67,103 57.14,109\" fill=\"#4c1d95\" class=\"vc-edge\"/><polygon points=\"33,44 43.54,44 51,8\" fill=\"#a78bfa\" class=\"vc-edge\"/><polygon points=\"43.54,44 57.14,44 51,8\" fill=\"#ddd6fe\" class=\"vc-edge\"/><polygon points=\"57.14,44 67,44 51,8\" fill=\"#7c3aed\" class=\"vc-edge\"/><polygon points=\"46.54,46 51.54,46 51.54,100 46.54,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#sc-amethyst-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#sc-amethyst-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M22 23L23.1 26.9L27 28L23.1 29.1L22 33L20.9 29.1L17 28L20.9 26.9Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0s\"/><path d=\"M82 32L82.88 35.12L86 36L82.88 36.88L82 40L81.12 36.88L78 36L81.12 35.12Z\" fill=\"#a78bfa\" class=\"vc-spark\" style=\"animation-delay:0.9s\"/><path d=\"M50 -2L51.32 2.68L56 4L51.32 5.32L50 10L48.68 5.32L44 4L48.68 2.68Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.7s\"/><path d=\"M90 80.5L90.77 83.23L93.5 84L90.77 84.77L90 87.5L89.23 84.77L86.5 84L89.23 83.23Z\" fill=\"#a78bfa\" class=\"vc-spark\" style=\"animation-delay:2.4s\"/></g></svg>",
    "rose_quartz": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"158\" height=\"170\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"sc-rose_quartz-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#f9a8d4\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#ec4899\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#ec4899\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"sc-rose_quartz-gc\"><path d=\"M28 56 L40 28 L60 20 L74 50 L74 106 L28 106Z\"/></clipPath><linearGradient id=\"sc-rose_quartz-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#sc-rose_quartz-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#ec4899\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(-24 26 104)\"><polygon points=\"15,74 21.82,74 21.82,104 15,99\" fill=\"#d1739a\" class=\"vc-edge\"/><polygon points=\"21.82,74 30.62,74 30.62,107 21.82,104\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"30.62,74 37,74 37,101 30.62,107\" fill=\"#b4527c\" class=\"vc-edge\"/><polygon points=\"15,74 21.82,74 27,56\" fill=\"#fde4f0\" class=\"vc-edge\"/><polygon points=\"21.82,74 30.62,74 27,56\" fill=\"#ffffff\" class=\"vc-edge\"/><polygon points=\"30.62,74 37,74 27,56\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"24.82,76 29.82,76 29.82,98 24.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(22 76 104)\"><polygon points=\"65,70 71.82,70 71.82,104 65,99\" fill=\"#d1739a\" class=\"vc-edge\"/><polygon points=\"71.82,70 80.62,70 80.62,107 71.82,104\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"80.62,70 87,70 87,101 80.62,107\" fill=\"#b4527c\" class=\"vc-edge\"/><polygon points=\"65,70 71.82,70 75,52\" fill=\"#fde4f0\" class=\"vc-edge\"/><polygon points=\"71.82,70 80.62,70 75,52\" fill=\"#ffffff\" class=\"vc-edge\"/><polygon points=\"80.62,70 87,70 75,52\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"74.82,72 79.82,72 79.82,98 74.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(-6 40 106)\"><polygon points=\"27,56 35.06,56 35.06,106 27,101\" fill=\"#be5a82\" class=\"vc-edge\"/><polygon points=\"35.06,56 45.46,56 45.46,109 35.06,106\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"45.46,56 53,56 53,103 45.46,109\" fill=\"#9d3f68\" class=\"vc-edge\"/><polygon points=\"27,56 35.06,56 41,28\" fill=\"#fbcfe8\" class=\"vc-edge\"/><polygon points=\"35.06,56 45.46,56 41,28\" fill=\"#fff1f7\" class=\"vc-edge\"/><polygon points=\"45.46,56 53,56 41,28\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"38.06,58 43.06,58 43.06,100 38.06,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(7 60 106)\"><polygon points=\"46,50 54.68,50 54.68,106 46,101\" fill=\"#be5a82\" class=\"vc-edge\"/><polygon points=\"54.68,50 65.88,50 65.88,109 54.68,106\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"65.88,50 74,50 74,103 65.88,109\" fill=\"#9d3f68\" class=\"vc-edge\"/><polygon points=\"46,50 54.68,50 59,20\" fill=\"#fbcfe8\" class=\"vc-edge\"/><polygon points=\"54.68,50 65.88,50 59,20\" fill=\"#fff1f7\" class=\"vc-edge\"/><polygon points=\"65.88,50 74,50 59,20\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"57.68,52 62.68,52 62.68,100 57.68,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#sc-rose_quartz-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#sc-rose_quartz-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M18 35.5L18.99 39.01L22.5 40L18.99 40.99L18 44.5L17.01 40.99L13.5 40L17.01 39.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.3s\"/><path d=\"M86 25L87.1 28.9L91 30L87.1 31.1L86 35L84.9 31.1L81 30L84.9 28.9Z\" fill=\"#f9a8d4\" class=\"vc-spark\" style=\"animation-delay:1.2s\"/><path d=\"M52 4L52.88 7.12L56 8L52.88 8.88L52 12L51.12 8.88L48 8L51.12 7.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.0s\"/><path d=\"M92 74.5L92.77 77.23L95.5 78L92.77 78.77L92 81.5L91.23 78.77L88.5 78L91.23 77.23Z\" fill=\"#f9a8d4\" class=\"vc-spark\" style=\"animation-delay:0.7s\"/></g></svg>",
    "obsidian": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"158\" height=\"170\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"sc-obsidian-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#818cf8\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#4338ca\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#4338ca\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"sc-obsidian-gc\"><path d=\"M50 6 L62 30 L80 54 L86 82 L70 100 L60 110 L36 106 L16 84 L20 60 L30 38Z\"/></clipPath><linearGradient id=\"sc-obsidian-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#sc-obsidian-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#4338ca\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><polygon points=\"50,6 62,30 46,46\" fill=\"#3b3f5c\" class=\"vc-edge\"/><polygon points=\"50,6 46,46 30,38\" fill=\"#14152a\" class=\"vc-edge\"/><polygon points=\"62,30 80,54 60,62 46,46\" fill=\"#1d1f3a\" class=\"vc-edge\"/><polygon points=\"30,38 46,46 40,66 20,60\" fill=\"#0b0b18\" class=\"vc-edge\"/><polygon points=\"46,46 60,62 54,90 40,66\" fill=\"#4a4f7a\" class=\"vc-edge\"/><polygon points=\"80,54 86,82 70,100 60,62\" fill=\"#0f1020\" class=\"vc-edge\"/><polygon points=\"60,62 70,100 54,90\" fill=\"#2a2d52\" class=\"vc-edge\"/><polygon points=\"20,60 40,66 54,90 36,106 16,84\" fill=\"#161730\" class=\"vc-edge\"/><polygon points=\"54,90 70,100 60,110 36,106\" fill=\"#0a0a14\" class=\"vc-edge\"/><polygon points=\"50,6 56,18 49,28 45,22\" fill=\"#c7d2fe\" fill-opacity=\".55\"/><polyline points=\"46,46 60,62 54,90\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"1.4\" stroke-opacity=\".8\" stroke-linecap=\"round\"/><polyline points=\"62,30 80,54 86,82\" fill=\"none\" stroke=\"#818cf8\" stroke-width=\"1.1\" stroke-opacity=\".7\" stroke-linecap=\"round\"/><g clip-path=\"url(#sc-obsidian-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#sc-obsidian-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M14 26L14.88 29.12L18 30L14.88 30.88L14 34L13.12 30.88L10 30L13.12 29.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.5s\"/><path d=\"M90 39L91.1 42.9L95 44L91.1 45.1L90 49L88.9 45.1L85 44L88.9 42.9Z\" fill=\"#818cf8\" class=\"vc-spark\" style=\"animation-delay:1.4s\"/><path d=\"M50 -2.5L50.99 1.01L54.5 2L50.99 2.99L50 6.5L49.01 2.99L45.5 2L49.01 1.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.2s\"/><path d=\"M8 85L8.66 87.34L11 88L8.66 88.66L8 91L7.34 88.66L5 88L7.34 87.34Z\" fill=\"#818cf8\" class=\"vc-spark\" style=\"animation-delay:0.1s\"/></g></svg>",
    "citrine": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"158\" height=\"170\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"sc-citrine-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fcd34d\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#f59e0b\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#f59e0b\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"sc-citrine-gc\"><path d=\"M31 46 L52 6 L69 46 L69 108 L31 108Z\"/></clipPath><linearGradient id=\"sc-citrine-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#sc-citrine-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#f59e0b\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(20 74 106)\"><polygon points=\"65,74 70.58,74 70.58,106 65,101\" fill=\"#c2680c\" class=\"vc-edge\"/><polygon points=\"70.58,74 77.78,74 77.78,109 70.58,106\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"77.78,74 83,74 83,103 77.78,109\" fill=\"#a65410\" class=\"vc-edge\"/><polygon points=\"65,74 70.58,74 73,54\" fill=\"#fde68a\" class=\"vc-edge\"/><polygon points=\"70.58,74 77.78,74 73,54\" fill=\"#fffbeb\" class=\"vc-edge\"/><polygon points=\"77.78,74 83,74 73,54\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"73.58,76 78.58,76 78.58,100 73.58,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g><polygon points=\"31,46 42.78,46 42.78,108 31,103\" fill=\"#b45309\" class=\"vc-edge\"/><polygon points=\"42.78,46 57.98,46 57.98,111 42.78,108\" fill=\"#f59e0b\" class=\"vc-edge\"/><polygon points=\"57.98,46 69,46 69,105 57.98,111\" fill=\"#92400e\" class=\"vc-edge\"/><polygon points=\"31,46 42.78,46 52,6\" fill=\"#fcd34d\" class=\"vc-edge\"/><polygon points=\"42.78,46 57.98,46 52,6\" fill=\"#fef3c7\" class=\"vc-edge\"/><polygon points=\"57.98,46 69,46 52,6\" fill=\"#f59e0b\" class=\"vc-edge\"/><polygon points=\"45.78,48 50.78,48 50.78,102 45.78,105\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(-17 26 106)\"><polygon points=\"18,78 22.96,78 22.96,106 18,101\" fill=\"#c2680c\" class=\"vc-edge\"/><polygon points=\"22.96,78 29.36,78 29.36,109 22.96,106\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"29.36,78 34,78 34,103 29.36,109\" fill=\"#a65410\" class=\"vc-edge\"/><polygon points=\"18,78 22.96,78 27,62\" fill=\"#fde68a\" class=\"vc-edge\"/><polygon points=\"22.96,78 29.36,78 27,62\" fill=\"#fffbeb\" class=\"vc-edge\"/><polygon points=\"29.36,78 34,78 27,62\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"25.96,80 30.96,80 30.96,100 25.96,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#sc-citrine-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#sc-citrine-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M16 21L17.1 24.9L21 26L17.1 27.1L16 31L14.9 27.1L11 26L14.9 24.9Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.2s\"/><path d=\"M86 21.5L86.99 25.01L90.5 26L86.99 26.99L86 30.5L85.01 26.99L81.5 26L85.01 25.01Z\" fill=\"#fcd34d\" class=\"vc-spark\" style=\"animation-delay:1.1s\"/><path d=\"M52 -4L53.32 0.68L58 2L53.32 3.32L52 8L50.68 3.32L46 2L50.68 0.68Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.9s\"/><path d=\"M92 74.5L92.77 77.23L95.5 78L92.77 78.77L92 81.5L91.23 78.77L88.5 78L91.23 77.23Z\" fill=\"#fcd34d\" class=\"vc-spark\" style=\"animation-delay:2.6s\"/></g></svg>",
    "labradorite": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"158\" height=\"170\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"sc-labradorite-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#22d3ee\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#8b5cf6\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#8b5cf6\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"sc-labradorite-gc\"><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\"/></clipPath><linearGradient id=\"sc-labradorite-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#sc-labradorite-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#8b5cf6\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><clipPath id=\"sc-labradorite-lab\"><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\"/></clipPath><linearGradient id=\"sc-labradorite-labg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#64748b\"/><stop offset=\".45\" stop-color=\"#334155\"/><stop offset=\"1\" stop-color=\"#0f172a\"/></linearGradient><linearGradient id=\"sc-labradorite-flash\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#22d3ee\" stop-opacity=\"0\"/><stop offset=\".28\" stop-color=\"#2dd4bf\" stop-opacity=\".85\"/><stop offset=\".5\" stop-color=\"#38bdf8\" stop-opacity=\".95\"/><stop offset=\".72\" stop-color=\"#a78bfa\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#c084fc\" stop-opacity=\"0\"/></linearGradient></defs><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\" fill=\"url(#sc-labradorite-labg)\" class=\"vc-edge\"/><g clip-path=\"url(#sc-labradorite-lab)\"><polygon points=\"16,62 34,30 50,56 30,84\" fill=\"#475569\" fill-opacity=\".55\"/><polygon points=\"34,30 60,14 64,46 50,56\" fill=\"#94a3b8\" fill-opacity=\".28\"/><polygon points=\"64,46 90,58 76,92 50,104 50,56\" fill=\"#0b1220\" fill-opacity=\".5\"/><polygon points=\"20,80 40,40 74,32 90,50 66,72 40,98\" fill=\"url(#sc-labradorite-flash)\" class=\"vc-flash\"/><polygon points=\"36,86 58,62 74,66 60,84 44,98\" fill=\"url(#sc-labradorite-flash)\" fill-opacity=\".55\" class=\"vc-flash\" style=\"animation-delay:-2s\"/></g><path d=\"M26 40 C34 26 46 20 58 20\" fill=\"none\" stroke=\"#e2e8f0\" stroke-opacity=\".6\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><g clip-path=\"url(#sc-labradorite-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#sc-labradorite-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M10 25.5L10.99 29.01L14.5 30L10.99 30.99L10 34.5L9.01 30.99L5.5 30L9.01 29.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.4s\"/><path d=\"M92 19L93.1 22.9L97 24L93.1 25.1L92 29L90.9 25.1L87 24L90.9 22.9Z\" fill=\"#22d3ee\" class=\"vc-spark\" style=\"animation-delay:1.3s\"/><path d=\"M54 2L54.88 5.12L58 6L54.88 6.88L54 10L53.12 6.88L50 6L53.12 5.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.1s\"/><path d=\"M94 82.5L94.77 85.23L97.5 86L94.77 86.77L94 89.5L93.23 86.77L90.5 86L93.23 85.23Z\" fill=\"#22d3ee\" class=\"vc-spark\" style=\"animation-delay:0.8s\"/></g></svg>",
    "moonstone": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"158\" height=\"170\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"sc-moonstone-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#bae6fd\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#60a5fa\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#60a5fa\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"sc-moonstone-gc\"><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\"/></clipPath><linearGradient id=\"sc-moonstone-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#sc-moonstone-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#60a5fa\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><radialGradient id=\"sc-moonstone-ms\" cx=\".38\" cy=\".3\" r=\".85\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".38\" stop-color=\"#e6f0ff\"/><stop offset=\".72\" stop-color=\"#b9d0f5\"/><stop offset=\"1\" stop-color=\"#7c9bd6\"/></radialGradient><radialGradient id=\"sc-moonstone-mh\" cx=\".5\" cy=\".55\" r=\".55\"><stop offset=\".55\" stop-color=\"#60a5fa\" stop-opacity=\"0\"/><stop offset=\".85\" stop-color=\"#7dd3fc\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#38bdf8\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"sc-moonstone-mc\"><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\"/></clipPath></defs><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\" fill=\"url(#sc-moonstone-ms)\" class=\"vc-edge\"/><g clip-path=\"url(#sc-moonstone-mc)\"><ellipse cx=\"56\" cy=\"70\" rx=\"38\" ry=\"32\" fill=\"url(#sc-moonstone-mh)\" class=\"vc-flash\"/><path d=\"M24 80 C40 96 66 98 84 78 C80 100 60 108 44 104 C30 100 22 92 24 80Z\" fill=\"#a5b4fc\" fill-opacity=\".35\"/><ellipse cx=\"38\" cy=\"38\" rx=\"14\" ry=\"8\" transform=\"rotate(-28 38 38)\" fill=\"#ffffff\" fill-opacity=\".85\"/></g><circle cx=\"70\" cy=\"30\" r=\"2.6\" fill=\"#ffffff\" fill-opacity=\".9\"/><g clip-path=\"url(#sc-moonstone-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#sc-moonstone-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M10 29.5L10.99 33.01L14.5 34L10.99 34.99L10 38.5L9.01 34.99L5.5 34L9.01 33.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.6s\"/><path d=\"M92 17L93.1 20.9L97 22L93.1 23.1L92 27L90.9 23.1L87 22L90.9 20.9Z\" fill=\"#bae6fd\" class=\"vc-spark\" style=\"animation-delay:1.5s\"/><path d=\"M56 4L56.88 7.12L60 8L56.88 8.88L56 12L55.12 8.88L52 8L55.12 7.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.3s\"/><path d=\"M94 80.5L94.77 83.23L97.5 84L94.77 84.77L94 87.5L93.23 84.77L90.5 84L93.23 83.23Z\" fill=\"#bae6fd\" class=\"vc-spark\" style=\"animation-delay:0.2s\"/></g></svg>",
    "jade": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"158\" height=\"170\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"sc-jade-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#6ee7b7\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#10b981\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#10b981\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"sc-jade-gc\"><path d=\"M30 12 L74 12 L92 32 L92 88 L74 108 L30 108 L12 88 L12 32Z\"/></clipPath><linearGradient id=\"sc-jade-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#sc-jade-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#10b981\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><radialGradient id=\"sc-jade-jg\" cx=\".42\" cy=\".38\" r=\".8\"><stop offset=\"0\" stop-color=\"#d1fae5\"/><stop offset=\".45\" stop-color=\"#6ee7b7\"/><stop offset=\"1\" stop-color=\"#059669\"/></radialGradient></defs><polygon points=\"30,12 74,12 68,34 36,34\" fill=\"#34d399\" class=\"vc-edge\"/><polygon points=\"74,12 92,32 76,44 68,34\" fill=\"#6ee7b7\" class=\"vc-edge\"/><polygon points=\"92,32 92,88 76,76 76,44\" fill=\"#10b981\" class=\"vc-edge\"/><polygon points=\"92,88 74,108 68,86 76,76\" fill=\"#047857\" class=\"vc-edge\"/><polygon points=\"74,108 30,108 36,86 68,86\" fill=\"#065f46\" class=\"vc-edge\"/><polygon points=\"30,108 12,88 28,76 36,86\" fill=\"#059669\" class=\"vc-edge\"/><polygon points=\"12,88 12,32 28,44 28,76\" fill=\"#10b981\" class=\"vc-edge\"/><polygon points=\"12,32 30,12 36,34 28,44\" fill=\"#6ee7b7\" class=\"vc-edge\"/><polygon points=\"36,34 68,34 76,44 76,76 68,86 36,86 28,76 28,44\" fill=\"url(#sc-jade-jg)\" class=\"vc-edge\"/><polygon points=\"38,38 52,38 40,60\" fill=\"#ffffff\" fill-opacity=\".38\"/><polygon points=\"62,82 72,76 72,66\" fill=\"#d1fae5\" fill-opacity=\".35\"/><g clip-path=\"url(#sc-jade-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#sc-jade-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M6 13.5L6.99 17.01L10.5 18L6.99 18.99L6 22.5L5.01 18.99L1.5 18L5.01 17.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.1s\"/><path d=\"M96 15L97.1 18.9L101 20L97.1 21.1L96 25L94.9 21.1L91 20L94.9 18.9Z\" fill=\"#6ee7b7\" class=\"vc-spark\" style=\"animation-delay:1.0s\"/><path d=\"M52 -1L52.88 2.12L56 3L52.88 3.88L52 7L51.12 3.88L48 3L51.12 2.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.8s\"/><path d=\"M98 88.5L98.77 91.23L101.5 92L98.77 92.77L98 95.5L97.23 92.77L94.5 92L97.23 91.23Z\" fill=\"#6ee7b7\" class=\"vc-spark\" style=\"animation-delay:2.5s\"/></g></svg>"
  },
  "CRYSTAL_GRID_SVGS": {
    "amethyst": {
      "on": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-amethyst-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#a78bfa\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#7c3aed\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#7c3aed\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-amethyst-gc\"><path d=\"M33 44 L50 8 L67 44 L67 106 L33 106Z\"/></clipPath><linearGradient id=\"gr-amethyst-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-amethyst-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#7c3aed\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(-18 27 104)\"><polygon points=\"17,70 23.2,70 23.2,104 17,99\" fill=\"#6d28d9\" class=\"vc-edge\"/><polygon points=\"23.2,70 31.2,70 31.2,107 23.2,104\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"31.2,70 37,70 37,101 31.2,107\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"17,70 23.2,70 26,52\" fill=\"#c4b5fd\" class=\"vc-edge\"/><polygon points=\"23.2,70 31.2,70 26,52\" fill=\"#ede9fe\" class=\"vc-edge\"/><polygon points=\"31.2,70 37,70 26,52\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"26.2,72 31.2,72 31.2,98 26.2,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(16 75 104)\"><polygon points=\"64,66 70.82,66 70.82,104 64,99\" fill=\"#6d28d9\" class=\"vc-edge\"/><polygon points=\"70.82,66 79.62,66 79.62,107 70.82,104\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"79.62,66 86,66 86,101 79.62,107\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"64,66 70.82,66 76,46\" fill=\"#c4b5fd\" class=\"vc-edge\"/><polygon points=\"70.82,66 79.62,66 76,46\" fill=\"#ede9fe\" class=\"vc-edge\"/><polygon points=\"79.62,66 86,66 76,46\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"73.82,68 78.82,68 78.82,98 73.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g><polygon points=\"33,44 43.54,44 43.54,106 33,101\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"43.54,44 57.14,44 57.14,109 43.54,106\" fill=\"#7c3aed\" class=\"vc-edge\"/><polygon points=\"57.14,44 67,44 67,103 57.14,109\" fill=\"#4c1d95\" class=\"vc-edge\"/><polygon points=\"33,44 43.54,44 51,8\" fill=\"#a78bfa\" class=\"vc-edge\"/><polygon points=\"43.54,44 57.14,44 51,8\" fill=\"#ddd6fe\" class=\"vc-edge\"/><polygon points=\"57.14,44 67,44 51,8\" fill=\"#7c3aed\" class=\"vc-edge\"/><polygon points=\"46.54,46 51.54,46 51.54,100 46.54,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#gr-amethyst-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-amethyst-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M22 23L23.1 26.9L27 28L23.1 29.1L22 33L20.9 29.1L17 28L20.9 26.9Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0s\"/><path d=\"M82 32L82.88 35.12L86 36L82.88 36.88L82 40L81.12 36.88L78 36L81.12 35.12Z\" fill=\"#a78bfa\" class=\"vc-spark\" style=\"animation-delay:0.9s\"/><path d=\"M50 -2L51.32 2.68L56 4L51.32 5.32L50 10L48.68 5.32L44 4L48.68 2.68Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.7s\"/><path d=\"M90 80.5L90.77 83.23L93.5 84L90.77 84.77L90 87.5L89.23 84.77L86.5 84L89.23 83.23Z\" fill=\"#a78bfa\" class=\"vc-spark\" style=\"animation-delay:2.4s\"/></g></svg>",
      "off": "<svg class=\"vc\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-amethyst-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#a78bfa\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#7c3aed\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#7c3aed\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-amethyst-gc\"><path d=\"M33 44 L50 8 L67 44 L67 106 L33 106Z\"/></clipPath><linearGradient id=\"gr-amethyst-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-amethyst-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#7c3aed\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(-18 27 104)\"><polygon points=\"17,70 23.2,70 23.2,104 17,99\" fill=\"#6d28d9\" class=\"vc-edge\"/><polygon points=\"23.2,70 31.2,70 31.2,107 23.2,104\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"31.2,70 37,70 37,101 31.2,107\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"17,70 23.2,70 26,52\" fill=\"#c4b5fd\" class=\"vc-edge\"/><polygon points=\"23.2,70 31.2,70 26,52\" fill=\"#ede9fe\" class=\"vc-edge\"/><polygon points=\"31.2,70 37,70 26,52\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"26.2,72 31.2,72 31.2,98 26.2,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(16 75 104)\"><polygon points=\"64,66 70.82,66 70.82,104 64,99\" fill=\"#6d28d9\" class=\"vc-edge\"/><polygon points=\"70.82,66 79.62,66 79.62,107 70.82,104\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"79.62,66 86,66 86,101 79.62,107\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"64,66 70.82,66 76,46\" fill=\"#c4b5fd\" class=\"vc-edge\"/><polygon points=\"70.82,66 79.62,66 76,46\" fill=\"#ede9fe\" class=\"vc-edge\"/><polygon points=\"79.62,66 86,66 76,46\" fill=\"#8b5cf6\" class=\"vc-edge\"/><polygon points=\"73.82,68 78.82,68 78.82,98 73.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g><polygon points=\"33,44 43.54,44 43.54,106 33,101\" fill=\"#5b21b6\" class=\"vc-edge\"/><polygon points=\"43.54,44 57.14,44 57.14,109 43.54,106\" fill=\"#7c3aed\" class=\"vc-edge\"/><polygon points=\"57.14,44 67,44 67,103 57.14,109\" fill=\"#4c1d95\" class=\"vc-edge\"/><polygon points=\"33,44 43.54,44 51,8\" fill=\"#a78bfa\" class=\"vc-edge\"/><polygon points=\"43.54,44 57.14,44 51,8\" fill=\"#ddd6fe\" class=\"vc-edge\"/><polygon points=\"57.14,44 67,44 51,8\" fill=\"#7c3aed\" class=\"vc-edge\"/><polygon points=\"46.54,46 51.54,46 51.54,100 46.54,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#gr-amethyst-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-amethyst-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M22 23L23.1 26.9L27 28L23.1 29.1L22 33L20.9 29.1L17 28L20.9 26.9Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0s\"/><path d=\"M82 32L82.88 35.12L86 36L82.88 36.88L82 40L81.12 36.88L78 36L81.12 35.12Z\" fill=\"#a78bfa\" class=\"vc-spark\" style=\"animation-delay:0.9s\"/><path d=\"M50 -2L51.32 2.68L56 4L51.32 5.32L50 10L48.68 5.32L44 4L48.68 2.68Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.7s\"/><path d=\"M90 80.5L90.77 83.23L93.5 84L90.77 84.77L90 87.5L89.23 84.77L86.5 84L89.23 83.23Z\" fill=\"#a78bfa\" class=\"vc-spark\" style=\"animation-delay:2.4s\"/></g></svg>"
    },
    "rose_quartz": {
      "on": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-rose_quartz-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#f9a8d4\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#ec4899\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#ec4899\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-rose_quartz-gc\"><path d=\"M28 56 L40 28 L60 20 L74 50 L74 106 L28 106Z\"/></clipPath><linearGradient id=\"gr-rose_quartz-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-rose_quartz-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#ec4899\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(-24 26 104)\"><polygon points=\"15,74 21.82,74 21.82,104 15,99\" fill=\"#d1739a\" class=\"vc-edge\"/><polygon points=\"21.82,74 30.62,74 30.62,107 21.82,104\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"30.62,74 37,74 37,101 30.62,107\" fill=\"#b4527c\" class=\"vc-edge\"/><polygon points=\"15,74 21.82,74 27,56\" fill=\"#fde4f0\" class=\"vc-edge\"/><polygon points=\"21.82,74 30.62,74 27,56\" fill=\"#ffffff\" class=\"vc-edge\"/><polygon points=\"30.62,74 37,74 27,56\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"24.82,76 29.82,76 29.82,98 24.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(22 76 104)\"><polygon points=\"65,70 71.82,70 71.82,104 65,99\" fill=\"#d1739a\" class=\"vc-edge\"/><polygon points=\"71.82,70 80.62,70 80.62,107 71.82,104\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"80.62,70 87,70 87,101 80.62,107\" fill=\"#b4527c\" class=\"vc-edge\"/><polygon points=\"65,70 71.82,70 75,52\" fill=\"#fde4f0\" class=\"vc-edge\"/><polygon points=\"71.82,70 80.62,70 75,52\" fill=\"#ffffff\" class=\"vc-edge\"/><polygon points=\"80.62,70 87,70 75,52\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"74.82,72 79.82,72 79.82,98 74.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(-6 40 106)\"><polygon points=\"27,56 35.06,56 35.06,106 27,101\" fill=\"#be5a82\" class=\"vc-edge\"/><polygon points=\"35.06,56 45.46,56 45.46,109 35.06,106\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"45.46,56 53,56 53,103 45.46,109\" fill=\"#9d3f68\" class=\"vc-edge\"/><polygon points=\"27,56 35.06,56 41,28\" fill=\"#fbcfe8\" class=\"vc-edge\"/><polygon points=\"35.06,56 45.46,56 41,28\" fill=\"#fff1f7\" class=\"vc-edge\"/><polygon points=\"45.46,56 53,56 41,28\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"38.06,58 43.06,58 43.06,100 38.06,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(7 60 106)\"><polygon points=\"46,50 54.68,50 54.68,106 46,101\" fill=\"#be5a82\" class=\"vc-edge\"/><polygon points=\"54.68,50 65.88,50 65.88,109 54.68,106\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"65.88,50 74,50 74,103 65.88,109\" fill=\"#9d3f68\" class=\"vc-edge\"/><polygon points=\"46,50 54.68,50 59,20\" fill=\"#fbcfe8\" class=\"vc-edge\"/><polygon points=\"54.68,50 65.88,50 59,20\" fill=\"#fff1f7\" class=\"vc-edge\"/><polygon points=\"65.88,50 74,50 59,20\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"57.68,52 62.68,52 62.68,100 57.68,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#gr-rose_quartz-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-rose_quartz-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M18 35.5L18.99 39.01L22.5 40L18.99 40.99L18 44.5L17.01 40.99L13.5 40L17.01 39.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.3s\"/><path d=\"M86 25L87.1 28.9L91 30L87.1 31.1L86 35L84.9 31.1L81 30L84.9 28.9Z\" fill=\"#f9a8d4\" class=\"vc-spark\" style=\"animation-delay:1.2s\"/><path d=\"M52 4L52.88 7.12L56 8L52.88 8.88L52 12L51.12 8.88L48 8L51.12 7.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.0s\"/><path d=\"M92 74.5L92.77 77.23L95.5 78L92.77 78.77L92 81.5L91.23 78.77L88.5 78L91.23 77.23Z\" fill=\"#f9a8d4\" class=\"vc-spark\" style=\"animation-delay:0.7s\"/></g></svg>",
      "off": "<svg class=\"vc\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-rose_quartz-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#f9a8d4\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#ec4899\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#ec4899\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-rose_quartz-gc\"><path d=\"M28 56 L40 28 L60 20 L74 50 L74 106 L28 106Z\"/></clipPath><linearGradient id=\"gr-rose_quartz-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-rose_quartz-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#ec4899\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(-24 26 104)\"><polygon points=\"15,74 21.82,74 21.82,104 15,99\" fill=\"#d1739a\" class=\"vc-edge\"/><polygon points=\"21.82,74 30.62,74 30.62,107 21.82,104\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"30.62,74 37,74 37,101 30.62,107\" fill=\"#b4527c\" class=\"vc-edge\"/><polygon points=\"15,74 21.82,74 27,56\" fill=\"#fde4f0\" class=\"vc-edge\"/><polygon points=\"21.82,74 30.62,74 27,56\" fill=\"#ffffff\" class=\"vc-edge\"/><polygon points=\"30.62,74 37,74 27,56\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"24.82,76 29.82,76 29.82,98 24.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(22 76 104)\"><polygon points=\"65,70 71.82,70 71.82,104 65,99\" fill=\"#d1739a\" class=\"vc-edge\"/><polygon points=\"71.82,70 80.62,70 80.62,107 71.82,104\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"80.62,70 87,70 87,101 80.62,107\" fill=\"#b4527c\" class=\"vc-edge\"/><polygon points=\"65,70 71.82,70 75,52\" fill=\"#fde4f0\" class=\"vc-edge\"/><polygon points=\"71.82,70 80.62,70 75,52\" fill=\"#ffffff\" class=\"vc-edge\"/><polygon points=\"80.62,70 87,70 75,52\" fill=\"#f9a8d4\" class=\"vc-edge\"/><polygon points=\"74.82,72 79.82,72 79.82,98 74.82,101\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(-6 40 106)\"><polygon points=\"27,56 35.06,56 35.06,106 27,101\" fill=\"#be5a82\" class=\"vc-edge\"/><polygon points=\"35.06,56 45.46,56 45.46,109 35.06,106\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"45.46,56 53,56 53,103 45.46,109\" fill=\"#9d3f68\" class=\"vc-edge\"/><polygon points=\"27,56 35.06,56 41,28\" fill=\"#fbcfe8\" class=\"vc-edge\"/><polygon points=\"35.06,56 45.46,56 41,28\" fill=\"#fff1f7\" class=\"vc-edge\"/><polygon points=\"45.46,56 53,56 41,28\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"38.06,58 43.06,58 43.06,100 38.06,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(7 60 106)\"><polygon points=\"46,50 54.68,50 54.68,106 46,101\" fill=\"#be5a82\" class=\"vc-edge\"/><polygon points=\"54.68,50 65.88,50 65.88,109 54.68,106\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"65.88,50 74,50 74,103 65.88,109\" fill=\"#9d3f68\" class=\"vc-edge\"/><polygon points=\"46,50 54.68,50 59,20\" fill=\"#fbcfe8\" class=\"vc-edge\"/><polygon points=\"54.68,50 65.88,50 59,20\" fill=\"#fff1f7\" class=\"vc-edge\"/><polygon points=\"65.88,50 74,50 59,20\" fill=\"#f472b6\" class=\"vc-edge\"/><polygon points=\"57.68,52 62.68,52 62.68,100 57.68,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#gr-rose_quartz-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-rose_quartz-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M18 35.5L18.99 39.01L22.5 40L18.99 40.99L18 44.5L17.01 40.99L13.5 40L17.01 39.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.3s\"/><path d=\"M86 25L87.1 28.9L91 30L87.1 31.1L86 35L84.9 31.1L81 30L84.9 28.9Z\" fill=\"#f9a8d4\" class=\"vc-spark\" style=\"animation-delay:1.2s\"/><path d=\"M52 4L52.88 7.12L56 8L52.88 8.88L52 12L51.12 8.88L48 8L51.12 7.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.0s\"/><path d=\"M92 74.5L92.77 77.23L95.5 78L92.77 78.77L92 81.5L91.23 78.77L88.5 78L91.23 77.23Z\" fill=\"#f9a8d4\" class=\"vc-spark\" style=\"animation-delay:0.7s\"/></g></svg>"
    },
    "obsidian": {
      "on": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-obsidian-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#818cf8\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#4338ca\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#4338ca\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-obsidian-gc\"><path d=\"M50 6 L62 30 L80 54 L86 82 L70 100 L60 110 L36 106 L16 84 L20 60 L30 38Z\"/></clipPath><linearGradient id=\"gr-obsidian-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-obsidian-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#4338ca\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><polygon points=\"50,6 62,30 46,46\" fill=\"#3b3f5c\" class=\"vc-edge\"/><polygon points=\"50,6 46,46 30,38\" fill=\"#14152a\" class=\"vc-edge\"/><polygon points=\"62,30 80,54 60,62 46,46\" fill=\"#1d1f3a\" class=\"vc-edge\"/><polygon points=\"30,38 46,46 40,66 20,60\" fill=\"#0b0b18\" class=\"vc-edge\"/><polygon points=\"46,46 60,62 54,90 40,66\" fill=\"#4a4f7a\" class=\"vc-edge\"/><polygon points=\"80,54 86,82 70,100 60,62\" fill=\"#0f1020\" class=\"vc-edge\"/><polygon points=\"60,62 70,100 54,90\" fill=\"#2a2d52\" class=\"vc-edge\"/><polygon points=\"20,60 40,66 54,90 36,106 16,84\" fill=\"#161730\" class=\"vc-edge\"/><polygon points=\"54,90 70,100 60,110 36,106\" fill=\"#0a0a14\" class=\"vc-edge\"/><polygon points=\"50,6 56,18 49,28 45,22\" fill=\"#c7d2fe\" fill-opacity=\".55\"/><polyline points=\"46,46 60,62 54,90\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"1.4\" stroke-opacity=\".8\" stroke-linecap=\"round\"/><polyline points=\"62,30 80,54 86,82\" fill=\"none\" stroke=\"#818cf8\" stroke-width=\"1.1\" stroke-opacity=\".7\" stroke-linecap=\"round\"/><g clip-path=\"url(#gr-obsidian-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-obsidian-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M14 26L14.88 29.12L18 30L14.88 30.88L14 34L13.12 30.88L10 30L13.12 29.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.5s\"/><path d=\"M90 39L91.1 42.9L95 44L91.1 45.1L90 49L88.9 45.1L85 44L88.9 42.9Z\" fill=\"#818cf8\" class=\"vc-spark\" style=\"animation-delay:1.4s\"/><path d=\"M50 -2.5L50.99 1.01L54.5 2L50.99 2.99L50 6.5L49.01 2.99L45.5 2L49.01 1.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.2s\"/><path d=\"M8 85L8.66 87.34L11 88L8.66 88.66L8 91L7.34 88.66L5 88L7.34 87.34Z\" fill=\"#818cf8\" class=\"vc-spark\" style=\"animation-delay:0.1s\"/></g></svg>",
      "off": "<svg class=\"vc\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-obsidian-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#818cf8\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#4338ca\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#4338ca\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-obsidian-gc\"><path d=\"M50 6 L62 30 L80 54 L86 82 L70 100 L60 110 L36 106 L16 84 L20 60 L30 38Z\"/></clipPath><linearGradient id=\"gr-obsidian-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-obsidian-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#4338ca\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><polygon points=\"50,6 62,30 46,46\" fill=\"#3b3f5c\" class=\"vc-edge\"/><polygon points=\"50,6 46,46 30,38\" fill=\"#14152a\" class=\"vc-edge\"/><polygon points=\"62,30 80,54 60,62 46,46\" fill=\"#1d1f3a\" class=\"vc-edge\"/><polygon points=\"30,38 46,46 40,66 20,60\" fill=\"#0b0b18\" class=\"vc-edge\"/><polygon points=\"46,46 60,62 54,90 40,66\" fill=\"#4a4f7a\" class=\"vc-edge\"/><polygon points=\"80,54 86,82 70,100 60,62\" fill=\"#0f1020\" class=\"vc-edge\"/><polygon points=\"60,62 70,100 54,90\" fill=\"#2a2d52\" class=\"vc-edge\"/><polygon points=\"20,60 40,66 54,90 36,106 16,84\" fill=\"#161730\" class=\"vc-edge\"/><polygon points=\"54,90 70,100 60,110 36,106\" fill=\"#0a0a14\" class=\"vc-edge\"/><polygon points=\"50,6 56,18 49,28 45,22\" fill=\"#c7d2fe\" fill-opacity=\".55\"/><polyline points=\"46,46 60,62 54,90\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"1.4\" stroke-opacity=\".8\" stroke-linecap=\"round\"/><polyline points=\"62,30 80,54 86,82\" fill=\"none\" stroke=\"#818cf8\" stroke-width=\"1.1\" stroke-opacity=\".7\" stroke-linecap=\"round\"/><g clip-path=\"url(#gr-obsidian-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-obsidian-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M14 26L14.88 29.12L18 30L14.88 30.88L14 34L13.12 30.88L10 30L13.12 29.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.5s\"/><path d=\"M90 39L91.1 42.9L95 44L91.1 45.1L90 49L88.9 45.1L85 44L88.9 42.9Z\" fill=\"#818cf8\" class=\"vc-spark\" style=\"animation-delay:1.4s\"/><path d=\"M50 -2.5L50.99 1.01L54.5 2L50.99 2.99L50 6.5L49.01 2.99L45.5 2L49.01 1.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.2s\"/><path d=\"M8 85L8.66 87.34L11 88L8.66 88.66L8 91L7.34 88.66L5 88L7.34 87.34Z\" fill=\"#818cf8\" class=\"vc-spark\" style=\"animation-delay:0.1s\"/></g></svg>"
    },
    "citrine": {
      "on": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-citrine-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fcd34d\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#f59e0b\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#f59e0b\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-citrine-gc\"><path d=\"M31 46 L52 6 L69 46 L69 108 L31 108Z\"/></clipPath><linearGradient id=\"gr-citrine-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-citrine-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#f59e0b\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(20 74 106)\"><polygon points=\"65,74 70.58,74 70.58,106 65,101\" fill=\"#c2680c\" class=\"vc-edge\"/><polygon points=\"70.58,74 77.78,74 77.78,109 70.58,106\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"77.78,74 83,74 83,103 77.78,109\" fill=\"#a65410\" class=\"vc-edge\"/><polygon points=\"65,74 70.58,74 73,54\" fill=\"#fde68a\" class=\"vc-edge\"/><polygon points=\"70.58,74 77.78,74 73,54\" fill=\"#fffbeb\" class=\"vc-edge\"/><polygon points=\"77.78,74 83,74 73,54\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"73.58,76 78.58,76 78.58,100 73.58,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g><polygon points=\"31,46 42.78,46 42.78,108 31,103\" fill=\"#b45309\" class=\"vc-edge\"/><polygon points=\"42.78,46 57.98,46 57.98,111 42.78,108\" fill=\"#f59e0b\" class=\"vc-edge\"/><polygon points=\"57.98,46 69,46 69,105 57.98,111\" fill=\"#92400e\" class=\"vc-edge\"/><polygon points=\"31,46 42.78,46 52,6\" fill=\"#fcd34d\" class=\"vc-edge\"/><polygon points=\"42.78,46 57.98,46 52,6\" fill=\"#fef3c7\" class=\"vc-edge\"/><polygon points=\"57.98,46 69,46 52,6\" fill=\"#f59e0b\" class=\"vc-edge\"/><polygon points=\"45.78,48 50.78,48 50.78,102 45.78,105\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(-17 26 106)\"><polygon points=\"18,78 22.96,78 22.96,106 18,101\" fill=\"#c2680c\" class=\"vc-edge\"/><polygon points=\"22.96,78 29.36,78 29.36,109 22.96,106\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"29.36,78 34,78 34,103 29.36,109\" fill=\"#a65410\" class=\"vc-edge\"/><polygon points=\"18,78 22.96,78 27,62\" fill=\"#fde68a\" class=\"vc-edge\"/><polygon points=\"22.96,78 29.36,78 27,62\" fill=\"#fffbeb\" class=\"vc-edge\"/><polygon points=\"29.36,78 34,78 27,62\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"25.96,80 30.96,80 30.96,100 25.96,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#gr-citrine-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-citrine-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M16 21L17.1 24.9L21 26L17.1 27.1L16 31L14.9 27.1L11 26L14.9 24.9Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.2s\"/><path d=\"M86 21.5L86.99 25.01L90.5 26L86.99 26.99L86 30.5L85.01 26.99L81.5 26L85.01 25.01Z\" fill=\"#fcd34d\" class=\"vc-spark\" style=\"animation-delay:1.1s\"/><path d=\"M52 -4L53.32 0.68L58 2L53.32 3.32L52 8L50.68 3.32L46 2L50.68 0.68Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.9s\"/><path d=\"M92 74.5L92.77 77.23L95.5 78L92.77 78.77L92 81.5L91.23 78.77L88.5 78L91.23 77.23Z\" fill=\"#fcd34d\" class=\"vc-spark\" style=\"animation-delay:2.6s\"/></g></svg>",
      "off": "<svg class=\"vc\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-citrine-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fcd34d\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#f59e0b\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#f59e0b\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-citrine-gc\"><path d=\"M31 46 L52 6 L69 46 L69 108 L31 108Z\"/></clipPath><linearGradient id=\"gr-citrine-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-citrine-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#f59e0b\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><g transform=\"rotate(20 74 106)\"><polygon points=\"65,74 70.58,74 70.58,106 65,101\" fill=\"#c2680c\" class=\"vc-edge\"/><polygon points=\"70.58,74 77.78,74 77.78,109 70.58,106\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"77.78,74 83,74 83,103 77.78,109\" fill=\"#a65410\" class=\"vc-edge\"/><polygon points=\"65,74 70.58,74 73,54\" fill=\"#fde68a\" class=\"vc-edge\"/><polygon points=\"70.58,74 77.78,74 73,54\" fill=\"#fffbeb\" class=\"vc-edge\"/><polygon points=\"77.78,74 83,74 73,54\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"73.58,76 78.58,76 78.58,100 73.58,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g><polygon points=\"31,46 42.78,46 42.78,108 31,103\" fill=\"#b45309\" class=\"vc-edge\"/><polygon points=\"42.78,46 57.98,46 57.98,111 42.78,108\" fill=\"#f59e0b\" class=\"vc-edge\"/><polygon points=\"57.98,46 69,46 69,105 57.98,111\" fill=\"#92400e\" class=\"vc-edge\"/><polygon points=\"31,46 42.78,46 52,6\" fill=\"#fcd34d\" class=\"vc-edge\"/><polygon points=\"42.78,46 57.98,46 52,6\" fill=\"#fef3c7\" class=\"vc-edge\"/><polygon points=\"57.98,46 69,46 52,6\" fill=\"#f59e0b\" class=\"vc-edge\"/><polygon points=\"45.78,48 50.78,48 50.78,102 45.78,105\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g transform=\"rotate(-17 26 106)\"><polygon points=\"18,78 22.96,78 22.96,106 18,101\" fill=\"#c2680c\" class=\"vc-edge\"/><polygon points=\"22.96,78 29.36,78 29.36,109 22.96,106\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"29.36,78 34,78 34,103 29.36,109\" fill=\"#a65410\" class=\"vc-edge\"/><polygon points=\"18,78 22.96,78 27,62\" fill=\"#fde68a\" class=\"vc-edge\"/><polygon points=\"22.96,78 29.36,78 27,62\" fill=\"#fffbeb\" class=\"vc-edge\"/><polygon points=\"29.36,78 34,78 27,62\" fill=\"#fbbf24\" class=\"vc-edge\"/><polygon points=\"25.96,80 30.96,80 30.96,100 25.96,103\" fill=\"#ffffff\" fill-opacity=\".26\"/></g><g clip-path=\"url(#gr-citrine-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-citrine-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M16 21L17.1 24.9L21 26L17.1 27.1L16 31L14.9 27.1L11 26L14.9 24.9Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.2s\"/><path d=\"M86 21.5L86.99 25.01L90.5 26L86.99 26.99L86 30.5L85.01 26.99L81.5 26L85.01 25.01Z\" fill=\"#fcd34d\" class=\"vc-spark\" style=\"animation-delay:1.1s\"/><path d=\"M52 -4L53.32 0.68L58 2L53.32 3.32L52 8L50.68 3.32L46 2L50.68 0.68Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.9s\"/><path d=\"M92 74.5L92.77 77.23L95.5 78L92.77 78.77L92 81.5L91.23 78.77L88.5 78L91.23 77.23Z\" fill=\"#fcd34d\" class=\"vc-spark\" style=\"animation-delay:2.6s\"/></g></svg>"
    },
    "labradorite": {
      "on": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-labradorite-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#22d3ee\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#8b5cf6\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#8b5cf6\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-labradorite-gc\"><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\"/></clipPath><linearGradient id=\"gr-labradorite-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-labradorite-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#8b5cf6\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><clipPath id=\"gr-labradorite-lab\"><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\"/></clipPath><linearGradient id=\"gr-labradorite-labg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#64748b\"/><stop offset=\".45\" stop-color=\"#334155\"/><stop offset=\"1\" stop-color=\"#0f172a\"/></linearGradient><linearGradient id=\"gr-labradorite-flash\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#22d3ee\" stop-opacity=\"0\"/><stop offset=\".28\" stop-color=\"#2dd4bf\" stop-opacity=\".85\"/><stop offset=\".5\" stop-color=\"#38bdf8\" stop-opacity=\".95\"/><stop offset=\".72\" stop-color=\"#a78bfa\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#c084fc\" stop-opacity=\"0\"/></linearGradient></defs><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\" fill=\"url(#gr-labradorite-labg)\" class=\"vc-edge\"/><g clip-path=\"url(#gr-labradorite-lab)\"><polygon points=\"16,62 34,30 50,56 30,84\" fill=\"#475569\" fill-opacity=\".55\"/><polygon points=\"34,30 60,14 64,46 50,56\" fill=\"#94a3b8\" fill-opacity=\".28\"/><polygon points=\"64,46 90,58 76,92 50,104 50,56\" fill=\"#0b1220\" fill-opacity=\".5\"/><polygon points=\"20,80 40,40 74,32 90,50 66,72 40,98\" fill=\"url(#gr-labradorite-flash)\" class=\"vc-flash\"/><polygon points=\"36,86 58,62 74,66 60,84 44,98\" fill=\"url(#gr-labradorite-flash)\" fill-opacity=\".55\" class=\"vc-flash\" style=\"animation-delay:-2s\"/></g><path d=\"M26 40 C34 26 46 20 58 20\" fill=\"none\" stroke=\"#e2e8f0\" stroke-opacity=\".6\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><g clip-path=\"url(#gr-labradorite-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-labradorite-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M10 25.5L10.99 29.01L14.5 30L10.99 30.99L10 34.5L9.01 30.99L5.5 30L9.01 29.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.4s\"/><path d=\"M92 19L93.1 22.9L97 24L93.1 25.1L92 29L90.9 25.1L87 24L90.9 22.9Z\" fill=\"#22d3ee\" class=\"vc-spark\" style=\"animation-delay:1.3s\"/><path d=\"M54 2L54.88 5.12L58 6L54.88 6.88L54 10L53.12 6.88L50 6L53.12 5.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.1s\"/><path d=\"M94 82.5L94.77 85.23L97.5 86L94.77 86.77L94 89.5L93.23 86.77L90.5 86L93.23 85.23Z\" fill=\"#22d3ee\" class=\"vc-spark\" style=\"animation-delay:0.8s\"/></g></svg>",
      "off": "<svg class=\"vc\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-labradorite-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#22d3ee\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#8b5cf6\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#8b5cf6\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-labradorite-gc\"><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\"/></clipPath><linearGradient id=\"gr-labradorite-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-labradorite-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#8b5cf6\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><clipPath id=\"gr-labradorite-lab\"><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\"/></clipPath><linearGradient id=\"gr-labradorite-labg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#64748b\"/><stop offset=\".45\" stop-color=\"#334155\"/><stop offset=\"1\" stop-color=\"#0f172a\"/></linearGradient><linearGradient id=\"gr-labradorite-flash\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#22d3ee\" stop-opacity=\"0\"/><stop offset=\".28\" stop-color=\"#2dd4bf\" stop-opacity=\".85\"/><stop offset=\".5\" stop-color=\"#38bdf8\" stop-opacity=\".95\"/><stop offset=\".72\" stop-color=\"#a78bfa\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#c084fc\" stop-opacity=\"0\"/></linearGradient></defs><path d=\"M16 62 C14 38 34 16 56 14 C80 12 92 34 90 58 C88 84 72 104 50 104 C28 104 17 86 16 62Z\" fill=\"url(#gr-labradorite-labg)\" class=\"vc-edge\"/><g clip-path=\"url(#gr-labradorite-lab)\"><polygon points=\"16,62 34,30 50,56 30,84\" fill=\"#475569\" fill-opacity=\".55\"/><polygon points=\"34,30 60,14 64,46 50,56\" fill=\"#94a3b8\" fill-opacity=\".28\"/><polygon points=\"64,46 90,58 76,92 50,104 50,56\" fill=\"#0b1220\" fill-opacity=\".5\"/><polygon points=\"20,80 40,40 74,32 90,50 66,72 40,98\" fill=\"url(#gr-labradorite-flash)\" class=\"vc-flash\"/><polygon points=\"36,86 58,62 74,66 60,84 44,98\" fill=\"url(#gr-labradorite-flash)\" fill-opacity=\".55\" class=\"vc-flash\" style=\"animation-delay:-2s\"/></g><path d=\"M26 40 C34 26 46 20 58 20\" fill=\"none\" stroke=\"#e2e8f0\" stroke-opacity=\".6\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><g clip-path=\"url(#gr-labradorite-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-labradorite-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M10 25.5L10.99 29.01L14.5 30L10.99 30.99L10 34.5L9.01 30.99L5.5 30L9.01 29.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.4s\"/><path d=\"M92 19L93.1 22.9L97 24L93.1 25.1L92 29L90.9 25.1L87 24L90.9 22.9Z\" fill=\"#22d3ee\" class=\"vc-spark\" style=\"animation-delay:1.3s\"/><path d=\"M54 2L54.88 5.12L58 6L54.88 6.88L54 10L53.12 6.88L50 6L53.12 5.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.1s\"/><path d=\"M94 82.5L94.77 85.23L97.5 86L94.77 86.77L94 89.5L93.23 86.77L90.5 86L93.23 85.23Z\" fill=\"#22d3ee\" class=\"vc-spark\" style=\"animation-delay:0.8s\"/></g></svg>"
    },
    "moonstone": {
      "on": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-moonstone-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#bae6fd\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#60a5fa\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#60a5fa\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-moonstone-gc\"><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\"/></clipPath><linearGradient id=\"gr-moonstone-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-moonstone-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#60a5fa\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><radialGradient id=\"gr-moonstone-ms\" cx=\".38\" cy=\".3\" r=\".85\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".38\" stop-color=\"#e6f0ff\"/><stop offset=\".72\" stop-color=\"#b9d0f5\"/><stop offset=\"1\" stop-color=\"#7c9bd6\"/></radialGradient><radialGradient id=\"gr-moonstone-mh\" cx=\".5\" cy=\".55\" r=\".55\"><stop offset=\".55\" stop-color=\"#60a5fa\" stop-opacity=\"0\"/><stop offset=\".85\" stop-color=\"#7dd3fc\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#38bdf8\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-moonstone-mc\"><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\"/></clipPath></defs><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\" fill=\"url(#gr-moonstone-ms)\" class=\"vc-edge\"/><g clip-path=\"url(#gr-moonstone-mc)\"><ellipse cx=\"56\" cy=\"70\" rx=\"38\" ry=\"32\" fill=\"url(#gr-moonstone-mh)\" class=\"vc-flash\"/><path d=\"M24 80 C40 96 66 98 84 78 C80 100 60 108 44 104 C30 100 22 92 24 80Z\" fill=\"#a5b4fc\" fill-opacity=\".35\"/><ellipse cx=\"38\" cy=\"38\" rx=\"14\" ry=\"8\" transform=\"rotate(-28 38 38)\" fill=\"#ffffff\" fill-opacity=\".85\"/></g><circle cx=\"70\" cy=\"30\" r=\"2.6\" fill=\"#ffffff\" fill-opacity=\".9\"/><g clip-path=\"url(#gr-moonstone-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-moonstone-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M10 29.5L10.99 33.01L14.5 34L10.99 34.99L10 38.5L9.01 34.99L5.5 34L9.01 33.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.6s\"/><path d=\"M92 17L93.1 20.9L97 22L93.1 23.1L92 27L90.9 23.1L87 22L90.9 20.9Z\" fill=\"#bae6fd\" class=\"vc-spark\" style=\"animation-delay:1.5s\"/><path d=\"M56 4L56.88 7.12L60 8L56.88 8.88L56 12L55.12 8.88L52 8L55.12 7.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.3s\"/><path d=\"M94 80.5L94.77 83.23L97.5 84L94.77 84.77L94 87.5L93.23 84.77L90.5 84L93.23 83.23Z\" fill=\"#bae6fd\" class=\"vc-spark\" style=\"animation-delay:0.2s\"/></g></svg>",
      "off": "<svg class=\"vc\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-moonstone-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#bae6fd\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#60a5fa\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#60a5fa\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-moonstone-gc\"><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\"/></clipPath><linearGradient id=\"gr-moonstone-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-moonstone-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#60a5fa\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><radialGradient id=\"gr-moonstone-ms\" cx=\".38\" cy=\".3\" r=\".85\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".38\" stop-color=\"#e6f0ff\"/><stop offset=\".72\" stop-color=\"#b9d0f5\"/><stop offset=\"1\" stop-color=\"#7c9bd6\"/></radialGradient><radialGradient id=\"gr-moonstone-mh\" cx=\".5\" cy=\".55\" r=\".55\"><stop offset=\".55\" stop-color=\"#60a5fa\" stop-opacity=\"0\"/><stop offset=\".85\" stop-color=\"#7dd3fc\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#38bdf8\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-moonstone-mc\"><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\"/></clipPath></defs><path d=\"M14 62 C14 34 32 16 52 16 C74 16 90 36 90 62 C90 88 72 104 52 104 C30 104 14 88 14 62Z\" fill=\"url(#gr-moonstone-ms)\" class=\"vc-edge\"/><g clip-path=\"url(#gr-moonstone-mc)\"><ellipse cx=\"56\" cy=\"70\" rx=\"38\" ry=\"32\" fill=\"url(#gr-moonstone-mh)\" class=\"vc-flash\"/><path d=\"M24 80 C40 96 66 98 84 78 C80 100 60 108 44 104 C30 100 22 92 24 80Z\" fill=\"#a5b4fc\" fill-opacity=\".35\"/><ellipse cx=\"38\" cy=\"38\" rx=\"14\" ry=\"8\" transform=\"rotate(-28 38 38)\" fill=\"#ffffff\" fill-opacity=\".85\"/></g><circle cx=\"70\" cy=\"30\" r=\"2.6\" fill=\"#ffffff\" fill-opacity=\".9\"/><g clip-path=\"url(#gr-moonstone-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-moonstone-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M10 29.5L10.99 33.01L14.5 34L10.99 34.99L10 38.5L9.01 34.99L5.5 34L9.01 33.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.6s\"/><path d=\"M92 17L93.1 20.9L97 22L93.1 23.1L92 27L90.9 23.1L87 22L90.9 20.9Z\" fill=\"#bae6fd\" class=\"vc-spark\" style=\"animation-delay:1.5s\"/><path d=\"M56 4L56.88 7.12L60 8L56.88 8.88L56 12L55.12 8.88L52 8L55.12 7.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:2.3s\"/><path d=\"M94 80.5L94.77 83.23L97.5 84L94.77 84.77L94 87.5L93.23 84.77L90.5 84L93.23 83.23Z\" fill=\"#bae6fd\" class=\"vc-spark\" style=\"animation-delay:0.2s\"/></g></svg>"
    },
    "jade": {
      "on": "<svg class=\"vc vc-on\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-jade-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#6ee7b7\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#10b981\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#10b981\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-jade-gc\"><path d=\"M30 12 L74 12 L92 32 L92 88 L74 108 L30 108 L12 88 L12 32Z\"/></clipPath><linearGradient id=\"gr-jade-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-jade-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#10b981\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><radialGradient id=\"gr-jade-jg\" cx=\".42\" cy=\".38\" r=\".8\"><stop offset=\"0\" stop-color=\"#d1fae5\"/><stop offset=\".45\" stop-color=\"#6ee7b7\"/><stop offset=\"1\" stop-color=\"#059669\"/></radialGradient></defs><polygon points=\"30,12 74,12 68,34 36,34\" fill=\"#34d399\" class=\"vc-edge\"/><polygon points=\"74,12 92,32 76,44 68,34\" fill=\"#6ee7b7\" class=\"vc-edge\"/><polygon points=\"92,32 92,88 76,76 76,44\" fill=\"#10b981\" class=\"vc-edge\"/><polygon points=\"92,88 74,108 68,86 76,76\" fill=\"#047857\" class=\"vc-edge\"/><polygon points=\"74,108 30,108 36,86 68,86\" fill=\"#065f46\" class=\"vc-edge\"/><polygon points=\"30,108 12,88 28,76 36,86\" fill=\"#059669\" class=\"vc-edge\"/><polygon points=\"12,88 12,32 28,44 28,76\" fill=\"#10b981\" class=\"vc-edge\"/><polygon points=\"12,32 30,12 36,34 28,44\" fill=\"#6ee7b7\" class=\"vc-edge\"/><polygon points=\"36,34 68,34 76,44 76,76 68,86 36,86 28,76 28,44\" fill=\"url(#gr-jade-jg)\" class=\"vc-edge\"/><polygon points=\"38,38 52,38 40,60\" fill=\"#ffffff\" fill-opacity=\".38\"/><polygon points=\"62,82 72,76 72,66\" fill=\"#d1fae5\" fill-opacity=\".35\"/><g clip-path=\"url(#gr-jade-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-jade-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M6 13.5L6.99 17.01L10.5 18L6.99 18.99L6 22.5L5.01 18.99L1.5 18L5.01 17.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.1s\"/><path d=\"M96 15L97.1 18.9L101 20L97.1 21.1L96 25L94.9 21.1L91 20L94.9 18.9Z\" fill=\"#6ee7b7\" class=\"vc-spark\" style=\"animation-delay:1.0s\"/><path d=\"M52 -1L52.88 2.12L56 3L52.88 3.88L52 7L51.12 3.88L48 3L51.12 2.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.8s\"/><path d=\"M98 88.5L98.77 91.23L101.5 92L98.77 92.77L98 95.5L97.23 92.77L94.5 92L97.23 91.23Z\" fill=\"#6ee7b7\" class=\"vc-spark\" style=\"animation-delay:2.5s\"/></g></svg>",
      "off": "<svg class=\"vc\" viewBox=\"-12 -6 124 134\" width=\"62\" height=\"67\" role=\"img\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"gr-jade-aura\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#6ee7b7\" stop-opacity=\".6\"/><stop offset=\".55\" stop-color=\"#10b981\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#10b981\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"gr-jade-gc\"><path d=\"M30 12 L74 12 L92 32 L92 88 L74 108 L30 108 L12 88 L12 32Z\"/></clipPath><linearGradient id=\"gr-jade-gl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><ellipse class=\"vc-aura\" cx=\"50\" cy=\"60\" rx=\"64\" ry=\"66\" fill=\"url(#gr-jade-aura)\"/><ellipse class=\"vc-shadow\" cx=\"50\" cy=\"118\" rx=\"30\" ry=\"4.5\" fill=\"#10b981\" fill-opacity=\".38\"/><g class=\"vc-float\"><g class=\"vc-body\"><defs><radialGradient id=\"gr-jade-jg\" cx=\".42\" cy=\".38\" r=\".8\"><stop offset=\"0\" stop-color=\"#d1fae5\"/><stop offset=\".45\" stop-color=\"#6ee7b7\"/><stop offset=\"1\" stop-color=\"#059669\"/></radialGradient></defs><polygon points=\"30,12 74,12 68,34 36,34\" fill=\"#34d399\" class=\"vc-edge\"/><polygon points=\"74,12 92,32 76,44 68,34\" fill=\"#6ee7b7\" class=\"vc-edge\"/><polygon points=\"92,32 92,88 76,76 76,44\" fill=\"#10b981\" class=\"vc-edge\"/><polygon points=\"92,88 74,108 68,86 76,76\" fill=\"#047857\" class=\"vc-edge\"/><polygon points=\"74,108 30,108 36,86 68,86\" fill=\"#065f46\" class=\"vc-edge\"/><polygon points=\"30,108 12,88 28,76 36,86\" fill=\"#059669\" class=\"vc-edge\"/><polygon points=\"12,88 12,32 28,44 28,76\" fill=\"#10b981\" class=\"vc-edge\"/><polygon points=\"12,32 30,12 36,34 28,44\" fill=\"#6ee7b7\" class=\"vc-edge\"/><polygon points=\"36,34 68,34 76,44 76,76 68,86 36,86 28,76 28,44\" fill=\"url(#gr-jade-jg)\" class=\"vc-edge\"/><polygon points=\"38,38 52,38 40,60\" fill=\"#ffffff\" fill-opacity=\".38\"/><polygon points=\"62,82 72,76 72,66\" fill=\"#d1fae5\" fill-opacity=\".35\"/><g clip-path=\"url(#gr-jade-gc)\"><polygon class=\"vc-glint\" points=\"-34,0 -8,0 -26,124 -52,124\" fill=\"url(#gr-jade-gl)\"/></g></g></g><g class=\"vc-sparks\"><path d=\"M6 13.5L6.99 17.01L10.5 18L6.99 18.99L6 22.5L5.01 18.99L1.5 18L5.01 17.01Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:0.1s\"/><path d=\"M96 15L97.1 18.9L101 20L97.1 21.1L96 25L94.9 21.1L91 20L94.9 18.9Z\" fill=\"#6ee7b7\" class=\"vc-spark\" style=\"animation-delay:1.0s\"/><path d=\"M52 -1L52.88 2.12L56 3L52.88 3.88L52 7L51.12 3.88L48 3L51.12 2.12Z\" fill=\"#ffffff\" class=\"vc-spark\" style=\"animation-delay:1.8s\"/><path d=\"M98 88.5L98.77 91.23L101.5 92L98.77 92.77L98 95.5L97.23 92.77L94.5 92L97.23 91.23Z\" fill=\"#6ee7b7\" class=\"vc-spark\" style=\"animation-delay:2.5s\"/></g></svg>"
    }
  },
  "CRISIS_PATTERNS": [
    "\\bquero\\s+morrer\\b",
    "\\bquero\\s+me\\s+matar\\b",
    "\\bvou\\s+me\\s+matar\\b",
    "\\bnao\\s+quero\\s+mais\\s+viver\\b",
    "\\bnao\\s+aguento\\s+mais\\s+viver\\b",
    "\\bacabar\\s+com\\s+a?\\s*minha\\s+vida\\b",
    "\\btirar\\s+a?\\s*minha\\s+vida\\b",
    "\\btirar\\s+a\\s+propria\\s+vida\\b",
    "\\bme\\s+suicidar\\b",
    "\\bsuicidio\\b",
    "\\bautomutilacao\\b",
    "\\bcortar\\s+os\\s+pulsos\\b",
    "\\bprefiro\\s+morrer\\b",
    "\\bdesistir\\s+da\\s+vida\\b",
    "\\bwant\\s+to\\s+die\\b",
    "\\bwanna\\s+die\\b",
    "\\bkill\\s+myself\\b",
    "\\bend\\s+my\\s+life\\b",
    "\\bdon'?t\\s+want\\s+to\\s+live\\b",
    "\\bno\\s+longer\\s+want\\s+to\\s+live\\b",
    "\\btake\\s+my\\s+own\\s+life\\b",
    "\\bsuicid(?:e|al)\\b",
    "\\bself[\\s-]?harm\\b",
    "\\bhurt\\s+myself\\b",
    "\\bbetter\\s+off\\s+dead\\b"
  ],
  "CONTACT_EMAIL": "contato@oraculodoveu.com",
  "LEGAL_PAGES": {
    "pt": {
      "about": {
        "icon": "moon",
        "title": "Sobre o Oráculo do Véu",
        "lead": "Um espaço digital de simbolismo, silêncio e escuta interior.",
        "sections": [
          {
            "heading": "Nossa essência",
            "paragraphs": [
              "O Oráculo do Véu nasceu do encontro entre a linguagem poética dos cristais, a tradição contemplativa da litomancia e a delicadeza de uma pausa no meio do dia.",
              "Aqui, cada cristal e cada símbolo funcionam como um espelho gentil: um convite para respirar, observar emoções, reconhecer ciclos e escutar a própria intuição."
            ]
          },
          {
            "heading": "Os três caminhos do Portal",
            "bullets": [
              "**O Oráculo do Véu:** leituras simbólicas personalizadas a partir do cristal, do tema e das suas reflexões do momento, elaboradas em tempo real com auxílio de inteligência artificial.",
              "**Litomancia:** a antiga arte de ler pedras e cristais, com sorteio interativo de três pedras e interpretações contemplativas para cada posição da leitura.",
              "**Recado Diário do Véu:** três bolsinhas de veludo bordadas — Amor, Prosperidade e Conselho do Dia — guardando mensagens curtas e poéticas para iluminar o instante."
            ]
          },
          {
            "heading": "Liberdade e acolhimento",
            "paragraphs": [
              "O Oráculo não dita destinos nem promete resultados absolutos. Ele respeita sua crença, seu ritmo e sua autonomia de escolha."
            ]
          }
        ],
        "closing": "Que cada encontro com o Véu seja um instante de calma, beleza e clareza interior."
      },
      "terms": {
        "icon": "star",
        "title": "Termos de Uso — Oráculo do Véu",
        "lead": "",
        "sections": [
          {
            "heading": "1. Nossa essência",
            "paragraphs": [
              "O Oráculo do Véu é um espaço digital dedicado ao simbolismo dos cristais, à espiritualidade, à contemplação e ao autoconhecimento.",
              "Suas mensagens e interpretações convidam à reflexão sobre os sentimentos, os caminhos e os diferentes ciclos da existência, respeitando as crenças e a liberdade individual de cada visitante."
            ]
          },
          {
            "heading": "2. A natureza das leituras",
            "paragraphs": [
              "As experiências oferecidas pelo Oráculo do Véu possuem caráter simbólico, espiritual e contemplativo.",
              "Cada pessoa é livre para interpretar as mensagens de acordo com suas próprias crenças, experiências e percepções.",
              "As leituras não constituem garantias sobre acontecimentos futuros nem substituem orientações profissionais de saúde, psicologia, direito ou finanças."
            ]
          },
          {
            "heading": "3. Nossas experiências",
            "paragraphs": [
              "O Oráculo do Véu oferece diferentes formas de interação:"
            ],
            "bullets": [
              "Consultas personalizadas.",
              "Bolsinhas do Véu.",
              "Litomancia e interpretação dos cristais."
            ],
            "afterParagraphs": [
              "As mensagens podem ser elaboradas com auxílio de inteligência artificial, apresentadas em tempo real ou selecionadas de bancos de conteúdo previamente preparados."
            ]
          },
          {
            "heading": "4. Liberdade e responsabilidade",
            "paragraphs": [
              "O Oráculo respeita a autonomia de cada visitante. Suas mensagens são convites à reflexão, permanecendo com cada pessoa a liberdade de realizar suas próprias escolhas.",
              "Esperamos que este espaço seja utilizado com respeito e consideração."
            ]
          },
          {
            "heading": "5. Requisitos de acesso",
            "paragraphs": [
              "A experiência é destinada a pessoas com 18 anos ou mais.",
              "Ao acessar as funcionalidades, o visitante declara atender ao requisito de idade e concordar com estes Termos de Uso."
            ]
          },
          {
            "heading": "6. Disponibilidade",
            "paragraphs": [
              "As funcionalidades podem passar por atualizações, melhorias, períodos de manutenção ou limitações temporárias de utilização.",
              "Eventuais serviços pagos terão suas condições apresentadas previamente."
            ]
          },
          {
            "heading": "7. Identidade e conteúdo",
            "paragraphs": [
              "A identidade visual, as imagens, os textos e os demais elementos autorais do Oráculo do Véu são protegidos pela legislação aplicável, respeitados os direitos de terceiros."
            ]
          },
          {
            "heading": "8. Privacidade e contato",
            "paragraphs": [
              "O tratamento das informações dos visitantes é descrito em nossa Política de Privacidade.",
              "**Responsável:** Oráculo do Véu (Devana)",
              "**Contato:** contato@oraculodoveu.com",
              "**Última atualização:** 08/12/2026"
            ]
          }
        ],
        "closing": "Que cada encontro com o Véu seja uma oportunidade de olhar para dentro e descobrir novas possibilidades."
      },
      "privacy": {
        "icon": "compass",
        "title": "Política de Privacidade — Oráculo do Véu",
        "lead": "",
        "sections": [
          {
            "heading": "1. Nosso compromisso",
            "paragraphs": [
              "O Oráculo do Véu valoriza a privacidade, a individualidade e o respeito pelas experiências compartilhadas em seu espaço digital.",
              "Esta política explica, de forma transparente e fiel ao funcionamento real do site, como as informações dos visitantes são tratadas durante a utilização de nossas funcionalidades."
            ]
          },
          {
            "heading": "2. Informações utilizadas",
            "paragraphs": [
              "O site não exige cadastro, login nem criação de conta. Apenas quando você utiliza voluntariamente as consultas personalizadas (Entrar no Véu), podem ser processadas informações como:"
            ],
            "bullets": [
              "Nome ou apelido, quando informado voluntariamente.",
              "Idioma, tom, forma de tratamento, cristal e área selecionados.",
              "Respostas às três perguntas da consulta.",
              "Informações técnicas necessárias ao funcionamento e à segurança da conexão (como endereço IP e cabeçalhos padrão de rede)."
            ],
            "afterParagraphs": [
              "Recomendamos que as consultas sejam realizadas sem incluir documentos pessoais (como CPF ou RG), endereços, telefones, informações confidenciais ou dados pessoais sensíveis."
            ]
          },
          {
            "heading": "3. Finalidade e bases legais",
            "paragraphs": [
              "As informações são utilizadas exclusivamente para disponibilizar as experiências do Oráculo, elaborar a leitura solicitada na hora, manter o funcionamento do site e proteger a infraestrutura contra abusos e excessos de tráfego.",
              "Nos termos da Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018), o tratamento fundamenta-se na execução do serviço solicitado pelo visitante (art. 7º, V) e no legítimo interesse para segurança e prevenção de abusos técnicos (art. 7º, IX)."
            ]
          },
          {
            "heading": "4. Inteligência artificial (Consultas personalizadas)",
            "paragraphs": [
              "As consultas personalizadas em Entrar no Véu utilizam a API do Google Gemini para elaborar interpretações simbólicas em tempo real.",
              "As informações necessárias à geração da leitura (cristal, área, preferências, nome opcional e as três respostas) são enviadas via conexão criptografada (HTTPS) ao serviço Google Gemini. O Oráculo do Véu não armazena suas perguntas nem suas leituras em banco de dados próprio.",
              "O tratamento realizado pelo Google segue a modalidade de serviço vigente da API (gratuita ou paga) e suas respectivas políticas de privacidade e termos. Por precaução, evite sempre enviar dados pessoais sensíveis ou confidenciais."
            ],
            "bullets": [
              "Política de Privacidade do Google: [policies.google.com/privacy](https://policies.google.com/privacy)",
              "Termos da API Gemini: [ai.google.dev/gemini-api/terms](https://ai.google.dev/gemini-api/terms)"
            ]
          },
          {
            "heading": "5. Bolsinhas do Véu e Litomancia",
            "paragraphs": [
              "As Bolsinhas do Véu e a Litomancia utilizam bancos estáticos de mensagens e interpretações previamente preparados e revisados.",
              "O uso dessas duas experiências acontece diretamente no seu navegador e não envia relatos pessoais ao Google Gemini nem ao servidor."
            ]
          },
          {
            "heading": "6. Infraestrutura, registros técnicos e transferência internacional",
            "paragraphs": [
              "O site é hospedado e protegido na infraestrutura da Cloudflare (Cloudflare Pages e Pages Functions) e carrega sua tipografia por meio do Google Fonts. Por utilizar provedores globais de nuvem e inteligência artificial, dados técnicos de conexão e consultas personalizadas podem ser processados em servidores localizados fora do Brasil (como nos Estados Unidos).",
              "No servidor da consulta personalizada, o endereço IP é utilizado apenas temporariamente em memória volátil (por cerca de 15 segundos) para controle de intervalo entre consultas; eventual contador diário global de chamadas registra apenas a soma numérica anônima do dia (sem dados pessoais); e registros técnicos de erro guardam somente metadados operacionais (código de status, modelo e idioma), nunca o conteúdo escrito pelo visitante."
            ],
            "bullets": [
              "Política de Privacidade da Cloudflare: [cloudflare.com/privacypolicy](https://www.cloudflare.com/privacypolicy/)"
            ]
          },
          {
            "heading": "7. Cookies e armazenamento local",
            "paragraphs": [
              "O Oráculo do Véu não utiliza cookies de publicidade, perfis comportamentais ou rastreamento de terceiros, nem cria cookies próprios no navegador. A rede da Cloudflare pode empregar cookies estritamente técnicos de proteção e segurança de borda quando necessário.",
              "Utilizamos apenas o armazenamento local do seu próprio aparelho (localStorage), que nunca é enviado ao servidor, para três finalidades simples:"
            ],
            "bullets": [
              "**Idioma preferido** (`oraculo_veu_lang`): lembrar sua escolha entre Português e English.",
              "**Memória anti-repetição** (`oraculo_veu_decks_v1`): registrar localmente os códigos das mensagens já sorteadas nas Bolsinhas e na Litomancia para oferecer variedade a cada visita.",
              "**Confirmação de maioridade e Termos** (`oraculo_veu_consent_v1`): lembrar que você já confirmou ter 18 anos ou mais e concordar com os Termos de Uso e a Política de Privacidade nas consultas personalizadas."
            ],
            "afterParagraphs": [
              "Você pode apagar esses dados locais a qualquer momento limpando os dados do site nas configurações do seu navegador."
            ]
          },
          {
            "heading": "8. Seus direitos (LGPD)",
            "paragraphs": [
              "Nos termos do art. 18 da LGPD, o visitante pode solicitar informações sobre o tratamento de seus dados pessoais, confirmação de existência, acesso, correção, eliminação ou esclarecimentos adicionais por meio do nosso canal de contato."
            ]
          },
          {
            "heading": "9. Segurança",
            "paragraphs": [
              "Adotamos medidas técnicas adequadas à natureza do serviço, incluindo conexão criptografada HTTPS, cabeçalhos de segurança (CSP, HSTS e proteção contra enquadramento), isolamento de credenciais em cofres seguros no servidor e minimização de dados."
            ]
          },
          {
            "heading": "10. Contato",
            "paragraphs": [
              "**Responsável pelo tratamento:** Oráculo do Véu (Devana)",
              "**Contato para privacidade:** contato@oraculodoveu.com",
              "**Última atualização:** 08/12/2026"
            ]
          }
        ],
        "closing": ""
      },
      "contact": {
        "icon": "lotus",
        "title": "Contato — Oráculo do Véu",
        "lead": "Tem alguma dúvida, sugestão ou solicitação relacionada à sua privacidade? Fale conosco com tranquilidade.",
        "sections": [
          {
            "heading": "Canal oficial",
            "paragraphs": [
              "Para manter o site leve e respeitar a sua privacidade, não utilizamos formulários externos nem bancos de dados de contato. Basta escrever diretamente para o nosso e-mail oficial:"
            ]
          }
        ],
        "showContactBox": true,
        "closing": "Responderemos com carinho assim que possível."
      }
    },
    "en": {
      "about": {
        "icon": "moon",
        "title": "About The Oracle of the Veil",
        "lead": "A digital sanctuary of crystal symbolism, quiet reflection, and inner listening.",
        "sections": [
          {
            "heading": "Our essence",
            "paragraphs": [
              "The Oracle of the Veil was born from the meeting of poetic crystal symbolism, the ancient contemplative art of lithomancy, and the gentleness of a pause in the middle of the day.",
              "Here, every crystal and symbol acts as a gentle mirror — an invitation to breathe, notice your emotions, honor your cycles, and listen to your own intuition."
            ]
          },
          {
            "heading": "The three paths of the Portal",
            "bullets": [
              "**The Oracle of the Veil:** personalized symbolic readings woven around your chosen crystal, theme, and reflections, crafted in real time with the assistance of artificial intelligence.",
              "**Lithomancy:** the ancient art of reading stones and crystals, with an interactive three-stone cast and contemplative interpretations for each position.",
              "**Daily Message of the Veil:** three embroidered velvet pouches — Love, Prosperity, and Daily Guidance — holding short, poetic messages to illuminate your day."
            ]
          },
          {
            "heading": "Freedom and warmth",
            "paragraphs": [
              "The Oracle does not dictate destiny or promise absolute outcomes. It respects your beliefs, your pace, and your freedom of choice."
            ]
          }
        ],
        "closing": "May every encounter with the Veil be a moment of calm, beauty, and inner clarity."
      },
      "terms": {
        "icon": "star",
        "title": "Terms of Use — The Oracle of the Veil",
        "lead": "",
        "sections": [
          {
            "heading": "1. Our essence",
            "paragraphs": [
              "The Oracle of the Veil is a digital space dedicated to crystal symbolism, spirituality, contemplation, and self-knowledge.",
              "Its messages and interpretations invite reflection on feelings, paths, and the different cycles of life, respecting the beliefs and individual freedom of every visitor."
            ]
          },
          {
            "heading": "2. The nature of the readings",
            "paragraphs": [
              "The experiences offered by The Oracle of the Veil are symbolic, spiritual, and contemplative in nature.",
              "Each person is free to interpret the messages according to their own beliefs, experiences, and perceptions.",
              "Readings do not guarantee future events and do not replace professional medical, psychological, legal, or financial advice."
            ]
          },
          {
            "heading": "3. Our experiences",
            "paragraphs": [
              "The Oracle of the Veil offers different ways to interact:"
            ],
            "bullets": [
              "Personalized readings.",
              "The Veil's Velvet Pouches.",
              "Lithomancy and crystal interpretation."
            ],
            "afterParagraphs": [
              "Messages may be crafted with the assistance of artificial intelligence in real time or selected from previously prepared content banks."
            ]
          },
          {
            "heading": "4. Freedom and responsibility",
            "paragraphs": [
              "The Oracle respects the autonomy of every visitor. Its messages are invitations to reflection, leaving each person free to make their own choices.",
              "We ask that this space be used with respect and care."
            ]
          },
          {
            "heading": "5. Access requirements",
            "paragraphs": [
              "This experience is intended for individuals aged 18 or older.",
              "By accessing its features, visitors confirm that they meet the age requirement and agree to these Terms of Use."
            ]
          },
          {
            "heading": "6. Availability",
            "paragraphs": [
              "Features may undergo updates, improvements, maintenance periods, or temporary usage limits.",
              "Any future paid services will have their terms clearly presented in advance."
            ]
          },
          {
            "heading": "7. Identity and content",
            "paragraphs": [
              "The visual identity, artwork, texts, and other original elements of The Oracle of the Veil are protected under applicable law, respecting third-party rights."
            ]
          },
          {
            "heading": "8. Privacy and contact",
            "paragraphs": [
              "How visitor information is handled is described in our Privacy Policy.",
              "**Operator:** Oráculo do Véu (Devana)",
              "**Contact:** contato@oraculodoveu.com",
              "**Last updated:** December 8, 2026"
            ]
          }
        ],
        "closing": "May every encounter with the Veil be an opportunity to look inward and discover new possibilities."
      },
      "privacy": {
        "icon": "compass",
        "title": "Privacy Policy — The Oracle of the Veil",
        "lead": "",
        "sections": [
          {
            "heading": "1. Our commitment",
            "paragraphs": [
              "The Oracle of the Veil values privacy, individuality, and respect for the reflections shared in its digital space.",
              "This policy transparently explains how information is actually handled while you use our features."
            ]
          },
          {
            "heading": "2. Information processed",
            "paragraphs": [
              "The site requires no registration, login, or user account. Only when you voluntarily use personalized readings (Enter the Veil) may the following be processed:"
            ],
            "bullets": [
              "Your name or nickname, when voluntarily provided.",
              "Selected language, tone, addressing preference, crystal, and topic.",
              "Your answers to the three reflection questions.",
              "Standard technical connection information required for site operation and security (such as IP address and network headers)."
            ],
            "afterParagraphs": [
              "We recommend avoiding personal identification numbers, addresses, phone numbers, confidential information, or sensitive personal data when writing your reflections."
            ]
          },
          {
            "heading": "3. Purpose and legal basis",
            "paragraphs": [
              "Information is used solely to deliver the Oracle's experiences, craft your requested reading in real time, maintain site operation, and protect the infrastructure from abuse.",
              "Under Brazil's General Data Protection Law (LGPD — Law No. 13.709/2018), processing relies on delivering the service requested by the visitor (Art. 7, V) and legitimate interest for technical security and abuse prevention (Art. 7, IX)."
            ]
          },
          {
            "heading": "4. Artificial intelligence (Personalized readings)",
            "paragraphs": [
              "Personalized readings in Enter the Veil use the Google Gemini API to generate symbolic interpretations in real time.",
              "The inputs needed to craft your reading (crystal, topic, preferences, optional name, and three answers) are sent over an encrypted HTTPS connection to Google Gemini. The Oracle of the Veil does not store your questions or readings in its own database.",
              "Google processes API requests according to the active API service tier (unpaid or paid) and its privacy policies and terms. As a precaution, always avoid submitting sensitive or confidential personal data."
            ],
            "bullets": [
              "Google Privacy Policy: [policies.google.com/privacy](https://policies.google.com/privacy)",
              "Gemini API Terms: [ai.google.dev/gemini-api/terms](https://ai.google.dev/gemini-api/terms)"
            ]
          },
          {
            "heading": "5. Velvet Pouches and Lithomancy",
            "paragraphs": [
              "The Veil's Velvet Pouches and Lithomancy use static, pre-reviewed banks of messages and interpretations.",
              "Using these two experiences happens directly in your browser and does not send personal reflections to Google Gemini or to our server."
            ]
          },
          {
            "heading": "6. Infrastructure, technical logs, and international transfer",
            "paragraphs": [
              "The site is hosted and protected on Cloudflare's infrastructure (Cloudflare Pages and Pages Functions) and loads its typography via Google Fonts. Because global cloud and AI providers are used, technical connection data and personalized reading requests may be processed on servers outside Brazil (such as in the United States).",
              "On the personalized reading endpoint, your IP address is held only briefly in volatile memory (about 15 seconds) for cooldown protection; any optional daily call counter stores only an anonymous daily integer total; and operational error logs record only non-content metadata (status code, model, language), never your written reflections."
            ],
            "bullets": [
              "Cloudflare Privacy Policy: [cloudflare.com/privacypolicy](https://www.cloudflare.com/privacypolicy/)"
            ]
          },
          {
            "heading": "7. Cookies and local storage",
            "paragraphs": [
              "The Oracle of the Veil uses no advertising cookies, behavioral profiling, or third-party tracking, and sets no first-party cookies. Cloudflare's edge network may set strictly technical security cookies when required.",
              "We use only your browser's own local storage (localStorage), which is never sent to our server, for three simple purposes:"
            ],
            "bullets": [
              "**Preferred language** (`oraculo_veu_lang`): remembering your choice between Português and English.",
              "**Anti-repetition memory** (`oraculo_veu_decks_v1`): locally storing IDs of already-drawn Pouch and Lithomancy messages so each visit stays fresh.",
              "**Age and Terms confirmation** (`oraculo_veu_consent_v1`): remembering that you have confirmed being 18 or older and agreeing to the Terms of Use and Privacy Policy for personalized readings."
            ],
            "afterParagraphs": [
              "You can clear this local data at any time through your browser's site settings."
            ]
          },
          {
            "heading": "8. Your rights",
            "paragraphs": [
              "Under applicable data protection laws (including Art. 18 of Brazil's LGPD), you may request information, confirmation, access, correction, deletion, or clarification regarding personal data through our contact channel."
            ]
          },
          {
            "heading": "9. Security",
            "paragraphs": [
              "We apply technical safeguards proportionate to the service, including HTTPS encryption, security headers (CSP, HSTS, anti-framing), server-side secret isolation, and data minimization."
            ]
          },
          {
            "heading": "10. Contact",
            "paragraphs": [
              "**Data controller:** Oráculo do Véu (Devana)",
              "**Privacy contact:** contato@oraculodoveu.com",
              "**Last updated:** December 8, 2026"
            ]
          }
        ],
        "closing": ""
      },
      "contact": {
        "icon": "lotus",
        "title": "Contact — The Oracle of the Veil",
        "lead": "Have a question, suggestion, or privacy request? Reach out to us anytime.",
        "sections": [
          {
            "heading": "Official channel",
            "paragraphs": [
              "To keep the sanctuary light and protect your privacy, we do not use external contact forms or contact databases. Simply write directly to our official email:"
            ]
          }
        ],
        "showContactBox": true,
        "closing": "We will reply with care as soon as possible."
      }
    }
  }
};
})();
