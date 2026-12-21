import type { Locale } from './copy.ts';
const labels: Record<string, string> = {
  Databases: 'bancos de dados',
  Systems: 'sistemas',
  'AI models': 'modelos de IA',
  'AI agents': 'agentes de IA',
  'AI-assisted engineering': 'engenharia com IA',
  'Developer tools': 'ferramentas para devs',
  'Software engineering': 'engenharia de software',
  'Engineering culture': 'cultura de engenharia',
  Security: 'segurança',
  'Big tech developments': 'novidades das big techs',
  Apple: 'Apple',
  'AI research': 'pesquisa em IA',
  'Startups & SaaS': 'startups e SaaS',
  'Tech business strategy': 'estratégia de negócios',
  'Tech industry market': 'mercado de tecnologia',
  'Software industry': 'indústria de software',
  'Developer careers': 'carreira em desenvolvimento',
  'Open source': 'open source',
  'Languages & frameworks': 'linguagens e frameworks',
  'Developer infrastructure': 'infraestrutura para devs',
  'Self-hosting & local AI': 'hospedagem própria e IA local',
  Privacy: 'privacidade',
  'Interesting software': 'software interessante',
  'Deep infrastructure': 'infraestrutura avançada',
  'Theoretical AI': 'IA teórica',
  'Hardware projects': 'projetos de hardware',
  'Generic consumer tech': 'tecnologia de consumo',
  'Routine corporate news': 'notícias corporativas',
  'Crypto & Web3': 'cripto e Web3',
  'Gadget reviews': 'análises de dispositivos',
  'Entertainment & culture': 'entretenimento e cultura',
};

// The interface is lowercase; names and acronyms keep their own spelling.
const lowercased = (part: string) =>
  !Object.hasOwn(labels, part) || /^(AI|Apple)\b/.test(part)
    ? part
    : part.charAt(0).toLowerCase() + part.slice(1);

export function topicLabel(value: string, locale: Locale) {
  const label =
    locale === 'en'
      ? lowercased
      : (part: string) => (Object.hasOwn(labels, part) ? labels[part] : part);
  return value.split(' · ').map(label).join(' · ');
}
