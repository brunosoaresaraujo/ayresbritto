// Áreas de atuação — usadas na faixa da home e na página geral /areas-de-atuacao (âncora #slug).

export interface Area {
  slug: string;
  title: string;
  text: string;
}

export const areasBase = '/areas-de-atuacao';

export const areas: Area[] = [
  { slug: 'direito-constitucional', title: 'Direito Constitucional', text: 'Atuação nos tribunais superiores e consultoria em temas constitucionais.' },
  { slug: 'direito-digital-marcas-e-patentes', title: 'Direito Digital e Marcas e Patentes', text: 'Proteção de dados, tecnologia e proteção da propriedade intelectual.' },
  { slug: 'direito-privado', title: 'Direito Privado', text: 'Contratos, societário, responsabilidade civil e relações empresariais.' },
  { slug: 'direito-no-agronegocio', title: 'Direito no Agronegócio', text: 'Assessoria jurídica a toda a cadeia produtiva do agronegócio brasileiro.' },
  { slug: 'direito-ambiental', title: 'Direito Ambiental', text: 'Licenciamento, conformidade ambiental e defesa em processos ambientais.' },
  { slug: 'direito-tributario', title: 'Direito Tributário', text: 'Planejamento, contencioso tributário e governança de riscos fiscais.' },
  { slug: 'direito-administrativo', title: 'Direito Administrativo', text: 'Licitações, contratos públicos e relações com a administração pública.' },
  { slug: 'direito-regulatorio-e-concorrencial', title: 'Direito Regulatório e Concorrencial', text: 'Atuação perante agências reguladoras e autoridades de concorrência.' },
  { slug: 'mediacao-e-arbitragem', title: 'Mediação e Arbitragem', text: 'Representação em mediações, conciliações e procedimentos arbitrais.' },
  { slug: 'direito-trabalhista', title: 'Direito Trabalhista', text: 'Consultoria preventiva, relações sindicais e contencioso trabalhista.' },
];
