// 型番一覧の描画と絞り込み検索
// リクエストはGoogleフォームで受け付けます（このファイルに送信処理はありません）。

(function () {
  "use strict";

  var FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScdNTz13G0jNvjX9Z991T61-ige5meaj-dsQjXiwvkobkLpyg/viewform";

  var grid = document.getElementById("product-grid");
  var searchInput = document.getElementById("search");
  var resultCount = document.getElementById("result-count");
  var noResults = document.getElementById("no-results");

  function formatPrice(n) {
    return "¥" + n.toLocaleString("ja-JP");
  }

  function renderProducts(list) {
    grid.innerHTML = "";
    list.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "card";

      var model = document.createElement("div");
      model.className = "model";
      model.textContent = p.model;

      var maker = document.createElement("div");
      maker.className = "maker";
      maker.textContent = p.maker;

      var item = document.createElement("div");
      item.className = "item-name";
      item.textContent = p.item;

      var condition = document.createElement("div");
      condition.className = "small";
      condition.textContent = "相場データ上の状態：" + p.condition;

      var price = document.createElement("div");
      price.className = "price";
      price.textContent = formatPrice(p.price);
      var tax = document.createElement("span");
      tax.className = "tax";
      tax.textContent = "（税込・相場の参考）";
      price.appendChild(tax);

      var statusWrap = document.createElement("div");
      var status = document.createElement("span");
      status.className = "status";
      status.textContent = "在庫確認を受け付けています";
      statusWrap.appendChild(status);

      var stockNote = document.createElement("div");
      stockNote.className = "stock-note";
      stockNote.textContent = "この型番を探していますか？ 在庫を確認して回答します";

      var btn = document.createElement("a");
      btn.className = "btn-order";
      btn.href = FORM_URL;
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.textContent = "在庫確認をリクエストする";

      card.appendChild(model);
      card.appendChild(maker);
      card.appendChild(item);
      card.appendChild(condition);
      card.appendChild(price);
      card.appendChild(statusWrap);
      card.appendChild(stockNote);
      card.appendChild(btn);
      grid.appendChild(card);
    });

    resultCount.textContent = list.length + "件を表示";
    noResults.hidden = list.length !== 0;
  }

  function applyFilter() {
    var q = searchInput.value.trim().toLowerCase();
    if (!q) {
      renderProducts(PRODUCTS);
      return;
    }
    var filtered = PRODUCTS.filter(function (p) {
      return (
        p.model.toLowerCase().indexOf(q) !== -1 ||
        p.maker.toLowerCase().indexOf(q) !== -1 ||
        p.item.toLowerCase().indexOf(q) !== -1
      );
    });
    renderProducts(filtered);
  }

  searchInput.addEventListener("input", applyFilter);

  renderProducts(PRODUCTS);
})();
