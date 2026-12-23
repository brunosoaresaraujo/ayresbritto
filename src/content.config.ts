// Coleções de conteúdo do site. Documentação: https://docs.astro.build/en/guides/content-collections/
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { areas } from './data/areas';
import { team } from './data/equipe';
import { categorias } from './data/categorias';

const areaSlugs = areas.map((a) => a.slug) as [string, ...string[]];
const categoriaSlugs = categorias.map((c) => c.slug) as [string, ...string[]];
const autorSlugs = team.map((p) => p.slug) as [string, ...string[]];

/* CONTEÚDOS — um arquivo .md por publicação em src/content/artigos/
   URL: /conteudos/<categoria>/<nome-do-arquivo>
   ex.: categoria noticias + stf-faixas-e-fios.md → /conteudos/noticias/stf-faixas-e-fios */
const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      resumo: z.string(),
      categoria: z.enum(categoriaSlugs),       // slug de src/data/categorias.ts
      area: z.enum(areaSlugs),                 // slug de src/data/areas.ts
      autor: z.enum(autorSlugs).optional(),    // slug de src/data/equipe.ts
      assinatura: z.string().optional(),       // texto livre, ex.: "Fulano e Beltrano" (coautores / autores de fora da equipe)
      capa: image().optional(),                // caminho relativo, ex.: ./capas/minha-capa.jpg
      capaAlt: z.string().optional(),
      destaque: z.boolean().default(false),    // selo "Destaque na imprensa"
      rascunho: z.boolean().default(false),    // true = aparece só no `astro dev`
    }),
});

export const collections = { artigos };
