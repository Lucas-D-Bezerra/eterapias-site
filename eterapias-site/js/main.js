/* =====================================================================
   MONTAGEM DA PÁGINA
   ---------------------------------------------------------------------
   Lê CONTEUDO e LINKS (js/conteudo.js) e preenche as seções do
   index.html. Para mudar TEXTOS, edite conteudo.js, não este arquivo.

   Organização:
     1. Funções auxiliares
     2. Campos simples (data-campo / data-lista)
     3. Uma função por seção (montarMural, montarEquipe, ...)
     4. Menu, janela de ampliar imagens e animações
   ===================================================================== */

(function () {
  "use strict";

  if (typeof CONTEUDO === "undefined") {
    console.error("conteudo.js não foi carregado ou tem erro de digitação. Veja a mensagem de erro acima no Console.");
    return;
  }
  const C = CONTEUDO;
  const L = typeof LINKS !== "undefined" ? LINKS : {};

  /* ---------------- 1. Funções auxiliares ---------------- */

  // Cria um elemento: el("p", { class: "x" }, "texto" ou [filhos])
  function el(tag, atributos, filhos) {
    const no = document.createElement(tag);
    Object.entries(atributos || {}).forEach(([chave, valor]) => {
      if (valor === undefined || valor === null || valor === false) return;
      if (chave === "class") no.className = valor;
      else no.setAttribute(chave, valor === true ? "" : valor);
    });
    [].concat(filhos ?? []).forEach((f) => {
      if (f === null || f === undefined || f === false || f === "") return;
      no.append(f instanceof Node ? f : document.createTextNode(String(f)));
    });
    return no;
  }

  // Ícone desenhado no index.html (<symbol id="icone-...">)
  function icone(nome, classe) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "icone " + (classe || ""));
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#icone-" + nome);
    svg.append(use);
    return svg;
  }

  // Busca "livro.titulo" dentro de CONTEUDO
  function pegar(caminho) {
    return caminho.split(".").reduce((obj, chave) => (obj ? obj[chave] : undefined), C);
  }

  // Link normal, ou etiqueta "em breve" quando o link ainda não existe
  function linkOuEmBreve(texto, link, classe) {
    if (link) {
      const externo = /^https?:\/\//.test(link);
      return el("a", {
        class: classe || "botao botao--primario",
        href: link,
        target: externo ? "_blank" : null,
        rel: externo ? "noopener" : null
      }, texto);
    }
    return el("span", { class: "em-breve", title: "Link ainda não disponível" }, [texto, el("small", {}, " · em breve")]);
  }

  function classePendente(item, base) {
    return base + (item.pendente ? " pendente" : "");
  }

  // Imagem que abre ampliada ao clicar
  function imagemAmpliavel(src, legenda, classe) {
    const botao = el("button", { type: "button", class: "ampliavel " + (classe || ""), "aria-label": "Ampliar: " + legenda },
      el("img", { src, alt: legenda, loading: "lazy" }));
    botao.addEventListener("click", () => abrirImagem(src, legenda));
    return botao;
  }

  /* ---------------- 2. Campos simples ---------------- */

  document.querySelectorAll("[data-campo]").forEach((no) => {
    const valor = pegar(no.dataset.campo);
    if (valor) no.textContent = valor;
    else no.remove();
  });

  document.querySelectorAll("[data-lista]").forEach((no) => {
    const itens = pegar(no.dataset.lista) || [];
    const tagFilho = no.tagName === "UL" || no.tagName === "OL" ? "li" : "p";
    itens.forEach((t) => no.append(el(tagFilho, {}, t)));
  });

  /* ---------------- 3. Seções ---------------- */

  function montarMenu() {
    const nav = document.getElementById("menu-principal");
    const lista = el("ul", { class: "menu__lista" });
    const principais = C.menu.filter((m) => m.principal);
    const extras = C.menu.filter((m) => !m.principal);

    principais.forEach((m) => lista.append(el("li", {}, el("a", { href: m.alvo }, m.texto))));

    if (extras.length) {
      const sub = el("ul", { class: "submenu", id: "submenu-mais" });
      extras.forEach((m) => sub.append(el("li", {}, el("a", { href: m.alvo }, m.texto))));
      const botao = el("button", { type: "button", class: "mais", "aria-expanded": "false", "aria-controls": "submenu-mais" }, "Mais");
      const item = el("li", { class: "menu__mais" }, [botao, sub]);
      botao.addEventListener("click", (e) => {
        e.stopPropagation();
        const aberto = botao.getAttribute("aria-expanded") === "true";
        botao.setAttribute("aria-expanded", String(!aberto));
      });
      document.addEventListener("click", () => botao.setAttribute("aria-expanded", "false"));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") botao.setAttribute("aria-expanded", "false"); });
      lista.append(item);
    }
    nav.append(lista);
  }

  function montarMural() {
    const alvo = document.getElementById("lista-mural");
    C.mural.forEach((m) => {
      const tipo = (m.tipo || "Novidade").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      alvo.append(
        el("article", { class: classePendente(m, "aviso aviso--" + tipo) }, [
          m.imagem ? el("div", { class: "aviso__imagem" }, el("img", { src: m.imagem, alt: "", loading: "lazy" })) : null,
          el("div", { class: "aviso__corpo" }, [
            el("p", { class: "aviso__meta" }, [el("span", { class: "aviso__tipo" }, m.tipo), m.data ? " · " + m.data : ""]),
            el("h3", {}, m.titulo),
            el("p", {}, m.descricao),
            linkOuEmBreve(m.textoLink || "Saiba mais", m.link, "link-seta")
          ])
        ])
      );
    });
  }

  function montarLetramento() {
    const alvo = document.getElementById("lista-letramento");
    C.letramento.itens.forEach((m) => {
      alvo.append(
        el("article", { class: classePendente(m, "material") }, [
          el("span", { class: "material__tipo" }, m.tipo),
          el("h3", {}, m.titulo),
          el("p", {}, m.descricao),
          linkOuEmBreve("Acessar", m.link, "link-seta")
        ])
      );
    });
  }

  function montarLinhaDoTempo() {
    const alvo = document.getElementById("linha-tempo");
    C.historia.linhaDoTempo.forEach((ano) => {
      const destaques = el("div", { class: "linha-tempo__destaques" });
      ano.destaques.forEach((d) => {
        destaques.append(
          el("article", { class: classePendente(d, "marco" + (d.imagem ? " marco--com-imagem" : "")) }, [
            d.imagem ? imagemAmpliavel(d.imagem, d.titulo, "marco__imagem") : null,
            el("div", {}, [
              d.data ? el("p", { class: "marco__data" }, d.data) : null,
              el("h4", {}, d.titulo),
              d.detalhes ? el("p", { class: "marco__detalhes" }, d.detalhes) : null
            ])
          ])
        );
      });
      alvo.append(el("li", { class: "linha-tempo__ano" }, [el("span", { class: "linha-tempo__rotulo" }, ano.ano), destaques]));
    });
  }

  function montarLivro() {
    const capa = document.getElementById("livro-capa");
    capa.src = C.livro.capa;
    capa.alt = "Capa do livro " + C.livro.titulo + ": " + C.livro.subtitulo;

    if (C.livro.qrcode) {
      const linkQrcode = (C.livro.botoes && C.livro.botoes[0] && C.livro.botoes[0].link) || L.linkLivro;
      const imgQrcode = el("img", {
        src: C.livro.qrcode,
        alt: "QR Code para acessar o livro " + C.livro.titulo,
        loading: "lazy"
      });
      const conteudoQrcode = linkQrcode
        ? el("a", {
            class: "livro__qrcode-link",
            href: linkQrcode,
            target: /^https?:\/\//.test(linkQrcode) ? "_blank" : null,
            rel: /^https?:\/\//.test(linkQrcode) ? "noopener" : null,
            "aria-label": "Abrir página do livro " + C.livro.titulo
          }, imgQrcode)
        : imgQrcode;

      capa.parentElement.append(
        el("figure", { class: "livro__qrcode" }, [
          conteudoQrcode,
          C.livro.qrcodeLegenda ? el("figcaption", {}, C.livro.qrcodeLegenda) : null
        ])
      );
    }

    const botoes = document.getElementById("livro-botoes");
    C.livro.botoes.forEach((b, i) =>
      botoes.append(linkOuEmBreve(b.texto, b.link, i === 0 ? "botao botao--primario" : "botao botao--secundario"))
    );
  }

  function montarPublicacoes() {
    const lista = document.getElementById("lista-publicacoes");
    const filtros = document.getElementById("filtros-publicacoes");
    const tipos = ["Todos", ...new Set(C.publicacoes.map((p) => p.tipo))];

    function desenhar(tipo) {
      lista.replaceChildren();
      C.publicacoes
        .filter((p) => tipo === "Todos" || p.tipo === tipo)
        .forEach((p) => {
          lista.append(
            el("li", { class: classePendente(p, "publicacao") }, [
              el("span", { class: "publicacao__tipo" }, p.tipo),
              el("div", { class: "publicacao__texto" }, [
                el("strong", {}, p.titulo),
                el("span", {}, p.autores + " · " + p.ano)
              ]),
              linkOuEmBreve("Acessar", p.link, "link-seta")
            ])
          );
        });
    }

    tipos.forEach((t, i) => {
      const b = el("button", { type: "button", class: "filtro", "aria-pressed": i === 0 ? "true" : "false" }, t);
      b.addEventListener("click", () => {
        filtros.querySelectorAll(".filtro").forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        desenhar(t);
      });
      filtros.append(b);
    });
    desenhar("Todos");
  }

  const SITUACOES = {
    "aberta":          { texto: "Inscrições abertas",     classe: "etiqueta--aberta",  botao: "Inscrever-se" },
    "lista-de-espera": { texto: "Lista de espera",        classe: "etiqueta--espera",  botao: "Entrar na lista de espera" },
    "encerrada":       { texto: "Sem turmas no momento",  classe: "etiqueta--fechada", botao: "" }
  };

  function montarProgramas() {
    const alvo = document.getElementById("lista-programas");
    C.programas.forEach((p) => {
      const s = SITUACOES[p.situacao] || SITUACOES["encerrada"];
      alvo.append(
        el("article", { class: classePendente(p, "cartao") }, [
          el("div", { class: "cartao__icone" }, icone(p.icone || "borboleta")),
          el("h3", {}, p.nome),
          el("p", {}, p.descricao),
          el("ul", { class: "etiquetas" }, [
            el("li", {}, p.publico),
            el("li", {}, p.formato),
            el("li", { class: s.classe }, s.texto)
          ])
        ])
      );
    });
  }

  function montarParticipe() {
    const P = C.participe;
    const foto = document.getElementById("participe-foto");
    foto.src = P.foto;
    foto.alt = P.legendaFoto;

    const caminhos = document.getElementById("participe-caminhos");
    P.caminhos.forEach((c) => {
      caminhos.append(
        el("article", { class: "caminho" }, [
          el("div", { class: "cartao__icone" }, icone(c.icone || "flor")),
          el("div", {}, [el("h3", {}, c.titulo), el("p", {}, c.texto), linkOuEmBreve(c.textoLink, c.link)])
        ])
      );
    });

    const editais = document.getElementById("lista-editais");
    if (!P.editais.length) editais.append(el("li", { class: "vazio" }, "Nenhum edital aberto no momento."));
    P.editais.forEach((e) => {
      const chave = e.situacao.toLowerCase().replace(/\s+/g, "-");
      editais.append(
        el("li", { class: classePendente(e, "edital") }, [
          el("span", { class: "edital__situacao edital__situacao--" + chave }, e.situacao),
          el("strong", {}, e.titulo),
          linkOuEmBreve("Ver edital", e.link, "link-seta")
        ])
      );
    });

    const email = document.getElementById("email-participe");
    email.href = "mailto:" + L.email;
    email.textContent = L.email;
  }

  function montarGaleria() {
    const fotos = document.getElementById("lista-fotos");
    C.galeria.fotos.forEach((f, i) => {
      const imagem = f.foto
        ? imagemAmpliavel(f.foto, f.legenda)
        : el("div", { class: "foto-vazia" }, icone(["borboleta", "flor", "coracao"][i % 3]));
      fotos.append(el("figure", { class: classePendente(f, "foto") }, [imagem, el("figcaption", {}, f.legenda)]));
    });

    const videos = document.getElementById("lista-videos");
    C.galeria.videos.forEach((v, i) => {
      const midia = v.youtubeId
        ? el("iframe", {
            src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtubeId),
            title: v.titulo, loading: "lazy", allowfullscreen: true,
            allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture"
          })
        : el("div", { class: "video-vazio" }, [icone(["borboleta", "flor", "coracao"][i % 3]), el("span", {}, "Vídeo em breve")]);
      videos.append(el("figure", { class: classePendente(v, "video") }, [midia, el("figcaption", {}, v.titulo)]));
    });

    // Botão para o canal completo (some e vira "em breve" se LINKS.youtube estiver vazio)
    document.getElementById("videos-canal").append(
      linkOuEmBreve("Ver todos os vídeos no YouTube", L.youtube, "botao botao--secundario")
    );
  }

  function montarEquipe() {
    const alvo = document.getElementById("lista-equipe");
    C.equipe.grupos.forEach((g) => {
      const grade = el("div", { class: "grade grade--equipe" });
      g.membros.forEach((m) => {
        const foto = m.foto
          ? el("img", { src: m.foto, alt: "Foto de " + m.nome, loading: "lazy" })
          : el("div", { class: "avatar-vazio" }, icone("pessoa"));
        grade.append(
          el("article", { class: classePendente(m, "membro") }, [
            el("div", { class: "membro__foto" }, foto),
            el("h4", {}, m.nome),
            el("p", { class: "membro__funcao" }, m.funcao),
            el("p", { class: "membro__formacao" }, [m.formacao, m.instituicao ? " · " + m.instituicao : ""])
          ])
        );
      });
      alvo.append(el("div", { class: "grupo-equipe" }, [el("h3", {}, g.titulo), grade]));
    });
  }

  function montarParceiros() {
    const alvo = document.getElementById("lista-parceiros");
    C.parceiros.forEach((grupo) => {
      const logos = el("div", { class: "parceiros__logos" });
      grupo.itens.forEach((p) => {
        const img = el("img", { src: p.logo, alt: p.nome });
        logos.append(p.link
          ? el("a", { class: "parceiro", href: p.link, target: "_blank", rel: "noopener", title: p.nome }, img)
          : el("span", { class: "parceiro", title: p.nome }, img));
      });
      alvo.append(el("div", { class: "parceiros__grupo" }, [el("p", { class: "sobretitulo" }, grupo.titulo), logos]));
    });
  }

  function montarContato() {
    const alvo = document.getElementById("lista-contatos");
    C.contato.forEach((c) => {
      const externo = /^https?:\/\//.test(c.link);
      alvo.append(
        el("li", { class: "contato" + (c.link ? "" : " pendente") }, [
          el("span", { class: "contato__rede" }, c.rede),
          c.link
            ? el("a", { href: c.link, target: externo ? "_blank" : null, rel: externo ? "noopener" : null }, c.texto)
            : el("span", { class: "contato__texto" }, [c.texto, el("small", {}, " · em breve")])
        ])
      );
    });
  }

  /* ---------------- 4. Janela de ampliar, menu e animações ---------------- */

  const janela = document.getElementById("ampliar");
  function abrirImagem(src, legenda) {
    if (!janela || typeof janela.showModal !== "function") { window.open(src, "_blank"); return; }
    janela.querySelector("img").src = src;
    janela.querySelector("img").alt = legenda;
    janela.querySelector(".ampliar__legenda").textContent = legenda;
    janela.showModal();
  }
  if (janela) {
    janela.querySelector(".ampliar__fechar").addEventListener("click", () => janela.close());
    janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); });
  }

  montarMenu();
  montarMural();
  montarLetramento();
  montarLinhaDoTempo();
  montarLivro();
  montarPublicacoes();
  montarProgramas();
  montarParticipe();
  montarGaleria();
  montarEquipe();
  montarParceiros();
  montarContato();
  document.getElementById("ano-atual").textContent = new Date().getFullYear();

  const botaoMenu = document.querySelector(".menu-botao");
  const menu = document.getElementById("menu-principal");
  botaoMenu.addEventListener("click", () => {
    const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
    botaoMenu.setAttribute("aria-expanded", String(!aberto));
    menu.classList.toggle("aberto", !aberto);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      botaoMenu.setAttribute("aria-expanded", "false");
      menu.classList.remove("aberto");
    }
  });

  // Seções aparecem suavemente ao rolar (desligado se o usuário preferir menos movimento)
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduzir && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visivel");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.05 });
    document.querySelectorAll(".secao:not(.inicio) .container").forEach((s) => {
      s.classList.add("surgir");
      obs.observe(s);
    });
  }
})();
