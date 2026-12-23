// Todo o texto que muda com o tempo fica aqui.

export const contato = {
  email: 'giovannafernandesx@gmail.com',
  linkedin: 'https://www.linkedin.com/in/giovanna-fernandess/',
};

export const resumo =
  'Bacharela em Direito com experiência em gabinete de juizado, atendimento de balcão e apoio legislativo.';

export const frase =
  'Já transformei autos de papel em processo eletrônico, escrevi petições iniciais no balcão do juizado e acompanhei projetos de lei na Câmara.';

export const campos = [
  ['Busco vaga de', 'Auxiliar ou assistente jurídica'],
  ['Sistemas', 'SAJ, E-PROC e Pacote Office'],
  ['Cidade', 'Andradina, SP'],
];

/** Experiência até dezembro de 2026. `inicio` conta os meses desde fevereiro de 2024. */
export const trajetoria = [
  { onde: 'Digital Informática', inicio: 0, meses: 3, info: 'Estágio, de fev. a abr. de 2024' },
  { onde: 'Tribunal de Justiça', inicio: 3, meses: 17, info: 'Estágio, de mai. de 2024 a set. de 2025' },
  { onde: 'Câmara de Castilho', inicio: 24, meses: 11, info: 'Estágio, desde fev. de 2026' },
];

export const rotina = [
  {
    titulo: 'Processos',
    texto: 'Acompanho, organizo e movimento processos. Trabalhei com SAJ e E-PROC no gabinete.',
    icone: [
      'm6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2',
    ],
  },
  {
    titulo: 'Documentos',
    texto: 'Preparo mandados de intimação, ofícios e petições iniciais de balcão. Ajudo a redigir e revisar minutas.',
    icone: [
      'M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z',
      'M14.487 7.858A1 1 0 0 1 14 7V2',
      'M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516',
      'M8 18h1',
    ],
  },
  {
    titulo: 'Pesquisa',
    texto: 'Busco legislação, jurisprudência e doutrina para as demandas do setor jurídico.',
    icone: [
      'M12 5v16',
      'M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z',
    ],
  },
  {
    titulo: 'Atendimento',
    texto: 'Recebo o público no balcão e faço a orientação inicial das demandas que chegam ao jurídico.',
    icone: [
      'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
      'M16 3.128a4 4 0 0 1 0 7.744',
      'M22 21v-2a4 4 0 0 0-3-3.87',
      'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    ],
  },
];

export const experiencia = [
  {
    onde: 'Câmara Municipal de Castilho',
    ano: '2026',
    funcao: 'Estagiária no setor jurídico',
    periodo: 'desde fevereiro de 2026',
    feitos: [
      'Acompanho projetos de lei, requerimentos e indicações.',
      'Pesquiso legislação, jurisprudência e doutrina.',
      'Auxilio na redação e revisão de ofícios e documentos administrativos.',
      'Apoio as sessões plenárias e as comissões.',
    ],
  },
  {
    onde: 'Tribunal de Justiça de São Paulo',
    ano: '2024/25',
    funcao: 'Estagiária na Vara do Juizado Especial Cível e Criminal de Andradina',
    periodo: 'maio de 2024 a setembro de 2025',
    feitos: [
      'Atuei em gabinete, nas rotinas processuais cíveis.',
      'Expedi mandados de intimação, ofícios e comunicações de decisões.',
      'Elaborei petições iniciais de balcão e atendi o público.',
      'Digitalizei autos físicos e recategorizei as peças para o meio eletrônico.',
      'Participei de audiências.',
    ],
  },
  {
    onde: 'Digital Informática',
    ano: '2024',
    funcao: 'Estagiária em Direito Administrativo e licitações',
    periodo: 'fevereiro a abril de 2024',
    feitos: ['Atuei em demandas de licitação.', 'Apoiei a elaboração de contratos e peças processuais.'],
  },
];

/** Trechos fictícios, escritos para o jogo. */
export const pecas = [
  {
    classe: 'Petição inicial',
    trecho: 'A autora comprou uma geladeira que parou de funcionar na primeira semana. A loja não trocou o produto. Ela pede a devolução do valor pago.',
    explica: 'Conta os fatos e termina com um pedido. É ela que abre o processo.',
  },
  {
    classe: 'Mandado de intimação',
    trecho: 'Deverá o oficial de justiça intimar a parte ré, no endereço abaixo, para comparecer à audiência designada.',
    explica: 'É a ordem para que o oficial de justiça comunique alguém de um ato do processo.',
  },
  {
    classe: 'Ofício',
    trecho: 'Solicito a Vossa Senhoria que informe a este juízo o endereço atualizado do réu constante em seus cadastros.',
    explica: 'É a comunicação do juízo com outro órgão ou empresa, aqui para pedir uma informação.',
  },
  {
    classe: 'Termo de audiência',
    trecho: 'Aberta a audiência, presentes as partes, foi celebrado acordo para pagamento em três parcelas.',
    explica: 'Registra quem esteve presente e o que aconteceu na audiência.',
  },
];
export const categorias = ['Ofício', 'Sentença', 'Petição inicial', 'Termo de audiência', 'Mandado de intimação'];

export const areas = ['Direito Civil e Processo Civil', 'Família e Sucessões', 'Direito Administrativo e licitações', 'Direito Digital'];
export const certificados = [
  'Argumentação Jurídica',
  'Negociação e Proteção do Patrimônio',
  'Promoção e Defesa dos Direitos Humanos',
  'IX Semana Acadêmica Nacional das Ciências Jurídicas',
  'SEPESQI@ Wyden',
];
