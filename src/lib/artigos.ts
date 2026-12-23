// Funções de apoio para a coleção de artigos.
import { getCollection, type CollectionEntry } from 'astro:content';
import { areas } from '../data/areas';
import { team } from '../data/equipe';
import { categorias } from '../data/categorias';

export type Artigo = CollectionEntry<'artigos'>;

export const ARTIGOS_BASE = '/conteudos';
export const POR_PAGINA = 9;

/** Artigos publicados, do mais recente para o mais antigo. Rascunhos só aparecem em dev. */
export async function getArtigos(): Promise<Artigo[]> {
  const todos = await getCollection('artigos', ({ data }) => import.meta.env.DEV || !data.rascunho);
  return todos.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const artigoUrl = (a: Artigo) => `${ARTIGOS_BASE}/${a.data.categoria}/${a.id}`;
export const categoriaUrl = (slug: string) => `${ARTIGOS_BASE}/${slug}`;
export const getCategoria = (slug: string) => categorias.find((c) => c.slug === slug);
export const areaUrl = (slug: string) => `${ARTIGOS_BASE}/area/${slug}`;
export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
export const getAutor = (slug?: string) => (slug ? team.find((p) => p.slug === slug) : undefined);

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
/** 18 dez 2024 — mesmo formato usado no restante do site. */
export function formatData(d: Date): string {
  return `${String(d.getUTCDate()).padStart(2, '0')} ${MESES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** Tempo de leitura estimado em minutos (≈200 palavras/min). */
export function tempoLeitura(texto = ''): number {
  const palavras = texto.replace(/[#>*_`\-\[\]()!]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palavras / 200));
}

/** Divide uma lista em páginas. A 1ª fica em `base`, as demais em `base/pagina/N`. */
export function paginar<T>(lista: T[], base: string) {
  const total = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
  const url = (n: number) => (n === 1 ? base : `${base}/pagina/${n}`);
  return Array.from({ length: total }, (_, i) => {
    const atual = i + 1;
    return {
      itens: lista.slice(i * POR_PAGINA, atual * POR_PAGINA),
      pagina: { atual, total, anterior: atual > 1 ? url(atual - 1) : undefined, proxima: atual < total ? url(atual + 1) : undefined },
    };
  });
}
export type Pagina = ReturnType<typeof paginar>[number]['pagina'];
