import { existsSync } from 'node:fs';

/* ============================================================
   EQUIPE — dados dos advogados e do currículo exibido no modal
   Para cada advogado, preencha "cv" em pt / en / zh.
   Campos: resumo, trajetoria [{ano, cargo}], areas [..], formacao [{curso, inst}],
           instituicoes [..], inscricoes "texto"
   Sem "cv", o modal mostra "Currículo em atualização".
   Se faltar um idioma, o modal usa o conteúdo em pt.
   ============================================================ */

export const langs = ['pt', 'en', 'zh'] as const;
export type Lang = (typeof langs)[number];

export interface Curriculo {
  resumo?: string;
  trajetoria?: { ano: string; cargo: string }[];
  areas?: string[];
  formacao?: { curso: string; inst: string }[];
  instituicoes?: string[];
  inscricoes?: string;
}

export interface Advogado {
  slug: string;
  name: string;
  role: string;
  /** true = aparece também na seção Equipe da home */
  home?: boolean;
  nomeCompleto?: string;
  cv?: Partial<Record<Lang, Curriculo>>;
}

/** Rótulos do modal de currículo em cada idioma. */
export const curriculoUI: Record<Lang, Record<'bio' | 'traj' | 'areas' | 'form' | 'inst' | 'insc' | 'vazio' | 'ant' | 'prox' | 'fechar', string>> = {
  pt: { bio: 'Minibio', traj: 'Trajetória', areas: 'Áreas de especialização', form: 'Formação acadêmica', inst: 'Instituições e associações', insc: 'Inscrições profissionais', vazio: 'Currículo em atualização.', ant: 'Anterior', prox: 'Próximo', fechar: 'Fechar' },
  en: { bio: 'Short bio', traj: 'Career', areas: 'Areas of expertise', form: 'Education', inst: 'Institutions and associations', insc: 'Professional registrations', vazio: 'Profile coming soon.', ant: 'Previous', prox: 'Next', fechar: 'Close' },
  zh: { bio: '简介', traj: '职业经历', areas: '专业领域', form: '教育背景', inst: '机构与协会', insc: '执业登记', vazio: '简历更新中。', ant: '上一位', prox: '下一位', fechar: '关闭' },
};

/** Iniciais para o card quando ainda não há foto (ex.: "Júlia Sthefany da Silva" → "JS"). */
export const iniciais = (name: string) => {
  const w = name.split(/\s+/).filter((x) => x && !/^(d[aeo]s?)$/i.test(x));
  return ((w[0]?.[0] ?? '') + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase();
};

/** Foto = public/assets/img/equipe/<slug>.jpg. Sem o arquivo, o card mostra as iniciais. */
export const temFoto = (slug: string) => existsSync(`public/assets/img/equipe/${slug}.jpg`);

export const team: Advogado[] = [
  {
    slug: 'carlos-ayres-britto', home: true,
    name: 'Carlos Ayres Britto',
    role: 'Sócio fundador',
    nomeCompleto: 'Carlos Augusto Ayres de Freitas Britto',
    cv: {
      pt: {
        resumo: 'Professor, consultor jurídico e parecerista. Sócio fundador do escritório Ayres Britto Consultoria Jurídica e Advocacia.',
        formacao: [
          { curso: 'Bacharel em Direito', inst: 'Universidade Federal de Sergipe – UFS' },
          { curso: 'Pós-graduação em Direito Público e Privado', inst: 'Faculdade de Direito de Sergipe' },
          { curso: 'Mestre em Direito do Estado', inst: 'Pontifícia Universidade Católica de São Paulo – PUC/SP' },
          { curso: 'Doutor em Direito Constitucional', inst: 'Pontifícia Universidade Católica de São Paulo – PUC/SP' },
        ],
        trajetoria: [
          { ano: '2003 – 2012', cargo: 'Ministro do Supremo Tribunal Federal' },
          { ano: '2006 – 2010', cargo: 'Ministro do Tribunal Superior Eleitoral' },
          { ano: '2008 – 2010', cargo: 'Presidente do Tribunal Superior Eleitoral' },
          { ano: '2011 – 2012', cargo: 'Presidente do Conselho Nacional de Justiça' },
          { ano: '2012', cargo: 'Presidente do Supremo Tribunal Federal' },
        ],
        instituicoes: [
          'Academia Sergipana de Letras', 'Academia Brasiliense de Letras', 'Academia de Letras de Brasília',
          'Academia Brasileira de Letras Jurídicas', 'Presidente do Conselho Superior do Instituto Innovare',
        ],
        inscricoes: 'Seccional Sergipe nº 7.130 · Seccional Distrito Federal nº 40.040 · Seccional São Paulo nº 365.593',
      },
      en: {
        resumo: 'Professor, legal consultant and author of legal opinions. Founding partner of Ayres Britto Consultoria Jurídica e Advocacia.',
        formacao: [
          { curso: 'Bachelor of Laws', inst: 'Federal University of Sergipe – UFS' },
          { curso: 'Postgraduate degree in Public and Private Law', inst: 'Faculdade de Direito de Sergipe' },
          { curso: 'Master of State Law', inst: 'Pontifical Catholic University of São Paulo – PUC/SP' },
          { curso: 'Doctor of Constitutional Law', inst: 'Pontifical Catholic University of São Paulo – PUC/SP' },
        ],
        trajetoria: [
          { ano: '2003 – 2012', cargo: 'Justice of the Federal Supreme Court' },
          { ano: '2006 – 2010', cargo: 'Justice of the Superior Electoral Court' },
          { ano: '2008 – 2010', cargo: 'President of the Superior Electoral Court' },
          { ano: '2011 – 2012', cargo: 'President of the National Council of Justice' },
          { ano: '2012', cargo: 'Chief Justice of the Federal Supreme Court' },
        ],
        instituicoes: [
          'Academia Sergipana de Letras', 'Academia Brasiliense de Letras', 'Academia de Letras de Brasília',
          'Academia Brasileira de Letras Jurídicas', 'President of the Superior Council of the Innovare Institute',
        ],
        inscricoes: 'Sergipe Section No. 7.130 · Federal District Section No. 40.040 · São Paulo Section No. 365.593',
      },
      zh: {
        resumo: '教授、法律顾问及法律意见书撰写人。Ayres Britto Consultoria Jurídica e Advocacia 律所创始合伙人。',
        formacao: [
          { curso: '法学学士', inst: '塞尔希培联邦大学（UFS）' },
          { curso: '公法与私法研究生', inst: 'Faculdade de Direito de Sergipe' },
          { curso: '国家法硕士', inst: '圣保罗天主教大学（PUC/SP）' },
          { curso: '宪法学博士', inst: '圣保罗天主教大学（PUC/SP）' },
        ],
        trajetoria: [
          { ano: '2003 – 2012', cargo: '巴西联邦最高法院大法官' },
          { ano: '2006 – 2010', cargo: '巴西高等选举法院法官' },
          { ano: '2008 – 2010', cargo: '巴西高等选举法院院长' },
          { ano: '2011 – 2012', cargo: '巴西国家司法委员会主席' },
          { ano: '2012', cargo: '巴西联邦最高法院院长' },
        ],
        instituicoes: [
          'Academia Sergipana de Letras', 'Academia Brasiliense de Letras', 'Academia de Letras de Brasília',
          'Academia Brasileira de Letras Jurídicas', 'Instituto Innovare 高级理事会主席',
        ],
        inscricoes: '塞尔希培州分会 第 7.130 号 · 联邦区分会 第 40.040 号 · 圣保罗州分会 第 365.593 号',
      },
    },
  },
  {
    slug: 'adriele-ayres-britto', home: true,
    name: 'Adriele Ayres Britto',
    role: 'Sócia administradora',
    nomeCompleto: 'Adriele Pinheiro Reis Ayres de Britto',
    cv: {
      pt: {
        resumo: 'Advogada atuante desde 2006, palestrante e pesquisadora. Sócia cofundadora do escritório Ayres Britto Consultoria Jurídica e Advocacia, em Brasília e São Paulo.',
        trajetoria: [
          { ano: 'Desde 2006', cargo: 'Advocacia com patrocínio de causas perante o STF, STJ, TSE e TRFs' },
          { ano: 'Atual', cargo: 'Sócia cofundadora da Ayres Britto Consultoria Jurídica e Advocacia' },
        ],
        areas: ['Tecnologia da Inovação', 'Internet e Jurisdição', 'Governança da Internet', 'Direito Público', 'Direito Constitucional', 'Direito Digital'],
        formacao: [
          { curso: 'Bacharel em Direito (2006)', inst: 'Centro Universitário de Brasília – UniCeub' },
          { curso: 'Aluna especial do Mestrado em Direito', inst: 'Centro Universitário de Brasília – UniCeub' },
        ],
        instituicoes: [
          'Membro do Centro Brasileiro de Estudos Constitucionais – CBEC (UniCeub)',
          'Pesquisadora no projeto “Internet & Jurisdiction Policy Network”',
          'Membro do Instituto dos Advogados do Distrito Federal – IADF',
          'Cofundadora do “Elas Pedem Vista”, associação de advogadas de Brasília',
        ],
        inscricoes: 'Seccional Distrito Federal nº 23.490 · Seccional São Paulo nº 423.372',
      },
      en: {
        resumo: 'Practicing lawyer since 2006, speaker and researcher. Co-founding partner of Ayres Britto Consultoria Jurídica e Advocacia, in Brasília and São Paulo.',
        trajetoria: [
          { ano: 'Since 2006', cargo: 'Litigation before the STF, STJ, TSE and Federal Regional Courts' },
          { ano: 'Current', cargo: 'Co-founding partner of Ayres Britto Consultoria Jurídica e Advocacia' },
        ],
        areas: ['Innovation Technology', 'Internet and Jurisdiction', 'Internet Governance', 'Public Law', 'Constitutional Law', 'Digital Law'],
        formacao: [
          { curso: 'Bachelor of Laws (2006)', inst: 'University Center of Brasília – UniCeub' },
          { curso: 'Special student, Master of Laws program', inst: 'University Center of Brasília – UniCeub' },
        ],
        instituicoes: [
          'Member of the Brazilian Center for Constitutional Studies – CBEC (UniCeub)',
          'Researcher at the “Internet & Jurisdiction Policy Network” project',
          'Member of the Institute of Lawyers of the Federal District – IADF',
          'Co-founder of “Elas Pedem Vista”, an association of women lawyers in Brasília',
        ],
        inscricoes: 'Federal District Section No. 23.490 · São Paulo Section No. 423.372',
      },
      zh: {
        resumo: '自2006年起执业，演讲人、研究员。Ayres Britto Consultoria Jurídica e Advocacia 律所联合创始合伙人，立足巴西利亚与圣保罗。',
        trajetoria: [
          { ano: '2006年至今', cargo: '在联邦最高法院（STF）、高等法院（STJ）、高等选举法院（TSE）及联邦地区法院代理诉讼' },
          { ano: '现任', cargo: 'Ayres Britto Consultoria Jurídica e Advocacia 联合创始合伙人' },
        ],
        areas: ['创新技术', '互联网与司法管辖', '互联网治理', '公法', '宪法', '数字法'],
        formacao: [
          { curso: '法学学士（2006）', inst: '巴西利亚大学中心（UniCeub）' },
          { curso: '法学硕士课程特别学员', inst: '巴西利亚大学中心（UniCeub）' },
        ],
        instituicoes: [
          '巴西宪法研究中心（CBEC，UniCeub）成员',
          '“Internet & Jurisdiction Policy Network”项目研究员',
          '联邦区律师协会（IADF）成员',
          '巴西利亚女律师协会“Elas Pedem Vista”联合创始人',
        ],
        inscricoes: '联邦区分会 第 23.490 号 · 圣保罗州分会 第 423.372 号',
      },
    },
  },
  {
    "slug": "nara-ayres-britto",
    "home": true,
    "name": "Nara Ayres Britto",
    "role": "Sócia administradora",
    "nomeCompleto": "Nara Pinheiro Reis Ayres de Britto",
    "cv": {
      "pt": {
        "resumo": "Sócia do escritório, com doutorado em andamento e atuação acadêmica e na OAB/DF.",
        "trajetoria": [
          {
            "ano": "2025",
            "cargo": "Coordenadora da graduação do IBMEC Brasília"
          },
          {
            "ano": "2020 – 2023",
            "cargo": "Professora de pós-graduação lato sensu no UniCEUB"
          },
          {
            "ano": "Atuação",
            "cargo": "Professora de graduação no IBMEC"
          }
        ],
        "formacao": [
          {
            "curso": "Doutorado em Políticas Públicas, Constituição e Organização do Estado (em andamento)",
            "inst": "UniCEUB"
          },
          {
            "curso": "Doutorado",
            "inst": "Universidade de Salamanca – USAL"
          },
          {
            "curso": "Mestrado em Direito (Ciências Jurídicas)",
            "inst": "Universidade Autónoma de Lisboa – UAL"
          },
          {
            "curso": "Pós-graduação em Processo Civil",
            "inst": "Universidade Presbiteriana Mackenzie – UPM"
          },
          {
            "curso": "Bacharel em Direito",
            "inst": "UniCEUB"
          }
        ],
        "instituicoes": [
          "Instituto dos Advogados do Brasil – IAB",
          "Conselheira Fiscal do IADF (2024/2027)",
          "Presidente do Instituto Empoderar (2026/2028)",
          "Conselheira Titular da OAB/DF (2025/2028)",
          "Consultora do Instituto Innovare"
        ]
      }
    }
  },
  {
    "slug": "bryan-de-jongh",
    "home": true,
    "name": "Bryan de Jongh",
    "role": "Sócio administrador",
    "nomeCompleto": "Bryan de Jongh Martins",
    "cv": {
      "pt": {
        "resumo": "Advogado e produtor de eventos, com foco em Direito Constitucional e atuação institucional e cultural.",
        "trajetoria": [
          {
            "ano": "Atuação",
            "cargo": "Autor de obras acadêmicas nacionais e internacionais"
          },
          {
            "ano": "Atuação",
            "cargo": "Produtor de eventos, reconhecido como Ente e Agente Cultural pelo Ministério da Cultura"
          },
          {
            "ano": "Atuação",
            "cargo": "Consultoria imobiliária e de construção civil"
          }
        ],
        "formacao": [
          {
            "curso": "Mestrado em Direito Constitucional (em andamento)",
            "inst": "IDP"
          },
          {
            "curso": "Pós-graduação em Prática Processual nos Tribunais (em andamento)",
            "inst": "UniCEUB"
          },
          {
            "curso": "Bacharel em Direito",
            "inst": "UniCEUB"
          }
        ],
        "instituicoes": [
          "Diretor Institucional do Instituto Victor Nunes Leal – IVNL",
          "Consultor do Instituto Innovare",
          "Conselheiro do Conselho Consultivo do Complexo Hoteleiro de Brasília"
        ]
      }
    }
  },
  {
    "slug": "orlando-maia-neto",
    "home": true,
    "name": "Orlando Maia Neto",
    "role": "Sócio",
    "nomeCompleto": "Orlando Magalhães Maia Neto",
    "cv": {
      "pt": {
        "resumo": "Sócio do escritório, com mestrado em Direito Constitucional.",
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade de São Paulo – USP"
          },
          {
            "curso": "Mestre em Direito Constitucional",
            "inst": "IDP"
          }
        ],
        "inscricoes": "Seccional São Paulo nº 332.498 · Seccional Distrito Federal nº 46.096"
      }
    }
  },
  {
    "slug": "alexander-andrade-leite",
    "home": true,
    "name": "Alexander Andrade Leite",
    "role": "Sócio",
    "cv": {
      "pt": {
        "resumo": "Advogado tributarista, com experiência no Tribunal Administrativo de Recursos Fiscais do Distrito Federal.",
        "trajetoria": [
          {
            "ano": "Atuação",
            "cargo": "Conselheiro e Vice-Presidente do Tribunal Administrativo de Recursos Fiscais do DF"
          }
        ],
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Centro de Ensino Superior do Amapá"
          },
          {
            "curso": "Especialização em Direito Tributário",
            "inst": "Instituto Brasiliense de Direito Público"
          },
          {
            "curso": "Certificação Internacional em Comércio Exterior",
            "inst": "Anderson National College (Canadá)"
          }
        ],
        "instituicoes": [
          "Membro da Comissão de Direito Tributário da OAB/DF"
        ],
        "inscricoes": "Seccional Distrito Federal nº 29.136"
      }
    }
  },
  {
    "slug": "samuel-mezzalira",
    "home": true,
    "name": "Samuel Mezzalira",
    "role": "Sócio",
    "cv": {
      "pt": {
        "resumo": "Advogado com mestrado em Direito Civil e autoria de comentários jurídicos.",
        "trajetoria": [
          {
            "ano": "Atuação",
            "cargo": "Coautor e organizador de comentários ao Código Civil"
          },
          {
            "ano": "Atuação",
            "cargo": "Coautor de comentários à Lei de Recuperação e Falência"
          }
        ],
        "formacao": [
          {
            "curso": "Bacharel em Direito (2006)",
            "inst": "Universidade de São Paulo – USP"
          },
          {
            "curso": "Especialização em Direito e Agronegócio (2008)",
            "inst": "FGV Law"
          },
          {
            "curso": "Mestre em Direito Civil",
            "inst": "Universidade de São Paulo – USP"
          }
        ],
        "inscricoes": "Seccional São Paulo nº 257.984"
      }
    }
  },
  {
    "slug": "desyree-tavares",
    "home": true,
    "name": "Desyreé Tavares",
    "role": "Sócia coordenadora",
    "cv": {
      "pt": {
        "resumo": "Sócia-coordenadora do escritório, com formação em gestão de escritórios de advocacia.",
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Faculdade Processus"
          },
          {
            "curso": "MBA em Legal Operations e Gestão de Escritórios de Advocacia (em andamento)",
            "inst": "IDP"
          }
        ],
        "inscricoes": "Seccional Distrito Federal nº 62.942"
      }
    }
  },
  {
    "slug": "airana-morais",
    "name": "Airana Morais",
    "role": "Advogada",
    "nomeCompleto": "Airana Avohay Nascimento de Morais",
    "cv": {
      "pt": {
        "resumo": "Advogada com pós-graduação em andamento em Direito Processual Civil.",
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade de Brasília – UnB"
          },
          {
            "curso": "Pós-graduação em Direito Processual Civil (em andamento)",
            "inst": "IDP"
          }
        ],
        "inscricoes": "Seccional Distrito Federal nº 77.204"
      }
    }
  },
  {
    "slug": "claudio-barbosa",
    "name": "Cláudio Barbosa",
    "role": "Advogado",
    "nomeCompleto": "Cláudio de Azevedo Barbosa",
    "cv": {
      "pt": {
        "resumo": "Advogado do Senado Federal, com mestrado em andamento em Direito Processual Civil e atuação na OAB/DF.",
        "trajetoria": [
          {
            "ano": "Atuação",
            "cargo": "Advogado do Senado Federal"
          },
          {
            "ano": "Atuação",
            "cargo": "Presidente da Comissão de Advocacia Pública do Poder Legislativo da OAB/DF"
          }
        ],
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade de Brasília – UnB"
          },
          {
            "curso": "Mestrado em Direito Processual Civil (em andamento)",
            "inst": "Universidade de São Paulo – USP"
          },
          {
            "curso": "Aluno especial do Programa de Pós-Graduação em Direito",
            "inst": "Universidade de Brasília – UnB"
          }
        ],
        "instituicoes": [
          "Grupo de Pesquisa Trabalho, Constituição e Cidadania (UnB–CNPq)"
        ],
        "inscricoes": "Seccional Distrito Federal nº 64339 · Seccional São Paulo nº 536218"
      }
    }
  },
  {
    "slug": "diogo-leite",
    "name": "Diogo Leite",
    "role": "Advogado",
    "nomeCompleto": "Diogo Lopes de Barbosa Leite",
    "cv": {
      "pt": {
        "resumo": "Procurador do Município do Rio de Janeiro e advogado do escritório, com mestrado em Direito Público.",
        "trajetoria": [
          {
            "ano": "Atuação",
            "cargo": "Procurador do Município do Rio de Janeiro"
          }
        ],
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade do Estado do Rio de Janeiro – UERJ"
          },
          {
            "curso": "Mestre em Direito Público",
            "inst": "Universidade do Estado do Rio de Janeiro – UERJ"
          }
        ],
        "inscricoes": "Seccional Rio de Janeiro nº 168.945"
      }
    }
  },
  {
    "slug": "giordano-barros",
    "name": "Giordano Barros",
    "role": "Advogado",
    "nomeCompleto": "Giordano Bruno Vieira de Barros",
    "cv": {
      "pt": {
        "resumo": "Advogado com formação em Direito Tributário e MBAs, com experiência em assessorias jurídicas do STF e da PGR.",
        "trajetoria": [
          {
            "ano": "Atuação",
            "cargo": "Assessor jurídico da Assessoria de Precedentes Qualificados junto ao STF"
          },
          {
            "ano": "Atuação",
            "cargo": "Assessor jurídico da Assessoria Jurídica Cível no Gabinete do Procurador-Geral da República"
          }
        ],
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "UniCEUB"
          },
          {
            "curso": "Especialização em Direito Tributário",
            "inst": "Universidade Católica de Brasília – UCB"
          },
          {
            "curso": "MBA em Direito da Economia e da Empresa",
            "inst": "FGV"
          },
          {
            "curso": "MBA em Gestão de Negócios",
            "inst": "Ibmec"
          }
        ],
        "inscricoes": "Seccional Distrito Federal nº 23.433"
      }
    }
  },
  {
    "slug": "helena-cavalcante",
    "name": "Helena Cavalcante",
    "role": "Advogada",
    "nomeCompleto": "Helena Veras Menezes Cavalcante",
    "cv": {
      "pt": {
        "resumo": "Advogada com pós-graduação em andamento em Direito Constitucional.",
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade de Brasília – UnB"
          },
          {
            "curso": "Pós-graduação em Direito Constitucional (em andamento)",
            "inst": "IDP"
          }
        ],
        "inscricoes": "Seccional Distrito Federal nº 77.214"
      }
    }
  },
  {
    "slug": "joao-paulo-almeida",
    "name": "João Paulo Almeida",
    "role": "Advogado",
    "nomeCompleto": "João Paulo Gomes Almeida",
    "cv": {
      "pt": {
        "resumo": "Advogado com pós-graduações em Direito Público e formação em andamento em gestão de escritórios.",
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "UNIP"
          },
          {
            "curso": "Pós-graduação em Direito Público",
            "inst": "Instituto Processus"
          },
          {
            "curso": "Pós-graduação (em andamento)",
            "inst": "IBET"
          },
          {
            "curso": "MBA em Legal Operations e Gestão de Escritórios (em andamento)",
            "inst": "IDP"
          }
        ],
        "inscricoes": "Seccional Distrito Federal nº 37.155"
      }
    }
  },
  {
    "slug": "jose-luiz-damiani",
    "name": "José Luiz Damiani",
    "role": "Advogado",
    "nomeCompleto": "José Luiz Rossi Damiani",
    "cv": {
      "pt": {
        "resumo": "Advogado com formação em Filosofia e Direito, atuante na defesa do consumidor.",
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "PUC-SP"
          },
          {
            "curso": "Bacharel em Filosofia",
            "inst": "Universidade de São Paulo – USP"
          },
          {
            "curso": "Especialização em Direito Empresarial",
            "inst": "FGV-SP"
          },
          {
            "curso": "Especialização em Direito Contratual",
            "inst": "PUC-SP"
          }
        ],
        "instituicoes": [
          "Membro efetivo da Comissão Permanente de Defesa do Consumidor da OAB/SP"
        ],
        "inscricoes": "Seccional São Paulo nº 468.593"
      }
    }
  },
  {
    "slug": "julia-sthefany",
    "name": "Júlia Sthefany da Silva",
    "role": "Advogada",
    "cv": {
      "pt": {
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade Católica de Brasília – UCB"
          },
          {
            "curso": "Pós-graduação em Direito Processual Civil (em andamento)",
            "inst": "IDP"
          }
        ]
      }
    }
  },
  {
    "slug": "julyane-moreira",
    "name": "Julyane Moreira",
    "role": "Advogada",
    "nomeCompleto": "Julyane Lopes Moreira",
    "cv": {
      "pt": {
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade de Brasília – UnB"
          }
        ],
        "inscricoes": "Seccional Distrito Federal nº 85.959"
      }
    }
  },
  {
    "slug": "luis-fernando-portela",
    "name": "Luis Fernando Portela",
    "role": "Advogado",
    "nomeCompleto": "Luis Fernando Portela dos Santos",
    "cv": {
      "pt": {
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade de São Paulo – USP"
          }
        ],
        "inscricoes": "Seccional São Paulo nº 527.356"
      }
    }
  },
  {
    "slug": "marcella-stamato",
    "name": "Marcella Stamato",
    "role": "Advogada",
    "nomeCompleto": "Marcella Stamato Marçal",
    "cv": {
      "pt": {
        "resumo": "Advogada de direito privado, com foco em contratos empresariais, disputas societárias e propriedade industrial.",
        "areas": [
          "Contratos empresariais",
          "Disputas societárias",
          "Propriedade industrial",
          "Tecnologia",
          "Construção civil",
          "Reestruturação e insolvência"
        ],
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "PUC-SP"
          }
        ],
        "instituicoes": [
          "Membro da Comissão de Novos Advogados do Instituto dos Advogados de São Paulo – IASP"
        ],
        "inscricoes": "Seccional São Paulo nº 511.038"
      }
    }
  },
  {
    "slug": "roberta-alexandre",
    "name": "Roberta Alexandre",
    "role": "Advogada",
    "nomeCompleto": "Roberta Nayara Pereira Alexandre",
    "cv": {
      "pt": {
        "resumo": "Advogada de Direito Público, com atuação em Tribunais Superiores e pesquisa em regulação.",
        "trajetoria": [
          {
            "ano": "Há 7 anos",
            "cargo": "Atuação em Direito Público e em Tribunais Superiores"
          }
        ],
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade Católica de Brasília – UCB"
          },
          {
            "curso": "Pós-graduação em Direito Civil e Processo Civil",
            "inst": "ESMA/DF"
          },
          {
            "curso": "Pós-graduação em Direito Administrativo (em andamento)",
            "inst": "PUC Minas"
          },
          {
            "curso": "Disciplinas em Teorias Jurídicas da Regulação e Estado e Regulação",
            "inst": "Universidade de Brasília – UnB"
          }
        ],
        "instituicoes": [
          "Grupo de Pesquisa Igualdade, Diversidade, Democracia e Tributação (UCB)"
        ],
        "inscricoes": "Seccional Distrito Federal nº 59.906 · Seccional Minas Gerais nº 249.606"
      }
    }
  },
  {
    "slug": "rodrigo-araujo",
    "name": "Rodrigo Araújo",
    "role": "Advogado",
    "nomeCompleto": "Rodrigo Barbosa Araújo",
    "cv": {
      "pt": {
        "resumo": "Advogado com mestrado em andamento em Processo Constitucional.",
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade Católica de Brasília – UCB"
          },
          {
            "curso": "Mestrado em Direito, ênfase em Processo Constitucional (em andamento)",
            "inst": "Universidade de Brasília – UnB"
          }
        ],
        "inscricoes": "Seccional Distrito Federal nº 65.206"
      }
    }
  },
  {
    "slug": "thaina-teixeira",
    "name": "Thainá Teixeira",
    "role": "Advogada",
    "nomeCompleto": "Thainá Alves Teixeira",
    "cv": {
      "pt": {
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Chrisfapi"
          }
        ],
        "inscricoes": "Seccional Distrito Federal nº 78.476"
      }
    }
  },
  {
    "slug": "tulio-dal-poz",
    "name": "Túlio Dal Poz",
    "role": "Advogado",
    "nomeCompleto": "Túlio Gonzalez Dal Poz",
    "cv": {
      "pt": {
        "resumo": "Advogado com especializações em Direito do Agronegócio e Garantias Contratuais, e mestrado em andamento em Direito Processual Civil.",
        "formacao": [
          {
            "curso": "Bacharel em Direito",
            "inst": "Universidade de São Paulo – USP"
          },
          {
            "curso": "Especialização em Direito do Agronegócio e Garantias Contratuais",
            "inst": "Insper"
          },
          {
            "curso": "LL.M. em Direito Tributário",
            "inst": "Insper"
          },
          {
            "curso": "Mestrado em Direito Processual Civil (em andamento)",
            "inst": "Universidade de São Paulo – USP"
          }
        ],
        "inscricoes": "Seccional São Paulo nº 422.845"
      }
    }
  },
];
