export const company = {
  name: 'Coopstar Express',
  tagline: 'Entregas rápidas e seguras em São Paulo — 24h por dia',
  description:
    'Mais de 9 anos conectando sua empresa à cidade com agilidade, segurança e atendimento 24 horas.',
  phoneDisplay: '(11) 5052-3563',
  phoneAltDisplay: '(11) 5051-4442',
  phoneTel: '+551150523563',
  whatsapp: '551150523563',
  email: 'coopstar_express@hotmail.com',
  emailContact: 'contato@coopstarexpress.com.br',
  address: {
    street: 'Av. Jurucê, 898',
    neighborhood: 'Moema',
    city: 'São Paulo',
    state: 'SP',
    zip: '04080-013',
    country: 'BR',
  },
  hours: '24 horas — Segunda a Segunda',
  schedule: 'Agendamento com hora marcada',
  since: 2015,
} as const;

export const navLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#processo', label: 'Como funciona' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contato', label: 'Contato' },
] as const;

export const stats = [
  { value: 9, suffix: '+', label: 'anos de experiência' },
  { value: 24, suffix: 'h', label: 'atendimento diário' },
  { value: 100, suffix: '%', label: 'cobertura SP capital' },
  { value: 500, suffix: '+', label: 'empresas atendidas' },
] as const;

export const services = [
  {
    id: 'moto-frete',
    title: 'Serviços de Moto Frete',
    description:
      'Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade, incluindo serviços bancários, cartórios e despachos e retiradas em aeroportos.',
    icon: 'Bike',
    image: '/images/site/img1.webp',
    imageAlt: 'Motociclista realizando uma entrega rápida em São Paulo',
    highlights: ['Documentos', 'Pequenos volumes', 'Aeroportos'],
  },
  {
    id: 'delivery',
    title: 'Delivery Empresarial',
    description:
      'Para empresas com alto volume de documentos ou encomendas leves. Implantamos um serviço de delivery com o melhor custo-benefício: farmácias, pizzarias, restaurantes, autopeças e mais.',
    icon: 'PackageCheck',
    image: '/images/site/img2.webp',
    imageAlt: 'Volumes e encomendas prontos para o serviço de delivery empresarial',
    highlights: ['Alto volume', 'Custo-benefício', 'Implantação'],
  },
  {
    id: 'fora-da-capital',
    title: 'Fora da Capital',
    description:
      'Confira nossa tabela de preços para serviços com origem ou destino fora da capital. Atendimento para Grande São Paulo e rotas interestaduais selecionadas.',
    icon: 'MapPin',
    image: '/images/site/img3.webp',
    imageAlt: 'Mapa de rotas para entregas fora da capital de São Paulo',
    highlights: ['Grande SP', 'Tabela própria', 'Rotas sob consulta'],
  },
] as const;

export const processSteps = [
  {
    step: 1,
    title: 'Solicite sua coleta',
    description:
      'Preencha o formulário, envie um e-mail ou nos chame no telefone. Conte o que precisa, onde e quando.',
    icon: 'MessageSquareText',
  },
  {
    step: 2,
    title: 'Coletamos no local',
    description:
      'Um de nossos motociclistas especializados vai até o endereço informado para fazer a coleta com segurança.',
    icon: 'PackageOpen',
  },
  {
    step: 3,
    title: 'Entregamos com agilidade',
    description:
      'Documentos e volumes são entregues no destino no menor tempo possível, com rotas otimizadas.',
    icon: 'Bike',
  },
  {
    step: 4,
    title: 'Confirmação da entrega',
    description:
      'Você recebe a confirmação da entrega realizada, com nome do recebedor, horário e local exato.',
    icon: 'CheckCircle2',
  },
] as const;

export const faq = [
  {
    question: 'Qual o prazo médio de entrega?',
    answer:
      'Para coletas e entregas dentro da capital de São Paulo, o prazo médio é de 30 a 90 minutos, dependendo da região e do trânsito. Para rotas com hora marcada, o motociclista chega no horário combinado.',
  },
  {
    question: 'Vocês atendem quais regiões?',
    answer:
      'Atendemos toda a cidade de São Paulo (capital) e Grande São Paulo. Para outras localidades, consulte nossa tabela de preços — temos rotas para diversas cidades do estado.',
  },
  {
    question: 'Como funciona o agendamento?',
    answer:
      'Você pode solicitar pelo formulário deste site, por telefone ou e-mail. Informe origem, destino, tipo de carga e horário desejado. Confirmamos o agendamento em minutos.',
  },
  {
    question: 'Como é calculado o valor?',
    answer:
      'O valor depende da distância, do tipo de carga e do prazo. Trabalhamos com tabela própria transparente — solicite um orçamento sem compromisso.',
  },
  {
    question: 'Possuem seguro para as mercadorias?',
    answer:
      'Sim. Toda coleta conta com seguro de carga. Para volumes de alto valor, oferecemos cobertura adicional mediante contratação prévia.',
  },
  {
    question: 'Atendem 24 horas mesmo?',
    answer:
      'Sim, funcionamos 24 horas por dia, sete dias por semana, inclusive feriados, sempre com hora marcada.',
  },
] as const;

export const about = {
  title: 'Quem somos',
  subtitle: 'Tradição, agilidade e confiança em cada entrega.',
  paragraphs: [
    'A Coopstar Express é uma empresa especializada no serviço de entregas e coletas, com mais de nove anos de atuação no mercado.',
    'Oferecemos ótimos serviços e desempenhamos uma função importante para nossos clientes: agilizar os mais diversos serviços, tornando-nos uma empresa de destaque neste segmento.',
    'Atendemos em São Paulo (Capital) e Grande São Paulo com uma equipe especializada para suprir a necessidade e garantir o êxito de sua empresa. Funcionamos 24 horas, de segunda a segunda, com agendamento por hora marcada.',
  ],
  bullets: [
    'Atendimento personalizado para empresas',
    'Equipe uniformizada e identificada',
    'Roteirização inteligente e otimizada',
    'Confirmação de entrega registrada',
  ],
};

export const modalities = [
  {
    title: 'Motoboy Avulso (Sob Demanda)',
    description: 'Solicitações imediatas ou programadas para coletas e entregas pontuais de documentos, pequenos volumes, exames ou malotes. Perfeito para o fluxo dinâmico do dia a dia.',
    features: ['Atendimento rápido 24h', 'Solicitação sem burocracia', 'Acompanhamento digital da entrega']
  },
  {
    title: 'Motoboy Fixo Dedicado (Contrato)',
    description: 'Terceirização completa de profissionais registrados e qualificados para atuar sob o comando direto de sua empresa por período integral ou meio período. Segurança jurídica e operacional total.',
    features: ['Garantia de substituição em caso de falta', 'Redução de custos operacionais e trabalhistas', 'Profissionais uniformizados e com Condumoto']
  },
  {
    title: 'Rotas Programadas e Malotes',
    description: 'Estruturação de rotas fixas em dias e horários predefinidos para recolhimento e entrega de malotes, documentos bancários, contábeis ou distribuição de encomendas leves.',
    features: ['Otimização de custos por rota', 'Planejamento logístico antecipado', 'Protocolo seguro de recebimento']
  }
] as const;

export const coverage = {
  title: 'Área de Atuação',
  description: 'Com sede em Moema, cobrimos de forma estratégica toda a cidade de São Paulo e principais municípios da região metropolitana.',
  regions: [
    {
      name: 'São Paulo (Capital)',
      details: 'Atendimento prioritário nas Zonas Sul, Oeste, Centro, Leste e Norte. Cobrimos todos os principais polos corporativos, como Moema, Itaim Bibi, Vila Olímpia, Paulista, Pinheiros e Centro.'
    },
    {
      name: 'Grande São Paulo',
      details: 'Rotas diárias para municípios vizinhos como Guarulhos, Osasco, Barueri (incluindo Alphaville), Santo André, São Bernardo do Campo, São Caetano do Sul (Região do ABC) e Cotia.'
    },
    {
      name: 'Interior e Litoral (Rotas Especiais)',
      details: 'Serviços de transporte expresso com origem ou destino em cidades do interior do estado (como Campinas, Jundiaí, Sorocaba) e Baixada Santista (Santos, Guarujá), mediante agendamento.'
    }
  ]
} as const;

export const cargoRules = {
  title: 'Normas de Transporte e Cargas',
  subtitle: 'Saiba o que podemos transportar com segurança por moto-frete e quais são os limites de peso e volume.',
  limits: [
    { label: 'Dimensão Máxima', value: '40cm x 40cm x 40cm', desc: 'O volume deve caber integralmente dentro do baú padrão de moto-frete.' },
    { label: 'Peso Limite', value: 'Até 20 kg', desc: 'Capacidade máxima permitida por lei para garantir a estabilidade e segurança do condutor.' }
  ],
  allowed: [
    'Documentos, contratos e procurações',
    'Exames clínicos e diagnósticos médicos',
    'Medicamentos e itens farmacêuticos',
    'Pequenas peças e componentes de reposição',
    'Eletrônicos compactos e cartões de acesso',
    'Malotes intercompany e correspondências',
    'Chaves, brindes e convites em lote'
  ],
  prohibited: [
    'Dinheiro em espécie ou cheques ao portador',
    'Joias, metais e pedras preciosas',
    'Armas, munições ou explosivos',
    'Produtos químicos perigosos ou inflamáveis',
    'Animais vivos ou que exijam refrigeração especial',
    'Volumes que extrapolem o tamanho do baú'
  ]
} as const;

export const compliance = {
  title: 'Segurança Jurídica e Regularização',
  description: 'Contratar a Coopstar Express significa ter a tranquilidade de uma operação 100% regularizada perante as leis federais, estaduais e municipais.',
  items: [
    {
      title: 'Sem Vínculo Trabalhista (Compliance)',
      description: 'Como prestadora de serviços constituída, assumimos todas as responsabilidades fiscais, trabalhistas e previdenciárias de nossos entregadores, garantindo blindagem jurídica para sua empresa.'
    },
    {
      title: 'Profissionais Qualificados',
      description: 'Nossa equipe possui Condumoto ativo e passa por treinamentos periódicos de direção defensiva e atendimento corporativo.'
    },
    {
      title: 'Motos Licenciadas (Placa Vermelha)',
      description: 'Toda a nossa frota é composta por motocicletas regularizadas com a licença municipal de moto-frete (placa vermelha), em total conformidade com a legislação de São Paulo.'
    },
    {
      title: 'Carga Totalmente Segurada',
      description: 'Todas as entregas contam com cobertura de seguro de carga contra roubos, furtos ou sinistros durante o trânsito da encomenda.'
    }
  ]
} as const;
