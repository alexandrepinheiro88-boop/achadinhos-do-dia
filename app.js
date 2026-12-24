(function () {
  "use strict";
  var grade = document.getElementById("grade");
  var busca = document.getElementById("busca");
  var filtros = document.getElementById("filtros");
  var status = document.getElementById("status");
  var vazio = document.getElementById("vazio");
  var produtos = [];
  var categoriaAtiva = "Todos";

  function normalizar(texto) {
    return String(texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function escapar(texto) {
    var div = document.createElement("div");
    div.textContent = String(texto || "");
    return div.innerHTML;
  }

  function linkSeguro(url) {
    return /^https:\/\//.test(String(url || "")) ? url : "#";
  }

  function renderFiltros() {
    var categorias = ["Todos"];
    produtos.forEach(function (p) {
      if (p.categoria && categorias.indexOf(p.categoria) === -1) categorias.push(p.categoria);
    });
    filtros.innerHTML = "";
    categorias.forEach(function (cat) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filtro" + (cat === categoriaAtiva ? " ativo" : "");
      btn.textContent = cat;
      btn.addEventListener("click", function () {
        categoriaAtiva = cat;
        renderFiltros();
        render();
      });
      filtros.appendChild(btn);
    });
  }

  function render() {
    var termo = normalizar(busca.value);
    var visiveis = produtos.filter(function (p) {
      var naCategoria = categoriaAtiva === "Todos" || p.categoria === categoriaAtiva;
      var noTermo = !termo || normalizar(p.nome + " " + p.categoria + " " + p.descricao).indexOf(termo) !== -1;
      return naCategoria && noTermo;
    });
    grade.innerHTML = visiveis.map(function (p) {
      return '<article class="cartao">' +
        (p.imagem ? '<a class="foto" href="' + escapar(linkSeguro(p.link_afiliado)) + '" target="_blank" rel="noopener sponsored"><img src="' + escapar(linkSeguro(p.imagem)) + '" alt="' + escapar(p.nome) + '" loading="lazy"></a>' : "") +
        '<span class="ambiente">' + escapar(p.categoria || "Casa") + "</span>" +
        "<h2>" + escapar(p.nome) + "</h2>" +
        "<p>" + escapar(p.descricao || "") + "</p>" +
        (p.data ? '<span class="data">Achadinho de ' + escapar(p.data) + "</span>" : "") +
        '<a class="botao" href="' + escapar(linkSeguro(p.link_afiliado)) + '" target="_blank" rel="noopener sponsored">Ver na Shopee</a>' +
        "</article>";
    }).join("");
    vazio.hidden = visiveis.length > 0;
    status.textContent = visiveis.length + (visiveis.length === 1 ? " achadinho" : " achadinhos");
  }

  function usarLocais() {
    produtos = window.ACHADINHOS_LOCAIS || [];
    renderFiltros();
    render();
  }

  function tentarSupabase() {
    var cfg = window.ACHADINHOS_CONFIG;
    if (!cfg || !cfg.supabaseUrl || !cfg.supabaseAnonKey ||
        cfg.supabaseUrl.indexOf("SEU-PROJETO") !== -1) {
      usarLocais();
      return;
    }
    fetch(cfg.supabaseUrl.replace(/\/$/, "") + "/rest/v1/produtos?select=nome,categoria,descricao,link_afiliado,created_at&order=created_at.desc", {
      headers: { apikey: cfg.supabaseAnonKey, Authorization: "Bearer " + cfg.supabaseAnonKey }
    }).then(function (resp) {
      if (!resp.ok) throw new Error("Supabase respondeu " + resp.status);
      return resp.json();
    }).then(function (linhas) {
      if (!Array.isArray(linhas) || linhas.length === 0) throw new Error("sem produtos");
      produtos = linhas;
      renderFiltros();
      render();
    }).catch(function () {
      usarLocais(); // sem Supabase o site continua funcionando com os dados locais
    });
  }

  busca.addEventListener("input", render);
  tentarSupabase();
})();
