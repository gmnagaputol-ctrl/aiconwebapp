(function () {
  "use strict";

  var content = window.AiconContent ? window.AiconContent.get() : null;
  if (!content) return;

  // Render dynamic content into the page
  function renderPage() {
    // 1. Hero
    var heroCopy = document.querySelector(".hero-copy");
    if (heroCopy) {
      var eyebrow = heroCopy.querySelector(".eyebrow");
      if (eyebrow) eyebrow.textContent = content.hero.eyebrow;
      var h1 = heroCopy.querySelector("h1");
      if (h1) h1.innerHTML = content.hero.headline;
      var lede = heroCopy.querySelector(".lede");
      if (lede) lede.textContent = content.hero.lede;

      var statsList = heroCopy.querySelector(".hero-stats");
      if (statsList && content.hero.stats) {
        statsList.innerHTML = content.hero.stats.map(function (s) {
          return "<li><strong>" + s.value + "</strong><span>" + s.label + "</span></li>";
        }).join("");
      }
    }

    var heroImg = document.querySelector(".plate img");
    if (heroImg && content.hero.image) {
      heroImg.src = content.hero.image;
    }

    // 2. Product Tabs & Panels
    var tabsContainer = document.querySelector(".menu-tabs");
    var menuContainer = document.querySelector(".menu .container");
    if (tabsContainer && menuContainer) {
      // Find currently active tab
      var activeTab = document.querySelector(".tab.is-active");
      var activeTabId = activeTab ? activeTab.dataset.tab : (content.products[0] ? content.products[0].id : "");

      // Render tab buttons
      tabsContainer.innerHTML = content.products.map(function (cat, idx) {
        var isActive = cat.id === activeTabId || (!activeTabId && idx === 0);
        return '<button class="tab ' + (isActive ? 'is-active' : '') + '" role="tab" aria-selected="' + isActive + '" data-tab="' + cat.id + '">' + cat.name + '</button>';
      }).join("");

      // Render panels
      // Remove existing panels
      document.querySelectorAll(".menu-panel").forEach(function (p) { p.remove(); });

      var menuNote = document.querySelector(".menu-note");
      content.products.forEach(function (cat, idx) {
        var isActive = cat.id === activeTabId || (!activeTabId && idx === 0);
        var panel = document.createElement("div");
        panel.className = "menu-panel " + (isActive ? "is-active" : "");
        panel.id = "panel-" + cat.id;
        panel.setAttribute("role", "tabpanel");
        if (!isActive) panel.hidden = true;

        panel.innerHTML = cat.items.map(function (item) {
          var tagsHtml = (item.tags || []).map(function (t) {
            return '<span class="tag ' + (t.type || "") + '">' + t.text + '</span>';
          }).join("");

          return '<article class="product reveal is-shown" data-id="' + item.id + '">' +
            '<img src="' + item.image + '" alt="' + item.title + '" />' +
            '<div class="product-body">' +
              '<div class="product-row"><h3>' + item.title + '</h3><span class="price">' + item.price + '</span></div>' +
              '<p>' + item.description + '</p>' +
              '<div class="tags">' + tagsHtml + '</div>' +
            '</div>' +
          '</article>';
        }).join("");

        if (menuNote) {
          menuContainer.insertBefore(panel, menuNote);
        } else {
          menuContainer.appendChild(panel);
        }
      });

      // Re-attach tab click events
      tabsContainer.querySelectorAll(".tab").forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabsContainer.querySelectorAll(".tab").forEach(function (t) {
            t.classList.remove("is-active");
            t.setAttribute("aria-selected", "false");
          });
          tab.classList.add("is-active");
          tab.setAttribute("aria-selected", "true");
          document.querySelectorAll(".menu-panel").forEach(function (p) {
            var show = p.id === "panel-" + tab.dataset.tab;
            p.classList.toggle("is-active", show);
            p.hidden = !show;
          });
        });
      });
    }
  }

  // Create Editor UI
  function setupEditor() {
    // 1. Floating Toggle Button
    var toggleBtn = document.createElement("button");
    toggleBtn.className = "editor-toggle-btn";
    toggleBtn.innerHTML = '✏️ <span>Edit Content &amp; Images</span>';
    toggleBtn.setAttribute("aria-label", "Open content and image editor");
    document.body.appendChild(toggleBtn);

    // 2. Drawer Structure
    var drawer = document.createElement("div");
    drawer.className = "editor-drawer";
    drawer.innerHTML =
      '<div class="editor-backdrop"></div>' +
      '<div class="editor-panel">' +
        '<div class="editor-header">' +
          '<h2><span>❄️</span> Edit Content &amp; Images</h2>' +
          '<button class="editor-close" aria-label="Close editor">&times;</button>' +
        '</div>' +
        '<div class="editor-nav">' +
          '<button class="editor-tab is-active" data-ed-tab="products">📦 Products</button>' +
          '<button class="editor-tab" data-ed-tab="hero">🌟 Hero Section</button>' +
          '<button class="editor-tab" data-ed-tab="settings">💾 Export / Reset</button>' +
        '</div>' +
        '<div class="editor-body">' +
          '<!-- PRODUCTS TAB -->' +
          '<div class="editor-tab-pane is-active" id="ed-pane-products">' +
            '<div class="ed-field-group">' +
              '<label class="ed-label">Category</label>' +
              '<select class="ed-select" id="ed-category-select"></select>' +
            '</div>' +
            '<div id="ed-items-list" style="display:flex; flex-direction:column; gap:16px;"></div>' +
            '<button class="ed-btn-sm" id="ed-add-product" style="margin-top:10px; align-self:flex-start;">+ Add New Product</button>' +
          '</div>' +
          '<!-- HERO TAB -->' +
          '<div class="editor-tab-pane" id="ed-pane-hero">' +
            '<div class="ed-field-group">' +
              '<label class="ed-label">Hero Badge / Eyebrow</label>' +
              '<input type="text" class="ed-input" id="ed-hero-eyebrow" />' +
            '</div>' +
            '<div class="ed-field-group">' +
              '<label class="ed-label">Main Headline</label>' +
              '<input type="text" class="ed-input" id="ed-hero-headline" />' +
            '</div>' +
            '<div class="ed-field-group">' +
              '<label class="ed-label">Description Text</label>' +
              '<textarea class="ed-textarea" id="ed-hero-lede" rows="3"></textarea>' +
            '</div>' +
            '<div class="ed-field-group">' +
              '<label class="ed-label">Hero Image (URL or Upload)</label>' +
              '<div style="display:flex; gap:10px; align-items:center; margin-bottom:8px;">' +
                '<img id="ed-hero-img-preview" src="" style="width:60px; height:60px; border-radius:10px; object-fit:cover; background:#141316; border:1px solid rgba(255,255,255,.2);"/>' +
                '<input type="file" id="ed-hero-file" accept="image/*" style="display:none;" />' +
                '<button type="button" class="ed-btn-sm" id="ed-hero-upload-btn">Upload Image</button>' +
              '</div>' +
              '<input type="text" class="ed-input" id="ed-hero-img-url" placeholder="Or paste image URL" />' +
            '</div>' +
          '</div>' +
          '<!-- SETTINGS TAB -->' +
          '<div class="editor-tab-pane" id="ed-pane-settings">' +
            '<p style="color:#a89f9b; font-size:.9rem;">All changes save automatically to your browser (localStorage). You can export your data as JSON or reset back to default at any time.</p>' +
            '<div style="display:flex; flex-direction:column; gap:10px;">' +
              '<button class="ed-btn-secondary" id="ed-export-btn">Download content.json</button>' +
              '<button class="ed-btn-secondary" id="ed-copy-btn">Copy JSON to Clipboard</button>' +
              '<button class="ed-btn-danger ed-btn-sm" id="ed-reset-btn" style="padding:10px; margin-top:14px;">Reset All Changes to Defaults</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ed-footer">' +
          '<button class="ed-btn-primary" id="ed-save-close">Save &amp; Close</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(drawer);

    // Event Handlers for open/close
    function openDrawer() {
      populateEditorFields();
      drawer.classList.add("is-open");
    }
    function closeDrawer() {
      drawer.classList.remove("is-open");
    }

    toggleBtn.addEventListener("click", openDrawer);
    drawer.querySelector(".editor-close").addEventListener("click", closeDrawer);
    drawer.querySelector(".editor-backdrop").addEventListener("click", closeDrawer);
    drawer.querySelector("#ed-save-close").addEventListener("click", function () {
      window.AiconContent.save(content);
      renderPage();
      closeDrawer();
    });

    // Tab switching inside editor
    var editorTabs = drawer.querySelectorAll(".editor-tab");
    editorTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        editorTabs.forEach(function (t) { t.classList.remove("is-active"); });
        tab.classList.add("is-active");
        drawer.querySelectorAll(".editor-tab-pane").forEach(function (pane) {
          pane.classList.toggle("is-active", pane.id === "ed-pane-" + tab.dataset.edTab);
        });
      });
    });

    // Populate Category selector
    var catSelect = drawer.querySelector("#ed-category-select");
    function updateCategoryDropdown() {
      catSelect.innerHTML = content.products.map(function (c) {
        return '<option value="' + c.id + '">' + c.name + '</option>';
      }).join("");
    }
    updateCategoryDropdown();

    catSelect.addEventListener("change", function () {
      renderCategoryItems(catSelect.value);
    });

    // Populate Product Items for selected category
    function renderCategoryItems(catId) {
      var cat = content.products.find(function (c) { return c.id === catId; });
      var list = drawer.querySelector("#ed-items-list");
      if (!cat) return;

      list.innerHTML = cat.items.map(function (item, idx) {
        return '<div class="ed-item-card" data-idx="' + idx + '">' +
          '<div class="ed-item-top">' +
            '<img class="ed-img-preview" src="' + item.image + '" alt="" id="item-img-preview-' + idx + '" />' +
            '<div class="ed-item-fields">' +
              '<input type="text" class="ed-input item-title" value="' + item.title.replace(/"/g, '&quot;') + '" placeholder="Product name" />' +
              '<input type="text" class="ed-input item-price" value="' + item.price.replace(/"/g, '&quot;') + '" placeholder="Price" />' +
            '</div>' +
          '</div>' +
          '<textarea class="ed-textarea item-desc" rows="2" placeholder="Description">' + item.description + '</textarea>' +
          '<div class="ed-img-picker">' +
            '<div style="font-size:.75rem; color:#a89f9b; font-weight:600;">IMAGE SOURCE:</div>' +
            '<div class="ed-img-btns">' +
              '<input type="file" class="item-file-input" accept="image/*" style="display:none;" id="file-input-' + idx + '" />' +
              '<button type="button" class="ed-btn-sm btn-upload-item" data-idx="' + idx + '">Upload File</button>' +
              '<input type="text" class="ed-input item-img-url" style="flex:1; padding:6px 10px; font-size:.8rem;" value="' + item.image + '" placeholder="Or paste image URL" />' +
            '</div>' +
          '</div>' +
          '<div style="display:flex; justify-content:space-between; align-items:center;">' +
            '<input type="text" class="ed-input item-tags" style="flex:1; margin-right:10px; font-size:.8rem; padding:6px 10px;" value="' + (item.tags || []).map(function(t){return t.text;}).join(', ') + '" placeholder="Tags (comma separated, e.g. New, Premium)" />' +
            '<button type="button" class="ed-btn-sm ed-btn-danger btn-delete-item" data-idx="' + idx + '">Delete</button>' +
          '</div>' +
        '</div>';
      }).join("");

      // Wire up item events
      list.querySelectorAll(".ed-item-card").forEach(function (card) {
        var idx = parseInt(card.dataset.idx, 10);
        var item = cat.items[idx];

        var titleInput = card.querySelector(".item-title");
        var priceInput = card.querySelector(".item-price");
        var descInput = card.querySelector(".item-desc");
        var urlInput = card.querySelector(".item-img-url");
        var tagsInput = card.querySelector(".item-tags");
        var fileInput = card.querySelector(".item-file-input");
        var uploadBtn = card.querySelector(".btn-upload-item");
        var preview = card.querySelector(".ed-img-preview");
        var deleteBtn = card.querySelector(".btn-delete-item");

        titleInput.addEventListener("input", function () { item.title = titleInput.value; autoSave(); });
        priceInput.addEventListener("input", function () { item.price = priceInput.value; autoSave(); });
        descInput.addEventListener("input", function () { item.description = descInput.value; autoSave(); });

        urlInput.addEventListener("input", function () {
          item.image = urlInput.value;
          preview.src = item.image;
          autoSave();
        });

        tagsInput.addEventListener("input", function () {
          var raw = tagsInput.value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
          item.tags = raw.map(function (t) {
            var lower = t.toLowerCase();
            var type = "";
            if (lower.indexOf("new") >= 0) type = "new";
            else if (lower.indexOf("premium") >= 0) type = "premium";
            return { text: t, type: type };
          });
          autoSave();
        });

        uploadBtn.addEventListener("click", function () { fileInput.click(); });
        fileInput.addEventListener("change", function () {
          if (fileInput.files && fileInput.files[0]) {
            var reader = new FileReader();
            reader.onload = function (e) {
              item.image = e.target.result;
              urlInput.value = item.image.substring(0, 40) + "...";
              preview.src = item.image;
              autoSave();
            };
            reader.readAsDataURL(fileInput.files[0]);
          }
        });

        deleteBtn.addEventListener("click", function () {
          if (confirm("Delete " + item.title + "?")) {
            cat.items.splice(idx, 1);
            autoSave();
            renderCategoryItems(catId);
          }
        });
      });
    }

    // Add Product Button
    drawer.querySelector("#ed-add-product").addEventListener("click", function () {
      var catId = catSelect.value;
      var cat = content.products.find(function (c) { return c.id === catId; });
      if (!cat) return;
      cat.items.push({
        id: "item_" + Date.now(),
        title: "New Product",
        price: "$1,299.00",
        image: "assets/part-indoor-1.svg",
        description: "High-efficiency air conditioning unit.",
        tags: [{ text: "New", type: "" }]
      });
      autoSave();
      renderCategoryItems(catId);
    });

    // Populate Hero Fields
    function populateHeroFields() {
      drawer.querySelector("#ed-hero-eyebrow").value = content.hero.eyebrow;
      drawer.querySelector("#ed-hero-headline").value = content.hero.headline;
      drawer.querySelector("#ed-hero-lede").value = content.hero.lede;
      drawer.querySelector("#ed-hero-img-url").value = content.hero.image;
      drawer.querySelector("#ed-hero-img-preview").src = content.hero.image;

      drawer.querySelector("#ed-hero-eyebrow").addEventListener("input", function () {
        content.hero.eyebrow = this.value;
        autoSave();
      });
      drawer.querySelector("#ed-hero-headline").addEventListener("input", function () {
        content.hero.headline = this.value;
        autoSave();
      });
      drawer.querySelector("#ed-hero-lede").addEventListener("input", function () {
        content.hero.lede = this.value;
        autoSave();
      });
      drawer.querySelector("#ed-hero-img-url").addEventListener("input", function () {
        content.hero.image = this.value;
        drawer.querySelector("#ed-hero-img-preview").src = this.value;
        autoSave();
      });

      var heroFile = drawer.querySelector("#ed-hero-file");
      drawer.querySelector("#ed-hero-upload-btn").addEventListener("click", function () {
        heroFile.click();
      });
      heroFile.addEventListener("change", function () {
        if (heroFile.files && heroFile.files[0]) {
          var reader = new FileReader();
          reader.onload = function (e) {
            content.hero.image = e.target.result;
            drawer.querySelector("#ed-hero-img-url").value = content.hero.image.substring(0, 40) + "...";
            drawer.querySelector("#ed-hero-img-preview").src = content.hero.image;
            autoSave();
          };
          reader.readAsDataURL(heroFile.files[0]);
        }
      });
    }

    // Populate all fields on open
    function populateEditorFields() {
      updateCategoryDropdown();
      renderCategoryItems(catSelect.value);
      populateHeroFields();
    }

    // Auto-save & live DOM update
    function autoSave() {
      window.AiconContent.save(content);
      renderPage();
    }

    // Settings actions
    drawer.querySelector("#ed-export-btn").addEventListener("click", function () {
      var dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(content, null, 2));
      var dl = document.createElement("a");
      dl.setAttribute("href", dataStr);
      dl.setAttribute("download", "aicon-content.json");
      dl.click();
    });

    drawer.querySelector("#ed-copy-btn").addEventListener("click", function () {
      navigator.clipboard.writeText(JSON.stringify(content, null, 2)).then(function () {
        alert("Configuration JSON copied to clipboard!");
      });
    });

    drawer.querySelector("#ed-reset-btn").addEventListener("click", function () {
      if (confirm("Are you sure you want to reset all edits to default?")) {
        window.AiconContent.reset();
        content = window.AiconContent.get();
        populateEditorFields();
        renderPage();
        alert("Reset to defaults!");
      }
    });
  }

  // Initial boot
  document.addEventListener("DOMContentLoaded", function () {
    renderPage();
    setupEditor();
  });
})();