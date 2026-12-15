// Aplicativos do LTI Hub. Para incluir outro, copie um bloco, troque os dados
// e coloque o ícone em assets/apps/. A ordem daqui é a ordem na página.
const APPS = [
  {
    nome: 'Pivotando',
    descricao: 'Desafios de inovação em times, do problema ao pitch.',
    icone: 'assets/apps/pivotando.png',
    url: 'https://micaiaspaiva-lti.github.io/pivotando-app/',
    extra: { texto: 'Ver demonstração', url: 'https://micaiaspaiva-lti.github.io/pivotando-app/demo/' },
  },
  {
    nome: 'LTI Sign',
    descricao: 'Envio e assinatura eletrônica de documentos.',
    icone: 'assets/apps/lti-sign.svg',
    url: 'https://script.google.com/a/macros/lti.net.br/s/AKfycbzNuufI2EpPCMoc4R2At5-GiAw3iQfZK6m6LcFpIYu-47QdzNA8EHHGANA-a8nxzxlU/exec',
    extra: { texto: 'Validar um documento', url: 'https://script.google.com/macros/s/AKfycbypNr4Ex4nddifNLYfXWRQLfnmxi8VfPLzld4kk7CTO_DOLMz9AbPsVkbDIWW6gyfmM/exec?page=verify' },
  },
  {
    nome: 'Ecoa',
    descricao: 'Perguntas ao vivo, com as respostas do público na tela.',
    icone: 'assets/apps/ecoa.svg',
    url: 'https://micaiaspaiva-lti.github.io/ecoa-app/apresentar/',
    extra: { texto: 'Participar com PIN', url: 'https://micaiaspaiva-lti.github.io/ecoa-app/' },
  },
  {
    nome: 'PDI',
    descricao: 'Planos de desenvolvimento individual e check-ins.',
    icone: 'assets/apps/pdi.svg',
    url: 'https://micaiaspaiva-lti.github.io/pdi-app/',
  },
];
