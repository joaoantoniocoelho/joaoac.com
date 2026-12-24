export type Localized<T> = {
  en: T;
  'pt-BR': T;
};

export type ProjectStatus = 'live' | 'coming-soon';

export type Project = {
  slug: string;
  status: ProjectStatus;
  name: string;
  url: string;
  // Short line for the home page tiles; oneLiner carries the full pitch on the projects page.
  tagline: Localized<string>;
  oneLiner: Localized<string>;
  whatItDoes: Localized<string[]>;
  decisions: Localized<string[]>;
  stack: string;
  // What the product is to a search engine: a site used in the browser or an app installed on a phone.
  kind: 'web' | 'ios';
  // Editorial art: a file name in src/assets/art (without extension) and the poster it was made for.
  // Without one, the poster shows the drawn cover.
  art?: string;
  tone: 'light' | 'dark';
  // Alt text of the picture of the product at the top of its page: src/assets/projects/<slug>.webp.
  bannerAlt?: Localized<string>;
};

// The project with a banner of its own (GamePoster.astro) on the home, projects and links pages.
export const featuredProject: Project = {
  slug: 'dono-da-pista',
  tone: 'dark',
  bannerAlt: {
    en: 'bico, a small hatchback from the game, on the track in the afternoon with the golden paint of the owner of pátio: a ladder on the roof, a plate that reads dono, a blue flame and orange smoke behind it.',
    'pt-BR':
      'o bico, um hatch pequeno do jogo, na pista à tarde com a pintura dourada de dono do pátio: escada no teto, placa escrita dono, chama azul e fumaça laranja atrás.',
  },
  status: 'live',
  name: 'dono da pista',
  url: 'https://donodapista.com.br',
  tagline: {
    en: 'a racing game where the best time owns the track.',
    'pt-BR': 'um jogo de corrida em que o melhor tempo vira dono da pista.',
  },
  oneLiner: {
    en: 'dono da pista is a free racing game that runs in the browser, on a computer or a phone. whoever sets the best time on a track owns it until someone beats that time.',
    'pt-BR':
      'o dono da pista é um jogo de corrida grátis que roda no navegador, no computador e no celular. quem faz o melhor tempo de uma pista vira o dono dela, até alguém bater esse tempo.',
  },
  whatItDoes: {
    en: [
      'seven cars and three tracks, in the afternoon or at night. in the garage you change parts, paint, wheels, stickers, neon and smoke color.',
      "you race the ghost of the track's owner or of your own record, the game's rivals, or a friend, by link or in a live duel.",
    ],
    'pt-BR': [
      'sete carros e três pistas, à tarde ou à noite. na garagem você troca peças, pintura, rodas, adesivos, neon e cor da fumaça.',
      'dá para correr contra o fantasma do dono da pista ou do seu recorde, contra os rivais do jogo ou contra um amigo, por link ou em um duelo ao vivo.',
    ],
  },
  decisions: {
    en: [
      'the browser sends the commands, and the server runs the race again to work out the time.',
      'cars, tracks and scenery are drawn by code, with no ready-made 3d models.',
    ],
    'pt-BR': [
      'o navegador envia os comandos, e o servidor refaz a corrida para calcular o tempo.',
      'carros, pistas e cenário são desenhados por código, sem modelos 3d prontos.',
    ],
  },
  stack:
    'typescript · three.js · vite · cloudflare workers · d1 · durable objects · stripe · claude code',
  kind: 'web',
};

export const otherProjects: Project[] = [
  {
    slug: 'tech-digest',
    art: 'sieve-clippings',
    tone: 'dark',
    status: 'live',
    name: 'tech digest',
    url: 'https://digest.joaoac.com',
    tagline: {
      en: 'a short list of tech links, every day.',
      'pt-BR': 'uma seleção diária de links de tecnologia.',
    },
    oneLiner: {
      en: 'tech digest checks a set of sources each day, filters out repeated stories, and emails up to five links worth opening.',
      'pt-BR':
        'todo dia, o tech digest procura textos em fontes selecionadas, tira as repetições e envia por e-mail até cinco links que valem abrir.',
    },
    whatItDoes: {
      en: [
        'jev classifies new articles; a python score picks the ones to send.',
        'it groups repeated stories and sends the list at a set time each day.',
      ],
      'pt-BR': [
        'jev classifica os artigos; uma pontuação em python escolhe os destaques.',
        'agrupa notícias repetidas e envia a seleção no mesmo horário todos os dias.',
      ],
    },
    decisions: {
      en: [
        'jev helps identify what is relevant, but explicit weights decide the final order.',
        'the full article text is used only during analysis. sqlite keeps the metadata, the feed excerpt and the classifications.',
      ],
      'pt-BR': [
        'jev ajuda a identificar o que interessa; pesos definidos em código decidem a ordem final.',
        'o texto completo dos artigos só é usado durante a análise. no sqlite ficam os metadados, o trecho do feed e as classificações.',
      ],
    },
    stack: 'python · jev / typesafe · sqlite · astro · cloudflare workers · resend',
    kind: 'web',
  },
  {
    slug: 'porque',
    art: 'single-match',
    tone: 'light',
    status: 'coming-soon',
    name: 'por quê?',
    url: 'https://porque.app',
    tagline: {
      en: 'one interesting question a day.',
      'pt-BR': 'uma pergunta interessante por dia.',
    },
    oneLiner: {
      en: 'por quê? is an iphone app with one interesting question a day: a one-line answer, a minute of reading, and the rest of the day to think about it.',
      'pt-BR':
        'o por quê? é um app para iphone com uma pergunta interessante por dia: uma frase de resposta, um minuto de leitura e o resto do dia para pensar nela.',
    },
    whatItDoes: {
      en: [
        'one notification a day, at the time you pick. take a guess if you like, then flip the card to see the short answer.',
        'a short read follows, with a drawing and one highlighted line. past questions live in an archive by theme.',
      ],
      'pt-BR': [
        'um aviso por dia, no horário que você escolher. dê um palpite, se quiser, e vire o cartão para ver a resposta curta.',
        'depois vem uma leitura curta, com um desenho e uma frase grifada. as perguntas antigas ficam num arquivo por tema.',
      ],
    },
    decisions: {
      en: [
        'no ads and no streak reminders. the app counts your days of curiosity, and one missed day a week is forgiven.',
        'no account: what you saved and read stays on the phone, and the daily notification is scheduled on the device.',
      ],
      'pt-BR': [
        'sem anúncios e sem lembretes de sequência. o app conta seus dias de curiosidade, e uma falta por semana é perdoada.',
        'sem conta: o que você salvou e leu fica no aparelho, e o aviso diário é agendado no próprio iphone.',
      ],
    },
    stack: 'swift · swiftui · astro · cloudflare workers · resend',
    kind: 'ios',
  },
  {
    slug: 'alturo',
    art: 'giraffe-books',
    tone: 'light',
    status: 'coming-soon',
    name: 'alturo',
    url: 'https://usealturo.app',
    tagline: {
      en: 'a little more focus for your reading time.',
      'pt-BR': 'um pouco mais de foco na hora de ler.',
    },
    oneLiner: {
      en: 'alturo helps you make time to read on your iphone, keep track of your books, and watch a giraffe grow as you go.',
      'pt-BR':
        'no alturo, você reserva um tempo para ler, organiza seus livros e vê uma girafa crescer junto com o seu hábito de leitura.',
    },
    whatItDoes: {
      en: [
        'reading sessions of 15 to 60 minutes help you put the most distracting apps aside.',
        'your books, quotes and thoughts stay in one place. the giraffe changes as you read, across three stages.',
      ],
      'pt-BR': [
        'sessões de 15 a 60 minutos ajudam você a deixar de lado os apps que mais distraem.',
        'seus livros, trechos e reflexões ficam no mesmo lugar. a girafa muda conforme você lê, em três estágios.',
      ],
    },
    decisions: {
      en: [
        'stage and reading streak are calculated from finished sessions rather than stored as counters.',
        'there is no account or backend. data stays on the device, with icloud sync planned for later.',
      ],
      'pt-BR': [
        'estágio e dias seguidos de leitura são calculados a partir das sessões, sem contadores separados.',
        'não precisa criar conta. os dados ficam no aparelho; a sincronização pelo icloud está planejada para depois.',
      ],
    },
    stack: 'swift · swiftui · swiftdata · astro · cloudflare workers · resend',
    kind: 'ios',
  },
];

export const projects: Project[] = [featuredProject, ...otherProjects];
