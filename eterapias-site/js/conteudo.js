/* =====================================================================
   CONTEÚDO DO SITE e-TERAPIAS
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para mudar textos,
   mural, programas, publicações, equipe e links. Não é preciso mexer
   no HTML.

   Regras rápidas:
   - Textos ficam entre aspas "assim". Se o texto tiver aspas dentro,
     use aspas curvas “assim”.
   - Cada item de uma lista fica entre { } e é separado por vírgula.
     Para adicionar um item, copie um bloco inteiro e troque os valores.
   - Link vazio ("") = ainda não temos o link. O site mostra "em breve"
     no lugar do botão, então nada quebra.
   - Itens com  pendente: true  aparecem com borda tracejada para
     lembrar que ainda são modelo. Apague essa linha quando o dado
     for real.
   ===================================================================== */

// Links usados em mais de um lugar: troque aqui e muda no site todo.
const LINKS = {
  linkLivro: "https://books.scielo.org/id/vrht8",
  email: "eterapias@uesc.br",
  instagram: "https://www.instagram.com/eterapiasuesc/",
  formInteresseEquipe: "",    // TODO: Google Forms de declaração de interesse (bolsa / participação no projeto)
  youtube: "https://www.youtube.com/@e-terapias-saudemental-ues5510"
};

const CONTEUDO = {

  /* ---------- Menu ----------
     principal: true -> aparece direto na barra do topo
     os demais ficam dentro do botão "Mais" (no celular, tudo aparece) */
  menu: [
    { texto: "Mural",          alvo: "#mural",       principal: true },
    { texto: "Letramento",     alvo: "#letramento",  principal: true },
    { texto: "Quem somos",     alvo: "#quem-somos",  principal: true },
    { texto: "Livro",          alvo: "#livro",       principal: true },
    { texto: "Publicações",    alvo: "#publicacoes", principal: true },
    { texto: "Participe",      alvo: "#participe",   principal: true },
    { texto: "Programas",      alvo: "#programas" },
    { texto: "Fotos",          alvo: "#galeria" },
    { texto: "Vídeos",         alvo: "#videos" },
    { texto: "Equipe",         alvo: "#equipe" },
    { texto: "Contato",        alvo: "#contato" }
  ],

  /* ---------- Topo da página ---------- */
  inicio: {
    selo: "Programa de extensão · UESC + UnB",
    titulo: "Integração, escuta e acolhimento",
    subtitulo: "Intervenções psicossociais gratuitas e on-line para promover saúde mental e bem-estar."
  },

  /* ---------- Mural: ofertas, atividades, eventos e novidades ----------
     tipo: "Oferta", "Atividade", "Evento", "Edital" ou "Novidade"
     O mais recente deve ficar em PRIMEIRO na lista.                      */
  mural: [
    {
      tipo: "Novidade",
      titulo: "Nosso livro está disponível!",
      data: "",
      descricao: "“Métodos de grupos terapêuticos on-line: e-terapias psicossociais” reúne a experiência dos grupos do programa.",
      imagem: "assets/img/capa-livro.jpg",
      textoLink: "Veja já!",
      link: LINKS.linkLivro
    },
    {
      tipo: "Oferta",
      titulo: "Terapia Comunitária com Mulheres",
      data: "",
      descricao: "Um espaço seguro de partilha e fortalecimento para mulheres. Conheça o programa.",
      imagem: "",
      textoLink: "Conhecer o programa",
      link: "#programas"
    },
    {
      tipo: "Edital",
      titulo: "Quer fazer parte da equipe?",
      data: "",
      descricao: "Estudantes e profissionais podem declarar interesse em bolsas ou em participar do projeto.",
      imagem: "",
      textoLink: "Saiba como participar",
      link: "#participe"
    },
    {
      tipo: "Evento",
      titulo: "[Nome do próximo evento]",
      data: "[dd/mm/aaaa]",
      descricao: "[Descrição curta: local ou formato, horário, como se inscrever.]",
      imagem: "",
      textoLink: "Saiba mais",
      link: "",
      pendente: true
    }
  ],

  /* ---------- Letramento em saúde mental (materiais de apoio) ----------
     tipo: "E-book", "Cartilha", "Vídeo", "Artigo" ou "Link útil"      */
  letramento: {
    texto: "Informação de qualidade também é cuidado. Reunimos aqui materiais para entender melhor a saúde mental e saber onde buscar ajuda.",
    itens: [
      {
        tipo: "E-book",
        titulo: "Métodos de grupos terapêuticos on-line",
        descricao: "Nosso livro, com os métodos usados nos grupos do programa.",
        link: LINKS.linkLivro
      },
      {
        tipo: "Link útil",
        titulo: "CVV – Centro de Valorização da Vida",
        descricao: "Apoio emocional gratuito, 24 horas, pelo telefone 188 ou por chat.",
        link: "https://cvv.org.br"
      },
      {
        tipo: "Cartilha",
        titulo: "[Nome da cartilha]",
        descricao: "[Ex.: o que é sofrimento psíquico e quando procurar ajuda.]",
        link: "",
        pendente: true
      },
      {
        tipo: "Cartilha",
        titulo: "[Onde buscar ajuda na rede pública]",
        descricao: "[Ex.: como funcionam o CAPS e a UBS na sua cidade.]",
        link: "",
        pendente: true
      }
    ]
  },

  /* ---------- Quem somos ---------- */
  quemSomos: {
    titulo: "Cuidado em saúde mental, onde você estiver",
    paragrafos: [
      "O e-Terapias é um programa de extensão universitária da Universidade Estadual de Santa Cruz (UESC), dedicado à promoção da saúde mental e do bem-estar por meio de intervenções psicossociais gratuitas, predominantemente on-line.",
      "Oferecemos modalidades voltadas a grupos específicos e também a toda a população. Integração, escuta e acolhimento esperam por você em todos os encontros conduzidos por nossos moderadores de grupos virtuais."
    ]
  },

  historia: {
    paragrafos: [
      "O e-Terapias foi idealizado em março de 2020, no início da pandemia de COVID-19, a partir de uma parceria entre a UESC e a Universidade de Brasília (UnB), com participação do Grupo de Trabalho em Saúde Mental do Núcleo de Saúde Coletiva.",
      "O programa teve origem no projeto de pesquisa-ação “Efetividade de e-terapias psicossociais no enfrentamento da pandemia da COVID-19”, que articulou intervenções remotas de apoio psicossocial para reduzir o sofrimento e o estresse do período de isolamento."
    ],

    /* Linha do tempo: um bloco por ano, com os destaques daquele ano.
       imagem: cartaz do evento (opcional). Clicar na imagem amplia.  */
    linhaDoTempo: [
      {
        ano: "2020",
        destaques: [
          { titulo: "I Encontro de Saúde Mental", data: "", detalhes: "Início do programa, durante a pandemia de COVID-19.", imagem: "" }
        ]
      },
      {
        ano: "2022",
        destaques: [
          {
            titulo: "Seminário Inovação em Saúde Mental: tendências das tecnologias digitais na produção e gestão do cuidado",
            data: "25 e 26/08/2022",
            detalhes: "100% on-line, com certificação.",
            imagem: "assets/img/eventos/2022-i-seminario.jpg"
          }
        ]
      },
      {
        ano: "2023",
        destaques: [
          {
            titulo: "II Seminário Inovação em Saúde Mental: perspectivas dos grupos terapêuticos on-line na promoção do bem-estar",
            data: "27/04/2023",
            detalhes: "Evento on-line, das 19h às 22h.",
            imagem: "assets/img/eventos/2023-ii-seminario.jpg"
          },
          {
            titulo: "Talk Show Científico",
            data: "04/05/2023",
            detalhes: "Presencial na UESC (Auditório Paulo Souto e Arena do Bosque), com participação musical de Herval Lemos.",
            imagem: "assets/img/eventos/2023-talk-show.jpg"
          },
          {
            titulo: "III Seminário de Inovação em Saúde Mental: perspectivas e desafios do cuidado em saúde mental por meio de e-Terapias",
            data: "13 e 14/12/2023",
            detalhes: "Presencial na UESC.",
            imagem: "assets/img/eventos/2023-iii-seminario.jpg"
          }
        ]
      },
      {
        ano: "2025",
        destaques: [
          {
            titulo: "IV Seminário de Inovação em Saúde Mental: tecnologias e ambientes terapêuticos na promoção do bem-estar",
            data: "2025",
            detalhes: "Com o lançamento do livro “Métodos de grupos terapêuticos on-line: e-terapias psicossociais” em 03/09/2025.",
            imagem: "assets/img/eventos/2025-iv-seminario.jpg"
          }
        ]
      }
    ]
  },

  /* ---------- Livro em destaque ---------- */
  livro: {
    titulo: "Métodos de grupos terapêuticos on-line",
    subtitulo: "e-terapias psicossociais",
    capa: "assets/img/capa-livro.jpg",
    qrcode: "assets/img/qrcode_books.scielo.org.png",
    qrcodeLegenda: "Aponte a câmera para saber mais",
    descricao: "O e-book reúne os métodos e as experiências dos grupos terapêuticos on-line desenvolvidos pelo e-Terapias.",
    lancamento: "Lançado em 03/09/2025, no IV Seminário de Inovação em Saúde Mental.",
    rotuloAutores: "Participantes do lançamento",
    autores: [
      "Josenaide Engracia dos Santos",
      "Simone Lilian Gruber",
      "Vanessa Thamyris Carvalho",
      "Rozemere Cardoso de Souza",
      "Francis Celi Pinheiro Mendes",
      "Lucycléa da Silva Almeida",
      "Jhonatan Perreira Assunção",
      "Raquel Rocha da Silva",
      "Rosane Magalhães Lopes"
    ],
    botoes: [
      { texto: "Comprar agora", link: LINKS.linkLivro }
    ]
  },

  /* ---------- Trabalhos publicados ----------
     tipo: "Livro", "Artigo", "Capítulo" ou "Evento" (vira filtro automático) */
  publicacoes: [
    {
      tipo: "Livro",
      titulo: "Métodos de grupos terapêuticos on-line: e-terapias psicossociais",
      autores: "Organização: [a confirmar]",
      ano: "2025",
      link: LINKS.linkLivro
    },
    {
      tipo: "Artigo",
      titulo: "[Título do artigo]",
      autores: "[Sobrenome, N.; Sobrenome, N.]",
      ano: "[Ano]",
      link: "",
      pendente: true
    },
    {
      tipo: "Capítulo",
      titulo: "[Título do capítulo]",
      autores: "[Autores]",
      ano: "[Ano]",
      link: "",
      pendente: true
    },
    {
      tipo: "Evento",
      titulo: "[Título do trabalho apresentado]",
      autores: "[Autores] · [Nome do evento]",
      ano: "[Ano]",
      link: "",
      pendente: true
    }
  ],

  /* ---------- Programas / grupos ----------
     situacao: "aberta"         -> inscrições abertas agora
               "lista-de-espera" -> aparece com a etiqueta "Lista de espera" no cartão
               "encerrada"       -> sem turmas previstas (não aparece na lista de espera)
     (A seção "Lista de espera" foi removida do site; "situacao" agora só muda a etiqueta do cartão.) */
  programas: [
    {
      nome: "Terapia Comunitária com Mulheres",
      icone: "flor",
      descricao: "Um espaço seguro de partilha e fortalecimento, para trocar experiências, cuidar da saúde emocional e fortalecer laços de apoio.",
      publico: "Mulheres",
      formato: "On-line",
      situacao: "lista-de-espera",
      link: ""
    },
    {
      nome: "Bate-papo Literário",
      icone: "borboleta",
      descricao: "Encontros para conversar sobre leituras e o que elas despertam em nós. [Descrição a confirmar]",
      publico: "Aberto a todos",
      formato: "On-line",
      situacao: "lista-de-espera",
      link: "",
      pendente: true
    },
    {
      nome: "Encontros comunitários",
      icone: "estrela",
      descricao: "Rodas de conversa e terapia comunitária abertas à população. [Descrição a confirmar]",
      publico: "Aberto a todos",
      formato: "On-line",
      situacao: "lista-de-espera",
      link: "",
      pendente: true
    },
    {
      nome: "Lives",
      icone: "coracao",
      descricao: "Transmissões ao vivo com convidados sobre saúde mental e bem-estar. [Descrição a confirmar]",
      publico: "Aberto a todos",
      formato: "Instagram / YouTube",
      situacao: "encerrada",
      link: "",
      pendente: true
    },
    {
      nome: "Palestras",
      icone: "estrela",
      descricao: "Palestras em escolas, eventos e instituições parceiras. [Descrição a confirmar]",
      publico: "Instituições e comunidade",
      formato: "On-line e presencial",
      situacao: "encerrada",
      link: "",
      pendente: true
    }
  ],

  /* ---------- Participe ----------
     Para participantes dos grupos e para quem quer entrar na equipe. */
  participe: {
    texto: "Há duas formas de fazer parte do e-Terapias: participando dos grupos ou integrando a equipe.",
    foto: "assets/img/galeria/equipe-e-terapias.jpg",
    legendaFoto: "Equipe do e-Terapias reunida.",
    caminhos: [
      {
        titulo: "Quero participar dos grupos",
        icone: "flor",
        texto: "Os grupos são gratuitos, on-line e conduzidos por moderadores capacitados. Conheça os programas e acompanhe nosso Instagram para saber quando abrir uma turma.",
        textoLink: "Ver os programas",
        link: "#programas"
      },
      {
        titulo: "Quero fazer parte da equipe",
        icone: "borboleta",
        texto: "Estudantes, docentes e profissionais podem declarar interesse em bolsas ou em participar do projeto como voluntários(as).",
        textoLink: "Declarar interesse (formulário)",
        link: LINKS.formInteresseEquipe
      }
    ],
    // Editais e chamadas. situacao: "Aberto", "Em breve" ou "Encerrado"
    editais: [
      { titulo: "[Edital de seleção de bolsistas 2026]", situacao: "Em breve", link: "", pendente: true },
      { titulo: "[Chamada para moderadores voluntários]", situacao: "Em breve", link: "", pendente: true }
    ]
  },

  /* ---------- Fotos e vídeos ----------
     foto: caminho da imagem (coloque os arquivos em assets/img/galeria/)
     youtubeId: o código depois de "v=" no link do YouTube               */
  galeria: {
    fotos: [
      { foto: "assets/img/galeria/equipe-e-terapias.jpg",     legenda: "Equipe do e-Terapias" },
      { foto: "assets/img/eventos/2023-iii-seminario.jpg",    legenda: "III Seminário de Inovação em Saúde Mental (2023)" },
      { foto: "assets/img/eventos/2023-talk-show.jpg",        legenda: "Talk Show Científico (2023)" },
      { foto: "assets/img/eventos/2023-ii-seminario.jpg",     legenda: "II Seminário de Inovação em Saúde Mental (2023)" },
      { foto: "assets/img/eventos/2022-i-seminario.jpg",      legenda: "Seminário Inovação em Saúde Mental (2022)" },
      { foto: "assets/img/eventos/2025-iv-seminario.jpg",     legenda: "IV Seminário de Inovação em Saúde Mental (2025)" }
    ],
    videos: [
      { youtubeId: "5jTDftt1jUw", titulo: "Momento PICS - Manejo da Ansiedade" },
      { youtubeId: "JFA_llb2kyQ", titulo: "Mesa de Abertura - 1° Encontro de Saúde Mental - Dia 1 (live)" },
      { youtubeId: "mjtjoYpXOfo", titulo: "[Título do vídeo]" }
    ]
  },

  /* ---------- Equipe ----------
     Lista oficial ainda será enviada. Cada grupo abaixo tem MODELOS.
     Para cada pessoa, copie o bloco { ... } e preencha:
       nome, foto (assets/img/equipe/arquivo.jpg ou "" para avatar padrão),
       formacao, funcao, instituicao                                     */
  equipe: {
    aviso: "Em breve, a apresentação completa de quem faz parte do programa.",
    grupos: [
      {
        titulo: "Coordenação",
        membros: [
          { nome: "Nome do integrante", foto: "", formacao: "Formação", funcao: "Função no programa", instituicao: "UESC", pendente: true },
          { nome: "Nome do integrante", foto: "", formacao: "Formação", funcao: "Função no programa", instituicao: "UESC", pendente: true }
        ]
      },
      {
        titulo: "Docentes e pesquisadores",
        membros: [
          { nome: "Nome do integrante", foto: "", formacao: "Formação", funcao: "Função no programa", instituicao: "UESC / UnB", pendente: true },
          { nome: "Nome do integrante", foto: "", formacao: "Formação", funcao: "Função no programa", instituicao: "UESC / UnB", pendente: true },
          { nome: "Nome do integrante", foto: "", formacao: "Formação", funcao: "Função no programa", instituicao: "UESC / UnB", pendente: true }
        ]
      },
      {
        titulo: "Profissionais colaboradores",
        membros: [
          { nome: "Nome do integrante", foto: "", formacao: "Formação", funcao: "Função no programa", instituicao: "", pendente: true },
          { nome: "Nome do integrante", foto: "", formacao: "Formação", funcao: "Função no programa", instituicao: "", pendente: true }
        ]
      },
      {
        titulo: "Estudantes e bolsistas",
        membros: [
          { nome: "Nome do integrante", foto: "", formacao: "Curso", funcao: "Bolsista / voluntário(a)", instituicao: "UESC", pendente: true },
          { nome: "Nome do integrante", foto: "", formacao: "Curso", funcao: "Bolsista / voluntário(a)", instituicao: "UESC", pendente: true },
          { nome: "Nome do integrante", foto: "", formacao: "Curso", funcao: "Bolsista / voluntário(a)", instituicao: "UESC", pendente: true },
          { nome: "Nome do integrante", foto: "", formacao: "Curso", funcao: "Bolsista / voluntário(a)", instituicao: "UESC", pendente: true }
        ]
      }
    ]
  },

  /* ---------- Parceiros (realização e apoio) ---------- */
  parceiros: [
    {
      titulo: "Realização",
      itens: [
        { nome: "Universidade Estadual de Santa Cruz (UESC)", logo: "assets/img/parceiros/uesc.png", link: "https://www.uesc.br" },
        { nome: "Pró-Reitoria de Extensão da UESC (PROEX)",  logo: "assets/img/parceiros/proex.png", link: "https://proex.uesc.br/" },
        { nome: "Universidade de Brasília (UnB)",             logo: "assets/img/parceiros/unb.png",  link: "https://www.unb.br" }
      ]
    },
    {
      titulo: "Apoio",
      itens: [
        { nome: "Fundação de Amparo à Pesquisa do Estado da Bahia (FAPESB)", logo: "assets/img/parceiros/fapesb.png", link: "https://www.fapesb.ba.gov.br" }
      ]
    }
  ],

  /* ---------- Contato e redes ---------- */
  contato: [
    { rede: "E-mail",             texto: LINKS.email,             link: "mailto:" + LINKS.email },
    { rede: "Instagram",          texto: "@eterapiasuesc",        link: LINKS.instagram },
    { rede: "YouTube",            texto: "e-Terapias - Saúde Mental - UESC", link: LINKS.youtube },
    { rede: "Site institucional", texto: "www.uesc.br",           link: "https://www.uesc.br/" }
  ],

  /* ---------- Rodapé ---------- */
  rodape: {
    avisoCrise: "Em sofrimento intenso? Ligue 188 (CVV): atendimento gratuito, 24 horas. Em emergência, ligue 192 (SAMU).",
    texto: "e-Terapias · Programa de extensão da Universidade Estadual de Santa Cruz, em parceria com a Universidade de Brasília."
  }
};
