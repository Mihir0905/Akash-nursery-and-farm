(function () {
  const CATALOG = window.CATALOG || [];
  const HERO = window.HERO || [];
  const KEY = "akash-nursery-list";

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  function loadList() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (err) { return []; }
  }

  function saveList(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    paintBadge();
    paintDrawer();
    paintPicks();
  }

  function list() { return loadList(); }

  function addItem(item) {
    const items = loadList();
    const found = items.find((entry) => entry.id === item.id);
    if (found) found.qty += 1;
    else items.push({ id: item.id, name: item.name, category: item.category, src: item.src, qty: 1 });
    saveList(items);
    toast(item.name + " added to your list");
  }

  function changeQty(id, delta) {
    const items = loadList().map((entry) => entry.id === id ? { ...entry, qty: entry.qty + delta } : entry)
      .filter((entry) => entry.qty > 0);
    saveList(items);
  }

  function toast(message) {
    const node = $("#toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => node.classList.remove("show"), 1800);
  }

  function paintBadge() {
    const count = loadList().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((node) => {
      node.textContent = String(count);
    });
  }

  function mountFooter() {
    const sheet = document.querySelector(".sheet");
    if (!sheet) return;
    sheet.querySelectorAll("footer.footer").forEach((node) => node.remove());
    sheet.insertAdjacentHTML("beforeend", `
      <footer class="footer">
        <div class="footer-top">
          <div class="footer-brand">
            <strong>Akash</strong>
            <small>Nursery &amp; Farm</small>
            <p>Plants for the home, the front garden and the farm.</p>
            <a class="insta" href="https://www.instagram.com/akash_nursery_and_farm/" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                <circle cx="12" cy="12" r="4"></circle>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle>
              </svg>
            </a>
          </div>
          <nav class="footer-links">
            <h4>Quick Links</h4>
            <a href="index.html">Home</a>
            <a href="products.html">Product</a>
            <a href="contact.html">Contact Us</a>
            <a href="about.html">About Us</a>
          </nav>
          <div class="footer-contact">
            <h4>Contact</h4>
            <a href="https://www.google.com/maps/search/?api=1&query=Aavkar+Hall+Ghodasar+Canal+Rd+Maninagar+Ahmedabad" target="_blank" rel="noopener">Aavkar Hall, XJP6+V8X, Ghodasar Canal Rd, Laxmi Colony, Prakash Nagar, Maninagar, Ahmedabad</a>
            <a href="tel:+918141057934">+91 81410 57934</a>
            <a href="mailto:ashishkushwaha2346@gmail.com">ashishkushwaha2346@gmail.com</a>
            <a href="https://www.instagram.com/akash_nursery_and_farm/" target="_blank" rel="noopener">@akash_nursery_and_farm</a>
          </div>
        </div>
        <p class="footer-bottom">© 2026 Akash Nursery and Farm. All rights reserved.</p>
      </footer>
    `);
  }

  function mountFooter() {
    const sheet = document.querySelector(".sheet");
    if (!sheet) return;
    sheet.querySelectorAll("footer.footer").forEach((node) => node.remove());
    sheet.insertAdjacentHTML("beforeend", `
      <footer class="footer">
        <div class="footer-top">
          <div class="footer-brand">
            <strong>Akash</strong>
            <small>Nursery &amp; Farm</small>
            <p>Plants for the home, the front garden and the farm.</p>
            <a class="insta" href="https://www.instagram.com/akash_nursery_and_farm/" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                <circle cx="12" cy="12" r="4"></circle>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle>
              </svg>
            </a>
          </div>
          <nav class="footer-links">
            <h4>Quick Links</h4>
            <a href="index.html">Home</a>
            <a href="products.html">Product</a>
            <a href="contact.html">Contact Us</a>
            <a href="about.html">About Us</a>
          </nav>
          <div class="footer-contact">
            <h4>Contact</h4>
            <a href="https://www.google.com/maps/search/?api=1&query=Aavkar+Hall+Ghodasar+Canal+Rd+Maninagar+Ahmedabad" target="_blank" rel="noopener">Aavkar Hall, XJP6+V8X, Ghodasar Canal Rd, Laxmi Colony, Prakash Nagar, Maninagar, Ahmedabad</a>
            <a href="tel:+918141057934">+91 81410 57934</a>
            <a href="mailto:ashishkushwaha2346@gmail.com">ashishkushwaha2346@gmail.com</a>
            <a href="https://www.instagram.com/akash_nursery_and_farm/" target="_blank" rel="noopener">@akash_nursery_and_farm</a>
          </div>
        </div>
        <p class="footer-bottom">© 2026 Akash Nursery and Farm. All rights reserved.</p>
      </footer>
    `);
  }

  function mountChrome() {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="overlay" id="overlay"></div>
      <aside class="drawer" id="drawer" aria-hidden="true">
        <header>
          <h2>Your list</h2>
          <button class="icon-btn" id="close-cart" aria-label="Close list">✕</button>
        </header>
        <div class="body" id="drawer-body"></div>
        <footer>
          <button class="ghost" id="clear-list" type="button">Clear</button>
          <a href="contact.html">Send enquiry</a>
        </footer>
      </aside>
      <div class="modal" id="viewer" role="dialog" aria-modal="true" aria-label="Plant photo">
        <div class="modal-card">
          <button class="close-x" id="close-viewer" aria-label="Close">✕</button>
          <img class="main" id="viewer-img" alt="">
          <div class="modal-copy">
            <p class="kicker" id="viewer-kicker"></p>
            <h3 id="viewer-title"></h3>
            <p class="page-lede" id="viewer-blurb"></p>
            <p class="price" style="margin-top:18px">On request</p>
            <div><button class="send" id="viewer-add" type="button">Add to list</button></div>
            <div class="thumbs" id="viewer-thumbs"></div>
          </div>
        </div>
      </div>
      <div class="toast" id="toast" role="status"></div>
    `);

    $("#open-cart")?.addEventListener("click", openDrawer);
    $("#close-cart").addEventListener("click", closeDrawer);
    $("#overlay").addEventListener("click", () => { closeDrawer(); closeViewer(); });
    $("#clear-list").addEventListener("click", () => saveList([]));
    $("#close-viewer").addEventListener("click", closeViewer);
    $("#viewer").addEventListener("click", (event) => {
      if (event.target.id === "viewer") closeViewer();
    });
    $("#menu-btn")?.addEventListener("click", () => $("#nav-links").classList.toggle("open"));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") { closeDrawer(); closeViewer(); }
      if (!$("#viewer").classList.contains("open")) return;
      if (event.key === "ArrowRight") stepViewer(1);
      if (event.key === "ArrowLeft") stepViewer(-1);
    });
    paintBadge();
    paintDrawer();
  }

  function openDrawer() {
    $("#drawer").classList.add("open");
    $("#drawer").setAttribute("aria-hidden", "false");
    $("#overlay").classList.add("show");
    paintDrawer();
  }

  function closeDrawer() {
    $("#drawer")?.classList.remove("open");
    $("#drawer")?.setAttribute("aria-hidden", "true");
    if (!$("#viewer")?.classList.contains("open")) $("#overlay")?.classList.remove("show");
  }

  function paintDrawer() {
    const body = $("#drawer-body");
    if (!body) return;
    const items = loadList();
    if (!items.length) {
      body.innerHTML = `<p class="empty">Your list is empty. Add plants from the collection, then send an enquiry.</p>`;
      return;
    }
    body.innerHTML = items.map((item) => `
      <article class="line">
        <img src="${esc(item.src)}" alt="">
        <div>
          <strong>${esc(item.name)}</strong>
          <p>${esc(item.category)}</p>
        </div>
        <div class="qty">
          <button type="button" data-qty="${esc(item.id)}" data-d="-1" aria-label="Decrease">−</button>
          <span>${item.qty}</span>
          <button type="button" data-qty="${esc(item.id)}" data-d="1" aria-label="Increase">+</button>
        </div>
      </article>
    `).join("");
    body.querySelectorAll("[data-qty]").forEach((button) => {
      button.addEventListener("click", () => changeQty(button.dataset.qty, Number(button.dataset.d)));
    });
  }

  function categoryById(id) {
    return CATALOG.find((category) => category.id === id);
  }

  const CARD_POS = {
    "indoor-plant": "50% 100%",
    "indoor-plant-table": "50% 38%",
    "indoor-plant-variator": "50% 55%",
    "showpiece-plant": "50% 20%",
    "dax-plant": "50% 35%",
    "bamboo-plant-set": "50% 40%",
    "adenium-bonsai": "50% 40%",
    "z-plant-bonsai": "50% 40%",
    "date-palm": "50% 40%",
    "morgan-bill-variator": "50% 40%",
    "outdoor-front": "50% 40%",
    "outdoor-plant-full-sunlight": "50% 100%",
    "ceramic-pot": "50% 40%",
    "ceramic-tulsi-pot": "50% 40%",
    "pot": "50% 40%"
  };

  function cardHtml(category, compact) {
    const photo = category.items[0];
    const pos = CARD_POS[category.id] || "center 40%";
    return `
      <a class="${compact ? "mini" : "feature"}" href="products.html?cat=${encodeURIComponent(category.id)}">
        <p class="kicker">${esc(category.kicker)}</p>
        <h3>${esc(category.name)}</h3>
        <p>${esc(category.blurb)}</p>
        <p class="price">On request</p>
        <img src="${esc(photo.src)}" alt="${esc(category.name)}" style="object-position:${pos};${category.id === 'outdoor-full-sunlight' ? 'height:100%;' : ''}">
      </a>`;
  }

  function initHome() {
    const features = $("#feature-grid");
    const grid = $("#collection-grid");
    if (features) {
      const ids = window.FEATURES || [];
      features.innerHTML = ids.map((id) => categoryById(id)).filter(Boolean).map((category) => cardHtml(category, false)).join("");
    }
    if (grid) {
      let html = CATALOG.map((category) => cardHtml(category, true)).join("");
      if (CATALOG.length % 2 === 1) {
        html += `
          <a class="mini-cta" href="contact.html">
            <p class="kicker">Need something else?</p>
            <h3>Can't find your plant?</h3>
            <p>Tell us what you need. We will check our nursery stock for you.</p>
            <span class="cta-btn">Send enquiry</span>
          </a>`;
      }
      grid.innerHTML = html;
    }
    initHero();
  }

  function initHero() {
    const img = $("#hero-img");
    if (!img || !HERO.length) return;
    let index = 0;
    let timer = 0;

    function upcoming(step) {
      return HERO[(index + step + HERO.length) % HERO.length];
    }

    function render() {
      const current = HERO[index];
      const next = upcoming(1);
      img.style.opacity = "0";
      const apply = () => {
        img.src = current.src;
        img.alt = current.title;
        img.style.opacity = "1";
      };
      if (img.complete && img.getAttribute("src")) setTimeout(apply, 160);
      else apply();
      $("#slide-no").textContent = String(index + 1).padStart(2, "0");
      $("#next-title").textContent = next.title;
      $("#next-sub").textContent = next.sub;
    }

    function go(delta) {
      index = (index + delta + HERO.length) % HERO.length;
      render();
      restart();
    }

    function restart() {
      clearInterval(timer);
      timer = setInterval(() => go(1), 5200);
    }

    $("#hero-next").addEventListener("click", () => go(1));
    $("#hero-prev").addEventListener("click", () => go(-1));
    render();
    restart();
  }

  const viewer = { items: [], index: 0, category: null };

  function openViewer(category, index) {
    viewer.category = category;
    viewer.items = category.items;
    viewer.index = index;
    paintViewer();
    $("#viewer").classList.add("open");
    $("#overlay").classList.add("show");
  }

  function closeViewer() {
    $("#viewer")?.classList.remove("open");
    if (!$("#drawer")?.classList.contains("open")) $("#overlay")?.classList.remove("show");
  }

  function stepViewer(delta) {
    if (!viewer.items.length) return;
    viewer.index = (viewer.index + delta + viewer.items.length) % viewer.items.length;
    paintViewer();
  }

  function paintViewer() {
    const item = viewer.items[viewer.index];
    if (!item) return;
    $("#viewer-img").src = item.src;
    $("#viewer-img").alt = item.name;
    $("#viewer-kicker").textContent = viewer.category.kicker;
    $("#viewer-title").textContent = item.name;
    $("#viewer-blurb").textContent = viewer.category.blurb;
    $("#viewer-thumbs").innerHTML = viewer.items.map((photo, i) => `
      <button type="button" class="${i === viewer.index ? "on" : ""}" data-jump="${i}">
        <img src="${esc(photo.src)}" alt="">
      </button>
    `).join("");
    $("#viewer-thumbs").querySelectorAll("[data-jump]").forEach((button) => {
      button.addEventListener("click", () => {
        viewer.index = Number(button.dataset.jump);
        paintViewer();
      });
    });
    $("#viewer-add").onclick = () => addItem({
      id: item.id,
      name: item.name,
      category: viewer.category.name,
      src: item.src
    });
  }

  function initProducts() {
    const grid = $("#product-grid");
    if (!grid) return;
    const params = new URLSearchParams(location.search);
    let group = params.get("group") || "all";
    let cat = params.get("cat") || "";
    const filters = $("#filters");
    const groups = [
      ["all", "All"],
      ["indoor", "Indoor"],
      ["outdoor", "Outdoor"],
      ["bonsai", "Bonsai"],
      ["pots", "Pots"]
    ];

    function selectedCategories() {
      return CATALOG.filter((category) => {
        const groupOk = group === "all" || category.tags.includes(group);
        const catOk = !cat || category.id === cat;
        return groupOk && catOk;
      });
    }

    function renderFilters() {
      const groupHtml = groups.map(([id, label]) => `
        <button class="chip ${group === id && !cat ? "active" : ""}" type="button" data-group="${id}">${label}</button>
      `).join("");
      const catHtml = CATALOG.map((category) => `
        <button class="chip ${cat === category.id ? "active" : ""}" type="button" data-cat="${category.id}">${esc(category.name)}</button>
      `).join("");
      filters.innerHTML = groupHtml + catHtml;
      filters.querySelectorAll("[data-group]").forEach((button) => {
        button.addEventListener("click", () => {
          group = button.dataset.group;
          cat = "";
          syncUrl();
          render();
        });
      });
      filters.querySelectorAll("[data-cat]").forEach((button) => {
        button.addEventListener("click", () => {
          cat = button.dataset.cat;
          group = "all";
          syncUrl();
          render();
        });
      });
    }

    function syncUrl() {
      const next = new URLSearchParams();
      if (cat) next.set("cat", cat);
      else if (group !== "all") next.set("group", group);
      history.replaceState(null, "", next.toString() ? `?${next}` : "products.html");
    }

    function render() {
      renderFilters();
      const categories = selectedCategories();
      const photos = categories.flatMap((category) => category.items.map((item) => ({ ...item, category })));
      const heading = $("#page-title");
      if (cat) {
        const current = categoryById(cat);
        if (heading && current) heading.innerHTML = `${esc(current.name.split(" ")[0])} <em>${esc(current.name.split(" ").slice(1).join(" ") || "collection")}</em>`;
      }
      $("#result-count").textContent = `${photos.length} photo${photos.length === 1 ? "" : "s"} from the nursery`;
      if (!photos.length) {
        grid.innerHTML = `<p class="empty">Nothing in this collection yet.</p>`;
        return;
      }
      grid.innerHTML = photos.map((photo) => `
        <article class="product-card">
          <button class="shot" type="button" data-open="${esc(photo.category.id)}" data-id="${esc(photo.id)}">
            <img src="${esc(photo.src)}" alt="${esc(photo.name)}" loading="lazy">
          </button>
          <div class="product-meta">
            <span class="cat">${esc(photo.category.kicker)}</span>
            <strong>${esc(photo.name)}</strong>
            <div class="row">
              <span class="ask">On request</span>
              <button class="add-btn" type="button" data-add="${esc(photo.id)}">Add</button>
            </div>
          </div>
        </article>
      `).join("");
      grid.querySelectorAll("[data-open]").forEach((button) => {
        button.addEventListener("click", () => {
          const category = categoryById(button.dataset.open);
          const index = category.items.findIndex((item) => item.id === button.dataset.id);
          openViewer(category, Math.max(0, index));
        });
      });
      grid.querySelectorAll("[data-add]").forEach((button) => {
        button.addEventListener("click", () => {
          const photo = photos.find((item) => item.id === button.dataset.add);
          addItem({ id: photo.id, name: photo.name, category: photo.category.name, src: photo.src });
        });
      });
    }

    render();
  }

  function initAbout() {
    const mount = $("#about-list");
    if (!mount) return;
    const count = CATALOG.reduce((sum, category) => sum + category.items.length, 0);
    const stats = $("#about-stats");
    if (stats) {
      stats.innerHTML = `
        <div class="fact"><b>${CATALOG.length}</b><span>collections in the nursery</span></div>
        <div class="fact"><b>${count}</b><span>photos from our stock</span></div>
        <div class="fact"><b>Farm</b><span>outdoor, palms and sunlight plants</span></div>
        <div class="fact"><b>Home</b><span>indoor, bonsai and pots</span></div>`;
    }
    mount.innerHTML = CATALOG.map((category) => `
      <a class="about-item" href="products.html?cat=${encodeURIComponent(category.id)}">
        <img src="${esc(category.items[0].src)}" alt="">
        <div>
          <h3>${esc(category.name)}</h3>
          <p>${esc(category.blurb)} · ${category.items.length} photos</p>
        </div>
      </a>
    `).join("");
  }

  function paintPicks() {
    const mount = $("#enquiry-picks");
    if (!mount) return;
    const items = loadList();
    if (!items.length) {
      mount.innerHTML = `<p class="empty">No plants selected yet. Add from the <a href="products.html">collection</a>, or just write what you need.</p>`;
      return;
    }
    mount.innerHTML = items.map((item) => `
      <article class="pick">
        <img src="${esc(item.src)}" alt="">
        <div>
          <strong>${esc(item.name)}</strong>
          <p>${esc(item.category)} · qty ${item.qty}</p>
        </div>
      </article>
    `).join("");
  }

  function enquiryText(form) {
    const data = new FormData(form);
    const items = loadList();
    const lines = [
      "Akash Nursery and Farm — plant enquiry",
      `Name: ${data.get("name") || ""}`,
      `Phone: ${data.get("phone") || ""}`,
      `Note: ${data.get("note") || ""}`,
      "",
      "Plants:"
    ];
    if (!items.length) lines.push("- No specific plants selected");
    items.forEach((item) => lines.push(`- ${item.name} (${item.category}) x ${item.qty}`));
    return lines.join("\n");
  }

  function initContact() {
    const form = $("#enquiry-form");
    if (!form) return;
    paintPicks();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = enquiryText(form);
      sessionStorage.setItem("akash-last-enquiry", text);
      $("#form-success").hidden = false;
      $("#success-copy").textContent = text;
      form.hidden = true;
    });
    $("#copy-enquiry")?.addEventListener("click", async () => {
      const text = $("#success-copy").textContent;
      try {
        await navigator.clipboard.writeText(text);
        toast("Enquiry copied");
      } catch (err) {
        toast("Select the text and copy it");
      }
    });
  }

  $("#scroll-down")?.addEventListener("click", () => {
    $("#collection")?.scrollIntoView({ behavior: "smooth" });
  });

  mountFooter();
  mountFooter();
  mountChrome();
  initHome();
  initProducts();
  initAbout();
  initContact();
})();
