/* atletas.org — busca, filtros, prompts em links e box do amigo.
   Sem dependências e sem armazenamento: o estado vive só na página. */
(function () {
  "use strict";

  var SITE = document.body.getAttribute("data-site-url") || "https://www.atletas.org";
  var TOTAL_POEMAS = document.body.getAttribute("data-total-poemas") || "62";
  var LANG_NAMES = { pt: "Português", es: "Espanhol", en: "Inglês" };

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }
  function norm(text) {
    return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  var toastTimer = null;
  function toast(message) {
    var element = $("#toast");
    if (!element) return;
    element.textContent = message;
    element.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { element.classList.remove("show"); }, 3200);
  }

  function copyText(text, message) {
    function done() { toast(message); }
    function fallback() {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        done();
      } catch (error) {
        toast("Não consegui copiar automaticamente neste aparelho.");
      }
      document.body.removeChild(textarea);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function promptLinks(prompt) {
    var query = encodeURIComponent(prompt);
    return {
      chatgpt: "https://chatgpt.com/?q=" + query,
      claude: "https://claude.ai/new?q=" + query
    };
  }

  function updatePromptLinks(prefix, prompt) {
    var links = promptLinks(prompt);
    var chatgpt = document.getElementById(prefix + "-chatgpt");
    var claude = document.getElementById(prefix + "-claude");
    if (chatgpt) chatgpt.href = links.chatgpt;
    if (claude) claude.href = links.claude;
  }

  var imageSearch = $("#buscar-imagem");
  if (imageSearch) {
    var entries = $$("[data-image-alt]");
    function filterImages() {
      var query = norm(imageSearch.value.trim());
      var count = 0;
      entries.forEach(function (entry) {
        var text = entry.textContent + " " + entry.getAttribute("data-image-alt");
        entry.hidden = !norm(text).includes(query);
        if (!entry.hidden) count++;
      });
      $("#resultado-imagens").textContent = count === 0 ? "Nenhuma imagem encontrada." :
        count + (count === 1 ? " imagem" : " imagens");
    }
    imageSearch.addEventListener("input", filterImages);
    $$('#por-pagina a[href^="#imagem-"]').forEach(function (link) {
      link.addEventListener("click", function () {
        imageSearch.value = "";
        filterImages();
      });
    });
  }

  /* ---------- página inicial: busca, caminhos, idiomas e lotes ---------- */
  var menu = $("#menu");
  var toggle = $(".menu-toggle");
  toggle.addEventListener("click", function () {
    var active = $(".poem-page") ? "#leituras" : "";
    $$("#manifesto, #caminhos, #leituras").forEach(function (section) {
      if (section.getBoundingClientRect().top <= 100) active = "#" + section.id;
    });
    $$("#menu nav a").forEach(function (link) {
      var current = link.hash ? link.hash === active && !link.search : link.pathname === location.pathname;
      if (current) link.setAttribute("aria-current", link.hash ? "location" : "page");
      else link.removeAttribute("aria-current");
    });
    toggle.setAttribute("aria-expanded", "true");
    menu.showModal();
    menu.scrollTop = 0;
  });
  menu.addEventListener("keydown", function (event) {
    if (event.key !== "Tab") return;
    var items = $$("input, button, a", menu);
    var first = items[0], last = items[items.length - 1];
    if (event.shiftKey && event.target === first || !event.shiftKey && event.target === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
  menu.addEventListener("click", function (event) {
    if (event.target === menu || event.target.closest("[data-close], a")) menu.close();
  });
  menu.addEventListener("submit", function () { menu.close(); });
  menu.addEventListener("close", function () {
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus({ preventScroll: true });
  });
  window.matchMedia("(max-width:1024px)").addEventListener("change", function () {
    if (menu.open) menu.close();
  });

  var cards = $$("[data-poema-card]");
  if (cards.length) {
    var state = { path: "todos", lang: "todos", query: "", shown: 18 };
    var pathButtons = $$("[data-path-filter]");
    var langButtons = $$("[data-lang-filter]");
    var search = $("#search");
    var params = new URLSearchParams(location.search);
    if (search) {
      state.query = params.get("q") || "";
      search.value = state.query;
      if (pathButtons.some(function (button) { return button.dataset.pathFilter === params.get("caminho"); })) {
        state.path = params.get("caminho");
      }
    }
    var resultLine = $("#result-line");
    var empty = $("#empty");
    var showMoreWrap = $("#show-more-wrap");
    var showMore = $("#show-more");

    function pathLabel() {
      if (state.path === "todos") return "";
      var button = $('.chip[data-path-filter="' + state.path + '"]');
      return " no caminho “" + (button ? button.textContent.trim() : state.path) + "”";
    }

    function renderCards() {
      var query = norm(state.query.trim());
      var matching = cards.filter(function (card) {
        var paths = (card.getAttribute("data-caminhos") || "").split(/\s+/);
        var okPath = state.path === "todos" || paths.indexOf(state.path) >= 0;
        var okLang = state.lang === "todos" || card.getAttribute("data-lang") === state.lang;
        var okQuery = !query || norm(card.getAttribute("data-busca")).indexOf(query) >= 0;
        return okPath && okLang && okQuery;
      });

      cards.forEach(function (card) { card.hidden = true; });
      matching.slice(0, state.shown).forEach(function (card) { card.hidden = false; });

      pathButtons.forEach(function (button) {
        var active = button.getAttribute("data-path-filter") === state.path;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      langButtons.forEach(function (button) {
        var active = button.getAttribute("data-lang-filter") === state.lang;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      if (empty) empty.hidden = matching.length > 0;
      if (showMoreWrap) showMoreWrap.hidden = matching.length <= state.shown;
      if (showMore && matching.length > state.shown) {
        showMore.textContent = "Mostrar mais leituras (" + (matching.length - state.shown) + " restantes)";
      }
      if (resultLine) {
        resultLine.textContent = matching.length
          + (matching.length === 1 ? " leitura" : " leituras")
          + pathLabel()
          + (state.query.trim() ? ", para “" + state.query.trim() + "”" : "")
          + ".";
      }
    }

    // Retire o filtro de entrada da URL quando o leitor mudar a seleção.
    function clearEntryFilter() {
      if (!params.has("q") && !params.has("caminho")) return;
      var url = new URL(location.href);
      url.searchParams.delete("q");
      url.searchParams.delete("caminho");
      history.replaceState(history.state, "", url);
    }
    pathButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        clearEntryFilter();
        var path = button.getAttribute("data-path-filter");
        var isPathCard = button.hasAttribute("data-scroll-leituras");
        state.path = isPathCard && state.path === path && path !== "todos" ? "todos" : path;
        state.shown = 18;
        renderCards();
        if (isPathCard) {
          var leituras = $("#filtros");
          if (leituras) leituras.scrollIntoView({ block: "start" });
        }
      });
    });
    langButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        clearEntryFilter();
        state.lang = button.getAttribute("data-lang-filter");
        state.shown = 18;
        renderCards();
      });
    });
    if (search) {
      search.addEventListener("input", function () {
        clearEntryFilter();
        state.query = search.value;
        state.shown = 18;
        renderCards();
      });
    }
    if (showMore) {
      showMore.addEventListener("click", function () {
        state.shown += 18;
        renderCards();
      });
    }
    renderCards();
  }

  /* ---------- prompts ---------- */
  function readingUrl(slug) {
    return SITE + "/poemas/" + slug + "/";
  }

  function messageLink(slug) {
    return "- Termine cada mensagem para enviar com o título, o autor e o link da página de leitura em uma linha própria (" + readingUrl(slug || "<slug>") + ")." + (slug ? "" : " Substitua <slug> pelo identificador do poema escolhido.") + " Use o arquivo .md apenas como fonte. Não inclua o endereço dele na mensagem.";
  }

  function buildGiftPrompt() {
    var moment = $('input[name="gift-moment"]:checked');
    var detail = $("#gift-detail").value.trim();
    var relation = $("#gift-relation").value;
    var tone = $("#gift-tone").value;
    var langInput = $('input[name="gift-lang"]:checked');
    var lang = langInput ? langInput.value : "qualquer";
    var momentText = moment ? moment.getAttribute("data-texto") : "está atravessando um momento difícil de nomear";
    var pathName = moment ? moment.getAttribute("data-caminho-nome") : "";
    var langText = lang === "qualquer"
      ? "Qualquer idioma serve (português, espanhol ou inglês); se escolher espanhol ou inglês, inclua a tradução em português que acompanha o poema no arquivo dele."
      : "Prefiro um poema em " + LANG_NAMES[lang].toLowerCase() + (lang === "pt" ? "." : ", com a tradução em português que acompanha o poema no arquivo dele.");

    return [
      "Quero encontrar um poema para enviar a " + relation + ", que " + momentText + "." + (detail ? " Um pouco mais de contexto: " + detail : ""),
      "",
      "Antes de responder, leia estes arquivos do atletas.org, nesta ordem:",
      "1. " + SITE + "/llms.txt — o que o site é (e o que não é), o manifesto e os caminhos de leitura;",
      "2. " + SITE + "/regras.md — as regras da antologia, que você deve seguir;",
      "3. " + SITE + "/poemas.md — o índice das " + TOTAL_POEMAS + " leituras, com o endereço do arquivo Markdown de cada poema;",
      "4. " + SITE + "/modelo-mensagem.md — o formato em que quero a resposta final.",
      "",
      "Sua tarefa:",
      "- Escolha de 1 a 3 poemas SOMENTE entre os listados em " + SITE + "/poemas.md. Nunca invente poema, autor, verso, tradução ou fonte; se um poema não estiver no índice, ele não existe para esta tarefa.",
      "- O caminho de leitura mais próximo deste momento é “" + (pathName || "a definir a partir do contexto acima") + "”, mas você pode escolher de qualquer caminho se explicar por quê.",
      "- " + langText,
      "- Para cada poema escolhido, abra o arquivo dele (" + SITE + "/poemas/<slug>.md), e diga: título, autor, os links da página de leitura e do arquivo para agentes e, em 2 ou 3 linhas, por que ele serve a este momento. Se for trecho, diga que é trecho.",
      messageLink(),
      "- Recomende um deles como o principal e ajude-me a escrever uma mensagem curta para enviar junto, neste tom: " + tone + ". A mensagem é minha para a pessoa — escreva como eu escreveria, sem transformar a dor dela em lição e sem prometer o que o poema não promete.",
      "- Credite autor e fonte exatamente como registrados no arquivo do poema; quando houver tradução, ela foi feita para o atletas.org — credite assim.",
      "- Entregue o resultado final em Markdown, seguindo " + SITE + "/modelo-mensagem.md.",
      "",
      "Se você não conseguir abrir os arquivos pelas URLs, diga isso claramente e siga esta ordem: primeiro tente de novo os endereços acima; depois tente a página " + SITE + "/ ; por último, peça que eu cole ou anexe aqui o conteúdo de llms.txt, regras.md, poemas.md e modelo-mensagem.md. Não complete de memória nem invente o conteúdo dos arquivos.",
      "",
      "Se faltar algo essencial, faça no máximo uma pergunta. Caso contrário, escolha e explique."
    ].join("\n");
  }

  var giftForm = $("#gift-form");
  if (giftForm) {
    var giftResult = $("#gift-result");
    var giftPrompt = $("#gift-prompt");
    function refreshGiftPrompt() {
      giftPrompt.value = buildGiftPrompt();
      updatePromptLinks("gift", giftPrompt.value);
    }
    giftForm.addEventListener("submit", function (event) {
      event.preventDefault();
      refreshGiftPrompt();
      giftResult.hidden = false;
      giftResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
      toast("Prompt montado. Abra no seu agente ou copie.");
    });
    giftForm.addEventListener("input", function () {
      if (!giftResult.hidden) refreshGiftPrompt();
    });
    giftPrompt.addEventListener("input", function () {
      updatePromptLinks("gift", giftPrompt.value);
    });
    var giftCopy = $("#gift-copy");
    if (giftCopy) {
      giftCopy.addEventListener("click", function () {
        copyText(giftPrompt.value, "Prompt copiado, com os endereços do atletas.org. É só colar no seu agente.");
      });
    }
  }

  function poemData() {
    var article = $("[data-poema]");
    if (!article) return null;
    return {
      slug: article.getAttribute("data-slug"),
      title: article.getAttribute("data-title"),
      author: article.getAttribute("data-author"),
      status: article.getAttribute("data-status"),
      lang: article.getAttribute("data-lang"),
      idioma: article.getAttribute("data-idioma"),
      pergunta: article.getAttribute("data-pergunta"),
      caminhos: article.getAttribute("data-caminhos"),
      dialogoSlug: article.getAttribute("data-dialogo-slug"),
      dialogoTitle: article.getAttribute("data-dialogo-title"),
      dialogoAuthor: article.getAttribute("data-dialogo-author"),
      mdUrl: article.getAttribute("data-md-url"),
      article: article
    };
  }

  function buildSharePrompt(poem, request, tone) {
    return [
      "Meu pedido, nas minhas palavras:",
      request || "Quero um texto gentil para acompanhar este poema ao enviá-lo a um amigo, sem parecer lição de moral.",
      "",
      "Quero enviar a um amigo o poema “" + poem.title + "”, de " + poem.author + ", da antologia atletas.org. Antes de escrever, leia estes arquivos, nesta ordem:",
      "1. " + SITE + "/llms.txt — o que o atletas.org é (e o que não é);",
      "2. " + SITE + "/regras.md — as regras da antologia, que você deve seguir;",
      "3. " + SITE + "/poemas/" + poem.slug + ".md — o Markdown deste poema: texto, nota de leitura e fonte registrada.",
      "",
      "Escreva para mim:",
      "- Um texto pronto para enviar, em português, no tom " + tone + ", na minha voz — apresentando o poema sem transformar o momento do meu amigo em lição de moral e sem prometer o que o poema não promete.",
      messageLink(poem.slug) + (poem.status === "Trecho" ? " Indique que o poema está publicado como trecho." : ""),
      "- Nunca invente versos, variantes ou dados sobre o autor; se citar um verso, copie-o exatamente como está no arquivo do poema." + (poem.lang === "pt" ? "" : " A tradução em português foi feita para o atletas.org; credite assim se usá-la."),
      "- Entregue o texto em um bloco copiável (bloco de código em Markdown), pronto para eu colar e enviar.",
      "- Depois, entregue uma versão ainda mais curta do mesmo texto, também em bloco copiável, como alternativa.",
      "",
      "Se você não conseguir abrir os arquivos pelas URLs, diga isso claramente e siga esta ordem: primeiro tente de novo os endereços acima; depois tente a página " + SITE + "/ ; por último, peça que eu cole ou anexe aqui o Markdown do poema. Não complete o poema de memória."
    ].join("\n");
  }

  function buildFreePrompt(request, tone) {
    return [
      "Meu pedido, nas minhas palavras:",
      request || "Quero um texto gentil para enviar a um amigo que está atravessando um momento difícil, acompanhado de um poema, sem parecer lição de moral.",
      "",
      "Antes de escrever, leia estes arquivos do atletas.org, nesta ordem:",
      "1. " + SITE + "/llms.txt — o que o atletas.org é (e o que não é), o manifesto e os caminhos de leitura;",
      "2. " + SITE + "/regras.md — as regras da antologia, que você deve seguir;",
      "3. " + SITE + "/poemas.md — o índice das " + TOTAL_POEMAS + " leituras, com o endereço do arquivo Markdown de cada poema.",
      "",
      "Escolha um poema da antologia que sirva ao meu pedido — somente entre os listados em poemas.md, nunca inventando poema, autor ou verso — e abra o arquivo dele (" + SITE + "/poemas/<slug>.md) antes de escrever.",
      "",
      "Escreva para mim:",
      "- Um texto pronto para enviar ao meu amigo, em português, no tom " + tone + ", na minha voz — apresentando o poema escolhido sem transformar o momento dele em lição de moral e sem prometer o que o poema não promete.",
      messageLink(),
      "- Se for trecho, diga que é trecho; se houver tradução, ela foi feita para o atletas.org — credite assim.",
      "- Nunca invente versos ou dados sobre o autor; se citar um verso, copie-o exatamente como está no arquivo do poema.",
      "- Entregue o texto em um bloco copiável (bloco de código em Markdown), pronto para eu colar e enviar.",
      "- Depois, entregue uma versão ainda mais curta do mesmo texto, também em bloco copiável, como alternativa.",
      "- Fora dos blocos, diga em uma ou duas linhas por que escolheu esse poema.",
      "",
      "Se você não conseguir abrir os arquivos pelas URLs, diga isso claramente e siga esta ordem: primeiro tente de novo os endereços acima; depois tente a página " + SITE + "/ ; por último, peça que eu cole ou anexe aqui o conteúdo de llms.txt, regras.md e poemas.md. Não complete de memória nem invente o conteúdo dos arquivos."
    ].join("\n");
  }

  $$("[data-box-amigo]").forEach(function (box) {
    var prefix = box.getAttribute("data-prefixo");
    var context = box.getAttribute("data-contexto");
    var request = $("[data-box-request]", box);
    function currentPrompt() {
      var toneInput = $("[data-box-tone]:checked", box);
      var tone = toneInput ? toneInput.value : "caloroso";
      if (context === "poema") {
        var poem = poemData();
        if (poem) return buildSharePrompt(poem, request.value.trim(), tone);
      }
      return buildFreePrompt(request.value.trim(), tone);
    }
    function refresh() { updatePromptLinks(prefix, currentPrompt()); }
    box.addEventListener("input", refresh);
    box.addEventListener("change", refresh);
    var copyButton = document.getElementById(prefix + "-copy");
    if (copyButton) {
      copyButton.addEventListener("click", function () {
        copyText(currentPrompt(), "Prompt copiado, com o seu pedido. É só colar no seu agente.");
      });
    }
    refresh();
  });

  function buildTalkPrompt(poem) {
    var lines = [
      "Quero conversar sobre o poema “" + poem.title + "”, de " + poem.author + ", da antologia atletas.org.",
      "",
      "Antes de responder, leia estes arquivos, nesta ordem:",
      "1. " + SITE + "/llms.txt — o que o atletas.org é (e o que não é);",
      "2. " + SITE + "/regras.md — as regras da antologia, que você deve seguir;",
      "3. " + SITE + "/poemas/" + poem.slug + ".md — o Markdown deste poema: texto, nota de leitura, fonte e o poema com que ele dialoga.",
      "",
      "Como conduzir a conversa:",
      "- Comece com uma observação breve sobre o poema e uma pergunta para mim. A pergunta que orienta a nota de leitura dele é: “" + poem.pergunta + "”",
      "- Relacione o poema ao esforço de existir e aos caminhos dele na antologia (" + poem.caminhos + "), sem forçar a metáfora esportiva onde ela não cabe.",
      "- Use somente o texto e a fonte registrados no arquivo do poema. Nunca invente versos, variantes, tradução ou dados sobre o autor; ao citar, copie o verso exatamente como está no arquivo" + (poem.status === "Trecho" ? " e lembre que aqui ele está publicado como trecho." : "."),
      poem.lang === "pt"
        ? "- Credite autor e fonte como registrados no arquivo."
        : "- O original está em " + poem.idioma.toLowerCase() + " e a tradução em português foi feita para o atletas.org; quando citar a tradução, credite assim."
    ];
    if (poem.dialogoSlug) {
      lines.push("- Se a conversa pedir, traga o poema em diálogo, “" + poem.dialogoTitle + "”, de " + poem.dialogoAuthor + " (" + SITE + "/poemas/" + poem.dialogoSlug + ".md), inclusive onde os dois discordam.");
    }
    lines.push(
      "- Converse comigo, não faça uma aula: uma ideia de cada vez, perguntas de verdade, espaço para eu discordar.",
      "",
      "Se você não conseguir abrir os arquivos pelas URLs, diga isso claramente e siga esta ordem: primeiro tente de novo os endereços acima; depois tente a página " + SITE + "/ ; por último, peça que eu cole ou anexe aqui o Markdown do poema. Não complete o poema de memória."
    );
    return lines.join("\n");
  }

  var poem = poemData();
  if (poem) {
    var talkToggle = $("[data-talk-toggle]");
    var talkPanel = $("[data-talk-panel]");
    var talkPrompt = $("[data-talk-prompt]");
    if (talkPrompt) {
      talkPrompt.value = buildTalkPrompt(poem);
      updatePromptLinks("talk", talkPrompt.value);
      talkPrompt.addEventListener("input", function () {
        updatePromptLinks("talk", talkPrompt.value);
      });
    }
    if (talkToggle && talkPanel) {
      talkToggle.addEventListener("click", function () {
        talkPanel.hidden = !talkPanel.hidden;
        talkToggle.setAttribute("aria-expanded", String(!talkPanel.hidden));
        if (!talkPanel.hidden) talkPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
    var talkCopy = $("#talk-copy");
    if (talkCopy && talkPrompt) {
      talkCopy.addEventListener("click", function () {
        copyText(talkPrompt.value, "Prompt copiado. É só colar no seu agente.");
      });
    }
    var copyMarkdown = $("[data-copy-md]");
    if (copyMarkdown) {
      copyMarkdown.addEventListener("click", function () {
        fetch(poem.mdUrl)
          .then(function (response) {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.text();
          })
          .then(function (text) {
            copyText(text, "Markdown do poema copiado, pronto para colar ou anexar.");
          })
          .catch(function () {
            toast("Não consegui buscar o Markdown agora; abra o link do poema e copie de lá.");
          });
      });
    }

    var poemText = $("[data-poema-texto]", poem.article);
    var poemSize = 1.22;
    function setPoemSize(delta) {
      poemSize = Math.min(1.6, Math.max(1.02, poemSize + delta));
      if (poemText) poemText.style.setProperty("--poem-size", poemSize + "rem");
    }
    $$("[data-font-minus]").forEach(function (button) {
      button.addEventListener("click", function () { setPoemSize(-0.08); });
    });
    $$("[data-font-plus]").forEach(function (button) {
      button.addEventListener("click", function () { setPoemSize(0.08); });
    });

    var copyPoemButton = $("[data-copy-poema]");
    if (copyPoemButton && poemText) {
      copyPoemButton.addEventListener("click", function () {
        var originalCells = $$(".bilingual-row .orig", poemText);
        var translationCells = $$(".bilingual-row .tr", poemText);
        var body;
        function cellText(cell) {
          var clone = cell.cloneNode(true);
          $$(".col-label", clone).forEach(function (label) { label.remove(); });
          $$("br", clone).forEach(function (br) { br.replaceWith("\n"); });
          return clone.textContent.replace(/[ \t]+\n/g, "\n").replace(/\n[ \t]+/g, "\n").replace(/\n{2,}/g, "\n").trim();
        }
        if (originalCells.length) {
          body = originalCells.map(cellText).join("\n\n")
            + "\n\n— Tradução (feita para o atletas.org) —\n\n"
            + translationCells.map(cellText).join("\n\n");
        } else {
          body = $$("p", poemText).map(function (paragraph) {
            return cellText(paragraph);
          }).join("\n\n");
        }
        copyText(
          poem.title + "\n" + poem.author + "\n\n" + body
            + "\n\n— via atletas.org, uma antologia sobre o esforço de existir\n" + readingUrl(poem.slug),
          "Poema copiado. É só colar e enviar a um amigo."
        );
      });
    }
  }

  /* ---------- arquivos para agentes ---------- */
  function fetchText(url) {
    return fetch(url).then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.text();
    });
  }
  $$("[data-copy-agent-file]").forEach(function (button) {
    button.addEventListener("click", function () {
      var name = button.getAttribute("data-agent-name");
      fetchText(button.getAttribute("data-copy-agent-file"))
        .then(function (text) {
          copyText(text, name + " copiado. É só colar na conversa com o seu agente.");
        })
        .catch(function () {
          toast("Não consegui buscar " + name + " agora; abra o arquivo e copie de lá.");
        });
    });
  });
  $$("[data-download-agent-file]").forEach(function (button) {
    button.addEventListener("click", function () {
      var name = button.getAttribute("data-agent-name");
      fetchText(button.getAttribute("data-download-agent-file"))
        .then(function (text) {
          var blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
          var link = document.createElement("a");
          link.href = URL.createObjectURL(blob);
          link.download = name;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.setTimeout(function () { URL.revokeObjectURL(link.href); }, 2000);
          toast(name + " baixado, pronto para anexar.");
        })
        .catch(function () {
          toast("Não consegui baixar " + name + " agora; abra o arquivo e salve de lá.");
        });
    });
  });
})();
