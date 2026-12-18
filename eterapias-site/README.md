# Site do e-Terapias

Site do **e-Terapias**, programa de extensão da UESC em parceria com a UnB, que oferece
intervenções psicossociais gratuitas e on-line.

Feito com **HTML, CSS e JavaScript puros**: não precisa instalar nada, nem compilar.

---

## Como abrir

Dê dois cliques em `index.html`. O site abre no navegador.

> Para editar com conforto, use o [VS Code](https://code.visualstudio.com/) com a extensão
> **Live Server**: o navegador atualiza sozinho a cada vez que você salva.

## Seções da página (nesta ordem)

| Seção | id | De onde vem o conteúdo (`conteudo.js`) |
|---|---|---|
| Início | `#inicio` | `inicio` |
| Mural (ofertas, atividades, eventos, novidades) | `#mural` | `mural` |
| Letramento em saúde mental (materiais de apoio) | `#letramento` | `letramento` |
| Quem somos + linha do tempo | `#quem-somos` | `quemSomos`, `historia` |
| Livro em destaque (capa + QR Code) | `#livro` | `livro` |
| Trabalhos publicados | `#publicacoes` | `publicacoes` |
| Programas | `#programas` | `programas` |
| Participe (grupos, equipe, editais) | `#participe` | `participe` |
| Fotos e vídeos | `#galeria` / `#videos` | `galeria` |
| Equipe | `#equipe` | `equipe` |
| Realização e apoio | `#parceiros` | `parceiros` |
| Contato | `#contato` | `contato` |

## Estrutura de pastas

```text
eterapias-site/
├── index.html          ← estrutura da página (seções e ordem)
├── README.md           ← este guia
├── LICENSE             ← licença do código-fonte (MIT)
├── css/estilo.css      ← cores, fontes e aparência
├── js/
│   ├── conteudo.js     ← TODOS OS TEXTOS, LISTAS E LINKS  ← edite aqui
│   └── main.js         ← código que monta a página a partir do conteudo.js
└── assets/img/
    ├── logo-eterapias.jpg
    ├── borboleta.png
    ├── capa-livro.jpg
    ├── qrcode_books.scielo.org.png   ← QR Code para a página do livro
    ├── eventos/        ← cartazes usados na linha do tempo
    ├── galeria/        ← fotos das atividades
    ├── parceiros/      ← logos UESC, PROEX, UnB, FAPESB
    └── equipe/         ← (criar) fotos da equipe
```

## Como editar o conteúdo

**Quase tudo se faz em `js/conteudo.js`.**

- No topo fica o bloco **`LINKS`**: página do livro na editora (**SciELO – Editus**, e-book pago),
  e-mail, Instagram, YouTube e formulário de declaração de interesse para a equipe
  (`formInteresseEquipe`). Trocar ali muda o site todo.
- Para **adicionar um item** (aviso no mural, programa, pessoa, publicação), copie um bloco
  `{ ... }` inteiro, cole logo abaixo e troque os valores. Não esqueça a **vírgula** entre os blocos.
- **Link vazio (`""`)** significa "ainda não temos". O site mostra *em breve* no lugar do botão.
- **`pendente: true`** deixa o item com borda tracejada, para lembrar que é só modelo.
  Apague essa linha quando o dado for real.
- Se algo sumir da página depois de uma edição, quase sempre é uma vírgula ou aspas
  faltando. Abra o navegador, aperte **F12** e veja a aba *Console*: ela mostra a linha do erro.

### Exemplos

**Novo aviso no mural** (coloque no começo da lista `mural`, o mais recente primeiro):

```js
{
  tipo: "Evento",                 // Oferta, Atividade, Evento, Edital ou Novidade (muda a cor)
  titulo: "V Seminário de Inovação em Saúde Mental",
  data: "10/09/2026",
  descricao: "Evento on-line e gratuito, com certificado.",
  imagem: "",                     // opcional: caminho de um cartaz
  textoLink: "Inscreva-se",
  link: "[https://forms.gle/](https://forms.gle/)..."
},
```

**Destaque na linha do tempo** (dentro do ano certo, em `historia.linhaDoTempo`):

```js
{ titulo: "Nome do evento", data: "dd/mm/aaaa", detalhes: "On-line / local", imagem: "assets/img/eventos/arquivo.jpg" },
```

Clicar no cartaz abre a imagem ampliada.

**QR Code do livro** (dentro do bloco `livro`):

```js
qrcode: "assets/img/qrcode_books.scielo.org.png",
qrcodeLegenda: "Aponte a câmera para saber mais",
```

Clicar no QR Code abre o mesmo link do primeiro botão do livro (ou `LINKS.linkLivro`). Para
ocultar o QR Code temporariamente sem quebrar a página, deixe `qrcode: ""`.

**Situação de um programa** (em `programas`):

```js
situacao: "lista-de-espera",   // "aberta", "lista-de-espera" ou "encerrada"
```

A situação aparece como etiqueta no cartão do programa (a seção *Lista de espera* foi removida do site).

**Novo edital** (em `participe.editais`):

```js
{ titulo: "Edital PROEX 01/2026 – Bolsistas", situacao: "Aberto", link: "https://..." },
```

**Pessoa da equipe** (em `equipe.grupos`, dentro do grupo certo):

```js
{ nome: "Maria Silva", foto: "assets/img/equipe/maria-silva.jpg", formacao: "Psicóloga", funcao: "Moderadora de grupos", instituicao: "UESC" },
```

Fotos: quadradas, ~400×400 px. Sem foto, use `foto: ""` e aparece um avatar padrão.

**Vídeo do YouTube** (em `galeria.videos`): use só o código do vídeo.
Para `https://www.youtube.com/watch?v=abc123XYZ`, o código é `abc123XYZ`.

**Menu**: em `menu`, itens com `principal: true` ficam na barra; os outros vão para o botão **Mais**.

## Como mudar a aparência

No começo de `css/estilo.css` ficam as **cores** e **fontes** (`:root`). Mudar ali altera o site inteiro.
Evite texto em tons pastéis: fica difícil de ler.

Borboletas, estrelas, flores e corações decorativos são desenhos SVG definidos no topo do
`index.html` (`<symbol id="icone-...">`). Para adicionar uma decoração numa seção:

```html
<svg class="deco deco--estrela" style="top:10%;left:8%"><use href="#icone-estrela"/></svg>
```

## Publicar (GitHub Pages, gratuito)

1. Crie um repositório no GitHub e envie esta pasta.
2. Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. Em alguns minutos o site fica em `https://Lucas-D-Bezerra.github.io/<nome-do-repositorio>/`.

## O que falta preencher

- [ ] Formulário de **declaração de interesse** em bolsa/participação (`LINKS.formInteresseEquipe`)
- [x] Link do **canal** do YouTube e dois primeiros vídeos (*Momento PICS - Manejo da Ansiedade* e *Mesa de Abertura - 1° Encontro de Saúde Mental - Dia 1 (live)*)
- [ ] Título do terceiro vídeo (`galeria.videos`, código `mjtjoYpXOfo`, está como `[Título do vídeo]`)
- [ ] Criar a pasta `assets/img/equipe/` e preencher a lista da equipe (nome, foto, formação, função)
- [ ] Data exata do IV Seminário na linha do tempo
- [ ] Editais reais em `participe.editais`
- [ ] Próximos eventos no mural
- [ ] Descrições confirmadas dos programas (marcados com *[Descrição a confirmar]*)
- [ ] Trabalhos publicados (artigos, capítulos, eventos) e organização do livro
- [ ] Materiais de letramento (cartilhas, guias)

## Cuidados

- Use fotos de participantes **só com autorização** de quem aparece.
- Ao adicionar imagens, preencha a legenda: ela é lida por leitores de tela.

## Créditos

Desenvolvimento por **Lucas Diniz Bezerra** (Ciência da Computação · UESC).

- GitHub: [github.com/Lucas-D-Bezerra](https://github.com/Lucas-D-Bezerra)
- LinkedIn: [linkedin.com/in/lucas-bezerra-11b491236](https://www.linkedin.com/in/lucas-bezerra-11b491236/)

## Licença

- **Código-fonte** (`index.html`, `css/`, `js/`): disponibilizado sob a **Licença MIT** — veja o arquivo [`LICENSE`](./LICENSE).
- **Conteúdo institucional e mídias** (`assets/img/`, textos institucionais, marcas, logotipos da UESC, PROEX, UnB e FAPESB, capa do livro, QR Code, fotografias e cartazes): **não** são cobertos pela Licença MIT e permanecem reservados ao programa e-Terapias, à UESC, à UnB e aos respectivos parceiros e autores.