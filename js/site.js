const PROFILE = {
  name: "Анжелика Балым",
  role: "Руководитель команды Битрикс24",
  bio: "Проектирую коробочный Битрикс24 как операционную систему компании: CRM, продуктовые доски, заявки, учёт времени и отчёты для руководителей.",
};

const NAV = [
  { href: "index.html#roles", id: "roles", label: "Роли" },
  { href: "index.html#path", id: "path", label: "Путь" },
  { href: "index.html#certs", id: "certs", label: "Сертификаты" },
  { href: "project.html", id: "project", label: "Проект" },
  { href: "about.html", id: "about", label: "Обо мне" },
];

function coverSvg(id) {
  const pack = {
    platform: scene("#16302c", "#e7d3b0", "#e07a3d", `<rect x="78" y="78" width="200" height="130" rx="16" fill="#234840"/><rect x="300" y="78" width="250" height="78" rx="16" fill="#315e50"/><rect x="300" y="176" width="120" height="150" rx="16" fill="#c9843a"/><rect x="440" y="176" width="110" height="150" rx="16" fill="#efe6d4"/><path d="M110 250h150M120 120h120M330 110h180" stroke="#f4efe4" stroke-width="8" stroke-linecap="round"/>`),
    smart: scene("#1d2838", "#d9e2ea", "#8fb39a", `<g fill="#24344a"><rect x="70" y="150" width="140" height="160" rx="14"/><rect x="230" y="90" width="150" height="220" rx="14"/><rect x="400" y="130" width="160" height="180" rx="14"/></g><rect x="92" y="176" width="96" height="14" rx="7" fill="#e7e0d2"/><rect x="252" y="116" width="106" height="14" rx="7" fill="#c9d7c8"/><rect x="422" y="156" width="116" height="14" rx="7" fill="#e7b56a"/>`),
    time: scene("#2a2118", "#f0d7a6", "#e07a3a", `<circle cx="250" cy="200" r="92" fill="none" stroke="#f3e2c4" stroke-width="14"/><path d="M250 200V132M250 200l48 28" stroke="#e07a3a" stroke-width="12" stroke-linecap="round"/><rect x="380" y="120" width="170" height="150" rx="16" fill="#3a2d22"/><path d="M404 160h120M404 190h90M404 220h70" stroke="#f0d7a6" stroke-width="8" stroke-linecap="round"/>`),
    agile: scene("#17241f", "#d5e3da", "#e2b15a", `<path d="M70 250 C150 250 160 120 240 140 C310 156 320 230 390 180 C450 140 500 90 580 110" fill="none" stroke="#e2b15a" stroke-width="8"/><path d="M70 270 C170 230 220 200 300 210 C390 222 430 150 580 150" fill="none" stroke="#f4efe6" stroke-width="8"/><circle cx="240" cy="140" r="8" fill="#f4efe6"/><circle cx="390" cy="180" r="8" fill="#e2b15a"/><circle cx="520" cy="118" r="8" fill="#f4efe6"/>`),
    desk: scene("#3b2a24", "#f6eadc", "#d pen", `<rect x="90" y="70" width="460" height="250" rx="18" fill="#4a342c"/><rect x="120" y="110" width="250" height="22" rx="8" fill="#f3e6d6"/><rect x="120" y="154" width="300" height="16" rx="8" fill="#c9846a"/><rect x="120" y="188" width="220" height="16" rx="8" fill="#f3e6d6"/><rect x="120" y="222" width="180" height="16" rx="8" fill="#e7c2b2"/><circle cx="470" cy="190" r="42" fill="#e6b089"/>`),
    kb: scene("#24302c", "#f3ecdf", "#9bb59a", `<rect x="150" y="70" width="190" height="250" rx="8" fill="#f4ecdf"/><rect x="330" y="96" width="160" height="224" rx="8" fill="#dfe8df"/><path d="M180 120h130M180 156h110M180 192h120M360 140h100M360 174h80" stroke="#2c4038" stroke-width="8" stroke-linecap="round"/>`),
    cits: scene("#152033", "#d7e4f5", "#e2a15a", `<circle cx="320" cy="200" r="70" fill="none" stroke="#d7e4f5" stroke-width="10"/><circle cx="320" cy="200" r="8" fill="#e2a15a"/><path d="M320 200 L470 120" stroke="#e2a15a" stroke-width="8"/><circle cx="470" cy="120" r="16" fill="#f2d7b0"/><circle cx="180" cy="250" r="16" fill="#8eafc9"/><circle cx="220" cy="110" r="12" fill="#d7e4f5"/><path d="M320 130 V70 M390 160 l40-24 M250 160 l-40-20" stroke="#d7e4f5" stroke-width="6"/>`),
    commerce: scene("#1e332b", "#e5f0e6", "#d28a3e", `<rect x="80" y="180" width="110" height="70" rx="12" fill="#e7f2e4"/><rect x="250" y="120" width="130" height="80" rx="12" fill="#f0d7b0"/><rect x="450" y="190" width="120" height="70" rx="12" fill="#7fa58a"/><path d="M190 215 H250 M380 160 H450" stroke="#f4efe6" stroke-width="6"/><circle cx="220" cy="215" r="5" fill="#f4efe6"/><circle cx="415" cy="160" r="5" fill="#f4efe6"/>`),
    relations: scene("#2a2230", "#f0e4f2", "#d pen", `<circle cx="220" cy="190" r="54" fill="#f0e4f2"/><circle cx="420" cy="140" r="36" fill="#e2b07a"/><circle cx="450" cy="250" r="36" fill="#c9b6d4"/><path d="M270 175 L388 148 M268 210 L418 242" stroke="#f6f0ea" stroke-width="6"/>`),
    forms: scene("#1b3338", "#e5f1ee", "#e pen", `<rect x="150" y="60" width="340" height="230" rx="16" fill="#23464c"/><rect x="190" y="110" width="180" height="18" rx="8" fill="#e5f1ee"/><rect x="190" y="148" width="260" height="18" rx="8" fill="#8fbfb4"/><rect x="190" y="186" width="140" height="18" rx="8" fill="#e5f1ee"/><path d="M430 230 l28 28 48-60" fill="none" stroke="#e7b56a" stroke-width="10" stroke-linecap="round"/>`),
    goals: scene("#1d2e22", "#e5f0e2", "#e2b15a", `<rect x="120" y="80" width="400" height="230" rx="16" fill="#294536"/><path d="M170 150 l28 28 52-64 M170 210 l28 28 52-64" fill="none" stroke="#e2b15a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M290 160 h150 M290 220 h110" stroke="#e7f2e4" stroke-width="8" stroke-linecap="round"/>`),
    catalog: scene("#2c2822", "#f6efe4", "#c9843a", `<rect x="90" y="70" width="200" height="250" rx="14" fill="#3d362e"/><rect x="320" y="70" width="220" height="110" rx="14" fill="#efe4d4"/><rect x="320" y="200" width="220" height="120" rx="14" fill="#c9843a"/><path d="M120 120h140M120 155h100M120 190h120" stroke="#f3e6d4" stroke-width="8" stroke-linecap="round"/>`),
  };
  return pack[id] || pack.platform;

  function scene(bg, _, __, inner) {
    return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="360" fill="${bg}"/>${inner}</svg>`;
  }
}

function sidebar(active) {
  const links = NAV.map((item) => {
    const current = item.id === active ? ' aria-current="page"' : "";
    return `<a href="${item.href}"${current}>${item.label}</a>`;
  }).join("");
  return `<header class="topbar">
    <a class="logo" href="index.html"><i></i> ${PROFILE.name}</a>
    <nav class="menu">${links}</nav>
    <a class="btn" href="index.html#contact">Обсудить портал</a>
  </header>`;
}

function pills(tags) {
  return `<div class="pills">${tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}</div>`;
}

function renderHome() {
  const main = document.getElementById("main");
  const tags = ["Все", ...new Set(CASES.flatMap((item) => item.tags))];
  main.innerHTML = `
    <header class="hero">
      <p class="kicker">Коробочный Битрикс24</p>
      <h1>Портал, которым можно управлять</h1>
      <p class="lede">Я веду CRM как операционную систему компании: продажи, продуктовые доски, заявки, часы и отчёт для руководства в одном контуре.</p>
    </header>
    <div class="stats">
      <div class="stat"><b>15</b><span>смарт-процессов</span></div>
      <div class="stat"><b>13</b><span>типов заявок</span></div>
      <div class="stat"><b>3</b><span>воронки с сайта</span></div>
      <div class="stat"><b>3</b><span>человека в команде</span></div>
    </div>
    <div class="filters" role="toolbar" aria-label="Фильтр кейсов">
      ${tags.map((tag, index) => `<button type="button" data-filter="${tag}" aria-pressed="${index === 0}">${tag}</button>`).join("")}
    </div>
    <div class="grid" id="grid"></div>
    <p class="empty" id="empty">В этом фильтре кейсов нет.</p>
    <p class="foot">Контуры внедрения коробочного Битрикс24: коммерция, продуктовые команды, Service Desk и управленческая аналитика.</p>
  `;
  const grid = document.getElementById("grid");
  grid.innerHTML = CASES.map((item, index) => `
    <a class="card" href="case.html?id=${item.id}" data-tags="${item.tags.join("|")}" style="animation-delay:${0.42 + index * 0.05}s">
      <div class="card-top">
        <span class="index">${String(index + 1).padStart(2, "0")}</span>
        ${pills(item.tags)}
      </div>
      <h2>${item.title}</h2>
      <p>${item.lead}</p>
    </a>
  `).join("");

  main.querySelectorAll(".filters button").forEach((button) => {
    button.addEventListener("click", () => {
      main.querySelectorAll(".filters button").forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      const filter = button.dataset.filter;
      let visible = 0;
      grid.querySelectorAll(".card").forEach((card, index) => {
        const match = filter === "Все" || card.dataset.tags.split("|").includes(filter);
        if (match) {
          card.hidden = false;
          card.classList.remove("leave");
          card.style.animation = "none";
          card.style.animationDelay = `${index * 0.04}s`;
          void card.offsetWidth;
          card.style.animation = "";
          visible += 1;
        } else if (!card.hidden) {
          card.classList.add("leave");
          card.addEventListener("animationend", () => {
            if (card.classList.contains("leave")) card.hidden = true;
          }, { once: true });
        }
      });
      document.getElementById("empty").classList.toggle("show", visible === 0);
    });
  });
}

function renderCase() {
  const id = new URLSearchParams(location.search).get("id");
  const index = CASES.findIndex((item) => item.id === id);
  const item = CASES[index];
  const main = document.getElementById("main");
  if (!item) {
    document.title = "Кейс не найден";
    main.innerHTML = `<a class="back" href="index.html">← К кейсам</a><h1>Такого кейса нет</h1><p>Вернитесь к списку и откройте карточку ещё раз.</p>`;
    return;
  }
  document.title = `${item.title} — Анжелика Балым`;
  const prev = CASES[(index - 1 + CASES.length) % CASES.length];
  const next = CASES[(index + 1) % CASES.length];
  main.innerHTML = `
    <article class="case-hero">
      <a class="back" href="index.html">← Все кейсы</a>
      ${pills(item.tags)}
      <h1>${item.title}</h1>
      <p class="lede">${item.lead}</p>
    </article>
    <div class="prose">
      ${item.sections.map((section) => `<section><h2>${section.h}</h2>${section.html}</section>`).join("")}
    </div>
    <div class="related">
      <a href="case.html?id=${prev.id}"><small>Предыдущий кейс</small><strong>${prev.title}</strong></a>
      <a href="case.html?id=${next.id}"><small>Следующий кейс</small><strong>${next.title}</strong></a>
    </div>
  `;
}

function countStats() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".stat b").forEach((el) => {
    const target = Number.parseInt(el.textContent, 10);
    if (!Number.isFinite(target) || reduce) return;
    const start = performance.now();
    const duration = 720;
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }
    el.textContent = "0";
    requestAnimationFrame(tick);
  });
}

function revealOnScroll() {
  const nodes = document.querySelectorAll(".prose section, .skill, .toc");
  if (!nodes.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("shown");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });
  nodes.forEach((node) => {
    node.classList.add("await");
    observer.observe(node);
  });
}

function boot() {
  const page = document.body.dataset.page || "home";
  const navPage = page === "case" ? "home" : page;
  if (!document.querySelector(".topbar")) {
    document.querySelector(".app").insertAdjacentHTML("afterbegin", sidebar(navPage));
  }
  if (page === "home") renderHome();
  if (page === "case") renderCase();
  countStats();
  revealOnScroll();
}

boot();
