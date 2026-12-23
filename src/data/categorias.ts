// Categorias de conteúdo — aparecem no menu "Conteúdos" e viram /conteudos/<slug>.
// Para criar uma nova, adicione aqui (o slug é validado no content.config.ts).

export interface Categoria {
  slug: string;
  title: string;
  text: string;
}

export const categorias: Categoria[] = [
  { slug: 'artigos', title: 'Artigos', text: 'Artigos assinados pelos advogados do escritório sobre temas relevantes do Direito.' },
  { slug: 'noticias', title: 'Notícias', text: 'Decisões, julgamentos e destaques na imprensa com atuação do escritório.' },
  { slug: 'controle-de-constitucionalidade', title: 'Controle de constitucionalidade', text: 'Acompanhamento de ações de controle concentrado de constitucionalidade no STF.' },
];
