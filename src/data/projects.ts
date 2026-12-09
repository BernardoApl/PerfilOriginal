import type { Language } from './content';

type Feature = { title: string; description: string };

/** Títulos e descrições para repositórios que não têm descrição no GitHub. */
const featured: Record<string, Record<Language, Feature>> = {
  'Sistema-de-Moeda-Estudantil': {
    'pt-BR': {
      title: 'Moeda Estudantil',
      description: 'Professores premiam, alunos acumulam moedas e trocam por vantagens.',
    },
    'en-US': {
      title: 'Student Coin',
      description: 'Teachers reward students, who collect coins and trade them for perks.',
    },
  },
  'survey-technical-debt-perception-roles': {
    'pt-BR': {
      title: 'Dívida Técnica',
      description: 'Pesquisa: o mesmo código visto por quem programa e por quem gerencia.',
    },
    'en-US': {
      title: 'Technical Debt',
      description: 'A survey: the same code as seen by developers and by managers.',
    },
  },
  'metrica-software': {
    'pt-BR': {
      title: 'Métrica de Software',
      description: 'Simulações e testes estatísticos de um experimento de cache.',
    },
    'en-US': {
      title: 'Software Metrics',
      description: 'Simulations and statistical tests for a cache experiment.',
    },
  },
  PerfilOriginal: {
    'pt-BR': { title: 'Portfólio', description: 'O código deste site, em React e TypeScript.' },
    'en-US': {
      title: 'Portfolio',
      description: 'The code behind this site: React and TypeScript.',
    },
  },
  BernardoApl: {
    'pt-BR': { title: 'Perfil GitHub', description: 'O README animado do meu perfil.' },
    'en-US': { title: 'GitHub Profile', description: 'The animated README on my profile.' },
  },
  'Folha-pagamenot-Docker': {
    'pt-BR': {
      title: 'Folha de Pagamento',
      description: 'Controle de ponto, folha e relatórios, rodando em Docker.',
    },
    'en-US': {
      title: 'Payroll',
      description: 'Time tracking, payroll and reports, running on Docker.',
    },
  },
};

export function projectTitle(name: string, language: Language) {
  return (
    (Object.hasOwn(featured, name) && featured[name][language].title) ||
    name.replace(/[-_]+/g, ' ').trim()
  );
}

export function projectDescription(name: string, language: Language) {
  return Object.hasOwn(featured, name) ? featured[name][language].description : undefined;
}

/** Fotos do Unsplash (licença gratuita), uma cena para cada projeto. */
const photos: Record<string, string> = {
  'Sistema-de-Moeda-Estudantil': '1673904788072-40f58f0c43e1',
  'survey-technical-debt-perception-roles': '1638482856830-16b0e15fcf2c',
  'metrica-software': '1767424196045-030bbde122a4',
  PerfilOriginal: '1748020285027-bb3a822b8d34',
  BernardoApl: '1694903631966-f0e5d06cd703',
  'Folha-pagamenot-Docker': '1564091880021-bb02f2b2928d',
  'devmatch-projeto-software': '1614741118887-7a4ee193a5fa',
  CV: '1729536700035-9d37bc0fcb84',
  CarExpress: '1610374634235-b51ef357f905',
  duzepesqueiro: '1596796571148-77b6e70dd6b6',
  'TRABALHO-AED': '1757360015284-76e15da50730',
  'Sistema-de-VOO': '1583150647472-d239652a12f5',
  'LOGIN-USUARIO-FUTMATCH': '1676746610993-fa0c050d1f6d',
  'Java-calculadora': '1603735468910-51890e88eae4',
  'Modelo-basico-login-senha': '1508345228704-935cc84bf5e2',
  'perfil-github': '1614797091730-e2a6121aaa60',
  'MODELO-CONTRATA-O-SITE': '1564846824194-346b7871b855',
  javaproject: '1787998861221-ca7a1a9645a9',
  html: '1731839329389-906c44fa1328',
  'SITE-COM-BOOTSTRAP': '1576836165612-8bc9b07e7778',
};
const defaultPhoto = '1608306448197-e83633f1261c';

export function projectPhoto(name: string) {
  const id = Object.hasOwn(photos, name) ? photos[name] : defaultPhoto;
  return `https://images.unsplash.com/photo-${id}?w=480&h=624&fit=crop&q=75&auto=format`;
}
