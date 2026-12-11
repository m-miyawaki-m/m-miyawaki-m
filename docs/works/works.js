(function () {
  "use strict";

  var categories = window.WORKS_CATEGORIES || [];
  var works = window.WORKS || [];
  var MAX_CARD_TAGS = 3;

  var filterBox = document.getElementById("filter-buttons");
  var statusEl = document.getElementById("filter-status");
  var listEl = document.getElementById("works-list");
  var dialog = document.getElementById("work-detail");
  var detailTitle = document.getElementById("detail-title");
  var detailCategory = document.getElementById("detail-category");
  var detailBody = document.getElementById("detail-body");
  var closeBtn = document.getElementById("detail-close");

  var current = "all";
  var lastOpener = null;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") node.textContent = attrs[k];
        else if (k === "className") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function categoryLabel(key) {
    for (var i = 0; i < categories.length; i++) {
      if (categories[i].key === key) return categories[i].label;
    }
    return key;
  }

  function statusBadge(work) {
    return work.verified
      ? null
      : el("span", { className: "badge badge-draft", text: "仮データ" });
  }

  function archView(work, withNotes) {
    var box = el("div", { className: "arch" });
    work.architecture.forEach(function (band, i) {
      if (i > 0) box.appendChild(el("div", { className: "arch-arrow", "aria-hidden": "true", text: "▼" }));
      var name = el("span", { className: "arch-name", text: band.name });
      if (withNotes && band.note) name.appendChild(el("span", { className: "arch-note", text: band.note }));
      box.appendChild(el("div", { className: "arch-band" }, [
        el("span", { className: "arch-role", text: band.role }),
        name
      ]));
    });
    return box;
  }

  function visual(work) {
    if (work.image) {
      return el("img", { className: "card-image", src: work.image, alt: work.imageAlt || "", loading: "lazy" });
    }
    if (work.architecture && work.architecture.length) {
      var arch = archView(work, false);
      arch.setAttribute("role", "img");
      arch.setAttribute("aria-label", "構成：" + work.architecture.map(function (b) {
        return b.role + " " + b.name;
      }).join("、"));
      return arch;
    }
    return el("div", { className: "placeholder", role: "img", "aria-label": "画像準備中" }, [
      el("span", { "aria-hidden": "true", text: "画像準備中" })
    ]);
  }

  function renderFilters() {
    categories.forEach(function (c) {
      var btn = el("button", { type: "button", "data-category": c.key, "aria-pressed": "false", text: c.label });
      btn.addEventListener("click", function () { applyFilter(c.key); });
      filterBox.appendChild(btn);
    });
  }

  function renderCards() {
    works.forEach(function (work) {
      var open = el("button", {
        type: "button", className: "card-open",
        "aria-haspopup": "dialog", "data-id": work.id, text: work.title
      });
      open.addEventListener("click", function () { openDetail(work, open); });

      var tags = el("ul", { className: "tags", "aria-label": "主要技術" });
      work.tags.slice(0, MAX_CARD_TAGS).forEach(function (t) { tags.appendChild(el("li", { text: t })); });

      var card = el("li", { className: "card", "data-category": work.category }, [
        el("div", { className: "card-visual" }, [visual(work)]),
        el("div", { className: "card-body" }, [
          el("p", { className: "card-meta" }, [
            el("span", { text: categoryLabel(work.category) }),
            statusBadge(work)
          ]),
          el("h2", {}, [open]),
          el("p", { className: "card-summary", text: work.summary }),
          tags
        ])
      ]);
      listEl.appendChild(card);
    });
  }

  function applyFilter(key) {
    current = key;
    var shown = 0;
    Array.prototype.forEach.call(filterBox.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-category") === key));
    });
    Array.prototype.forEach.call(listEl.children, function (li) {
      var visible = key === "all" || li.getAttribute("data-category") === key;
      li.hidden = !visible;
      if (visible) shown++;
    });
    statusEl.textContent = "";
    statusEl.appendChild(document.createTextNode("表示中："));
    statusEl.appendChild(el("strong", { text: categoryLabel(key) }));
    statusEl.appendChild(document.createTextNode("（" + shown + "件）"));
  }

  function section(title, content) {
    var frag = document.createDocumentFragment();
    frag.appendChild(el("h3", { text: title }));
    frag.appendChild(content);
    return frag;
  }

  function openDetail(work, opener) {
    lastOpener = opener;
    detailTitle.textContent = work.title;
    detailCategory.textContent = "";
    detailCategory.appendChild(el("span", { text: categoryLabel(work.category) }));
    var badge = statusBadge(work);
    if (badge) detailCategory.appendChild(badge);

    detailBody.textContent = "";

    var overview = el("div");
    if (!work.verified) {
      overview.appendChild(el("p", { className: "note-draft", text: "この作品は見本用の仮データです。内容・技術・リンクは実物と照合していません。" }));
    }
    (work.overview || [work.summary]).forEach(function (p) { overview.appendChild(el("p", { text: p })); });
    if (work.status) overview.appendChild(el("p", { className: "muted", text: "状態：" + work.status }));
    detailBody.appendChild(section("概要", overview));

    var techList = el("ul", { className: "tech-list" });
    (work.tech || work.tags).forEach(function (t) { techList.appendChild(el("li", { text: t })); });
    detailBody.appendChild(section("使用技術", techList));

    if (work.architecture && work.architecture.length) {
      detailBody.appendChild(section("構成", archView(work, true)));
    } else {
      detailBody.appendChild(section("構成", el("p", { className: "muted", text: "構成図は準備中です。" })));
    }

    var links = el("ul", { className: "links" });
    var l = work.verified ? (work.links || {}) : {};
    if (l.github) links.appendChild(el("li", {}, [el("a", { href: l.github, rel: "noopener", text: "GitHub" })]));
    if (l.demo) links.appendChild(el("li", {}, [el("a", { href: l.demo, rel: "noopener", text: "デモ" })]));
    detailBody.appendChild(section("リンク", links.children.length ? links :
      el("p", { className: "muted", text: "公開リンクはありません。" })));

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    closeBtn.focus();
  }

  function closeDetail() {
    if (typeof dialog.close === "function") dialog.close();
    else { dialog.removeAttribute("open"); onClosed(); }
  }

  function onClosed() {
    if (lastOpener && document.contains(lastOpener)) lastOpener.focus();
  }

  closeBtn.addEventListener("click", closeDetail);
  dialog.addEventListener("close", onClosed);
  // 背景（ダイアログの外側）をクリックしても閉じる
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) closeDetail();
  });

  renderFilters();
  renderCards();
  applyFilter(current);
})();
