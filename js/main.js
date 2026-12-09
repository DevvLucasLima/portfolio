(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };
  const DATA = window.PORTFOLIO || { roles: [], skills: [], projects: [], timeline: [] };
  const root = document.documentElement;

  /* ======================================================
     Partículas ambiente: folhas (dia) e vaga-lumes (noite)
     ====================================================== */
  const Ambient = (() => {
    const c = $("#ambient");
    const x = c.getContext("2d");
    let W = 0, H = 0, items = [], mode = "day";
    const leafColors = ["#7cb860", "#a6c94f", "#d79b3a", "#c46a2b", "#5f9a48"];

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const changed = Math.abs(innerWidth - W) > 40;
      W = innerWidth; H = innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      c.style.width = W + "px"; c.style.height = H + "px";
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      return changed;
    }
    const leaf = (init) => ({
      x: rand(0, W), y: init ? rand(-H, H) : -30, s: rand(9, 16),
      vy: rand(0.35, 0.9), vx: rand(-0.25, 0.25), r: rand(0, 6.28), vr: rand(-0.02, 0.02),
      sw: rand(0, 6.28), c: leafColors[(Math.random() * leafColors.length) | 0],
    });
    const fly = () => ({
      x: rand(0, W), y: rand(H * 0.2, H), vx: rand(-0.3, 0.3), vy: rand(-0.3, 0.3),
      p: rand(0, 6.28), sp: rand(0.01, 0.035), r: rand(1.2, 2.4),
    });
    function make() {
      const small = W < 700;
      const n = mode === "day" ? (small ? 6 : 12) : (small ? 16 : 34);
      items = Array.from({ length: n }, () => (mode === "day" ? leaf(true) : fly()));
    }
    function drawLeaf(l) {
      x.save();
      x.translate(l.x, l.y);
      x.rotate(l.r);
      x.globalAlpha = 0.8;
      x.fillStyle = l.c;
      x.beginPath();
      x.moveTo(0, -l.s / 2);
      x.quadraticCurveTo(l.s / 2, 0, 0, l.s / 2);
      x.quadraticCurveTo(-l.s / 2, 0, 0, -l.s / 2);
      x.fill();
      x.strokeStyle = "rgba(0,0,0,.18)";
      x.lineWidth = 0.8;
      x.beginPath(); x.moveTo(0, -l.s / 2); x.lineTo(0, l.s / 2); x.stroke();
      x.restore();
    }
    function drawFly(f) {
      const a = 0.35 + 0.65 * Math.abs(Math.sin(f.p));
      const g = x.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 7);
      g.addColorStop(0, `rgba(240,255,150,${a})`);
      g.addColorStop(0.25, `rgba(200,255,90,${a * 0.4})`);
      g.addColorStop(1, "rgba(200,255,90,0)");
      x.fillStyle = g;
      x.beginPath(); x.arc(f.x, f.y, f.r * 7, 0, Math.PI * 2); x.fill();
    }
    function tick() {
      x.clearRect(0, 0, W, H);
      for (let i = 0; i < items.length; i++) {
        const o = items[i];
        if (mode === "day") {
          o.sw += 0.02;
          o.x += o.vx + Math.sin(o.sw) * 0.6;
          o.y += o.vy;
          o.r += o.vr;
          if (o.y > H + 30) items[i] = leaf(false);
          drawLeaf(o);
        } else {
          o.p += o.sp;
          o.vx += rand(-0.03, 0.03); o.vy += rand(-0.03, 0.03);
          o.vx = clamp(o.vx, -0.5, 0.5); o.vy = clamp(o.vy, -0.5, 0.5);
          o.x += o.vx; o.y += o.vy;
          if (o.x < -20) o.x = W + 20; if (o.x > W + 20) o.x = -20;
          if (o.y < -20) o.y = H + 20; if (o.y > H + 20) o.y = -20;
          drawFly(o);
        }
      }
      requestAnimationFrame(tick);
    }
    return {
      init() {
        resize(); make();
        addEventListener("resize", () => { if (resize()) make(); });
        if (!reduce) requestAnimationFrame(tick);
      },
      setMode(m) { mode = m; if (W) make(); },
    };
  })();

  /* ======================================================
     Tema dia / noite
     ====================================================== */
  function initialTheme() {
    const saved = store.get("theme");
    if (saved === "day" || saved === "night") return saved;
    const h = new Date().getHours();
    return h >= 6 && h < 18 ? "day" : "night";
  }
  function setTheme(t, save = true) {
    root.dataset.theme = t;
    if (save) store.set("theme", t);
    Ambient.setMode(t);
    $("#themeToggle").setAttribute("aria-label", t === "day" ? "Mudar para noite" : "Mudar para dia");
  }

  /* ======================================================
     Hero: estrelas, pássaros, árvores, parallax, digitação
     ====================================================== */
  function buildStars() {
    const box = $("#stars");
    const n = innerWidth < 700 ? 60 : 130;
    let html = "";
    for (let i = 0; i < n; i++) {
      const s = rand(1, 2.6).toFixed(1);
      html += `<span class="star" style="left:${rand(0, 100)}%;top:${rand(0, 100)}%;width:${s}px;height:${s}px;animation-delay:${rand(-3, 0).toFixed(2)}s;animation-duration:${rand(2, 5).toFixed(2)}s"></span>`;
    }
    box.innerHTML = html;
  }

  function buildBirds() {
    const box = $("#birds");
    let html = "";
    for (let i = 0; i < 6; i++) {
      const sc = rand(0.55, 1.1).toFixed(2);
      html += `<div class="bird" style="top:${rand(10, 38)}%;animation-duration:${rand(28, 45).toFixed(1)}s;animation-delay:${rand(-40, 0).toFixed(1)}s;scale:${sc}">
        <svg viewBox="0 0 26 10" style="animation-delay:${rand(-0.5, 0).toFixed(2)}s"><path d="M1 6 Q7 0 13 6 Q19 0 25 6"/></svg></div>`;
    }
    box.innerHTML = html;
  }

  const pine = (x, base, h) => {
    const w = h * 0.42;
    return `<path d="M${x} ${base - h} L${x + w * 0.28} ${base - h * 0.66} L${x + w * 0.16} ${base - h * 0.66} L${x + w * 0.42} ${base - h * 0.34} L${x + w * 0.24} ${base - h * 0.34} L${x + w * 0.5} ${base - h * 0.06} L${x + 3} ${base - h * 0.06} L${x + 3} ${base} L${x - 3} ${base} L${x - 3} ${base - h * 0.06} L${x - w * 0.5} ${base - h * 0.06} L${x - w * 0.24} ${base - h * 0.34} L${x - w * 0.42} ${base - h * 0.34} L${x - w * 0.16} ${base - h * 0.66} L${x - w * 0.28} ${base - h * 0.66}Z"/>`;
  };
  // Araucária: tronco alto e copa em "taça"
  const araucaria = (x, base, h) => {
    const a = h * 0.32;
    let p = `<rect x="${x - 2.5}" y="${base - h * 0.9}" width="5" height="${h * 0.9}"/>`;
    [[0.92, 1], [0.8, 0.85], [0.69, 0.62]].forEach(([k, s]) => {
      const y = base - h * k, r = a * s;
      p += `<path d="M${x - r} ${y - h * 0.07} Q${x} ${y + h * 0.07} ${x + r} ${y - h * 0.07} L${x + r * 0.9} ${y - h * 0.01} Q${x} ${y + h * 0.13} ${x - r * 0.9} ${y - h * 0.01}Z"/>`;
    });
    return p;
  };
  const roundTree = (x, base, h) =>
    `<rect x="${x - 3}" y="${base - h * 0.45}" width="6" height="${h * 0.45}"/><ellipse cx="${x}" cy="${base - h * 0.62}" rx="${h * 0.3}" ry="${h * 0.38}"/><ellipse cx="${x - h * 0.18}" cy="${base - h * 0.5}" rx="${h * 0.2}" ry="${h * 0.22}"/><ellipse cx="${x + h * 0.2}" cy="${base - h * 0.48}" rx="${h * 0.2}" ry="${h * 0.24}"/>`;

  function buildTreeline(svg, count, minH, maxH, groundH) {
    const W = 1440, B = 300;
    let html = `<path d="M0 ${B - groundH} Q 360 ${B - groundH - 18} 720 ${B - groundH} T 1440 ${B - groundH} V${B} H0Z"/>`;
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * (W / count) + rand(-14, 14);
      const h = rand(minH, maxH);
      const r = Math.random();
      const base = B - groundH + 4;
      html += r < 0.22 ? araucaria(x, base, h * 1.25) : r < 0.55 ? roundTree(x, base, h * 0.85) : pine(x, base, h);
    }
    svg.innerHTML = html;
  }

  function typeRoles() {
    const el = $("#typed");
    const roles = DATA.roles.length ? DATA.roles : ["Desenvolvedor"];
    if (reduce) { el.textContent = roles[0]; return; }
    let i = 0, j = 0, del = false;
    (function step() {
      const word = roles[i];
      j += del ? -1 : 1;
      el.textContent = word.slice(0, j);
      let wait = del ? 45 : 95;
      if (!del && j === word.length) { del = true; wait = 1800; }
      else if (del && j === 0) { del = false; i = (i + 1) % roles.length; wait = 350; }
      setTimeout(step, wait);
    })();
  }

  const layers = $$(".hero .layer");
  let mouseX = 0, mouseY = 0;
  function parallax() {
    const y = scrollY;
    if (y < innerHeight * 1.2) {
      layers.forEach((l) => {
        const sp = +l.dataset.speed, d = +l.dataset.depth;
        l.style.transform = `translate3d(${mouseX * d}px, ${y * sp + mouseY * d * 0.3}px, 0)`;
      });
      $(".hero-content").style.transform = `translateY(${y * 0.4}px)`;
      $(".hero-content").style.opacity = 1 - y / (innerHeight * 0.75);
      $(".sun").style.translate = `0 ${y * 0.5}px`;
    }
  }

  /* ======================================================
     Conteúdo: skills, projetos, trajetória
     ====================================================== */
  function renderSkills() {
    $("#skills").innerHTML = DATA.skills
      .map((s, i) => `
        <div class="skill reveal" data-cat="${s.cat}" style="transition-delay:${(i % 6) * 0.06}s">
          <div class="badge${s.icons?.length > 1 ? " duo" : ""}">${
            s.icons?.length
              ? s.icons.map((ic) => `<img src="assets/icons/${ic}.svg" alt="" width="28" height="28" />`).join("")
              : s.short || ""
          }</div>
          <h3>${s.name}</h3>
          <div class="stem"><span data-w="${s.level}"></span></div>
        </div>`)
      .join("");
  }

  const catLabel = { dev: "Desenvolvimento", dados: "Dados", auto: "Automação & IA" };
  const trailLabel = ["", "Leve", "Moderada", "Pesada"];
  function renderProjects() {
    $("#projects").innerHTML = DATA.projects
      .map((p, i) => {
        const dots = [1, 2, 3].map((n) => `<i class="${n <= p.trail ? "on" : ""}"></i>`).join("");
        const links = [
          p.links?.code ? `<a href="${p.links.code}" target="_blank" rel="noopener">Código</a>` : "",
          p.links?.demo ? `<a href="${p.links.demo}" target="_blank" rel="noopener">Ver ao vivo</a>` : "",
          p.gallery?.length ? `<button type="button" class="see-shots">Ver telas <b>${p.gallery.length}</b></button>` : "",
        ].join("");
        const gal = p.gallery?.length;
        const techlead = p.origem === "techlead";
        const stamp = p.autoria === "pessoal"
          ? `<span class="stamp personal" title="Projeto meu, fora da empresa">Projeto pessoal</span>`
          : p.autoria === "solo"
          ? `<span class="stamp solo" title="Projeto feito inteiramente por mim">Feito por mim</span>`
          : techlead ? `<span class="stamp lead" title="Criado pelo Tech Lead e evoluído continuamente pela equipe">Base do Tech Lead</span>`
          : p.autoria === "equipe" ? `<span class="stamp team" title="Desenvolvido em colaboração com a equipe">Em equipe</span>` : "";
        const credit = techlead
          ? `<p class="sign-credit">Criado pelo Tech Lead da Datateck. Eu e a equipe evoluímos o app continuamente, com novas funcionalidades, melhorias e manutenção. A interface segue o design original dele.</p>`
          : "";
        const img = p.img ? `<figure class="sign-img"><img src="${p.img}" alt="Tela do ${p.title}" loading="lazy" /></figure>` : "";
        const hl = p.highlights?.length
          ? `<ul class="highlights">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : "";
        return `
        <article class="sign reveal${p.autoria === "solo" ? " is-solo" : ""}${p.autoria === "pessoal" ? " is-personal" : ""}${gal ? " has-gallery" : ""}" data-cat="${p.autoria || p.cat}" data-idx="${i}"${gal ? ` tabindex="0" role="button" aria-label="Ver telas do ${p.title}"` : ""} style="transition-delay:${(i % 3) * 0.1}s">
          <div class="sign-post"></div>
          <div class="sign-board">
            <span class="glare" aria-hidden="true"></span>
            ${stamp}
            <div class="sign-meta"><span class="sign-tag">${catLabel[p.cat] || p.cat}</span>${p.org ? `<span class="sign-org">${p.org}</span>` : ""}${p.status ? `<span class="sign-status"><i></i>${p.status}</span>` : ""}</div>
            ${img}
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            ${credit}
            ${hl}
            <ul class="chips">${p.stack.map((t) => `<li>${t}</li>`).join("")}</ul>
            <div class="sign-foot">
              <span class="difficulty">Trilha ${trailLabel[p.trail] || ""} ${dots}</span>
              <div class="links">${links}</div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    // Clicar numa placa com telas abre a galeria
    const openFrom = (el) => { const s = el.closest(".sign.has-gallery"); if (s) Lightbox.open(DATA.projects[+s.dataset.idx]); };
    $("#projects").addEventListener("click", (e) => { if (!e.target.closest("a")) openFrom(e.target); });
    $("#projects").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFrom(e.target); } });

    // Inclinação 3D das placas
    if (!reduce && matchMedia("(hover: hover)").matches) {
      $$(".sign-board").forEach((b) => {
        b.addEventListener("mousemove", (e) => {
          const r = b.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          b.style.transform = `rotateY(${px * 16}deg) rotateX(${-py * 12}deg) translateZ(24px) translateY(-6px)`;
          b.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
          b.style.setProperty("--my", `${(py + 0.5) * 100}%`);
        });
        b.addEventListener("mouseleave", () => (b.style.transform = ""));
      });
    }
  }

  /* Galeria de telas dos apps */
  const Lightbox = (() => {
    let box, img, cap, count, thumbs, items = [], cur = 0, lastFocus;
    function build() {
      box = document.createElement("div");
      box.className = "lightbox";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.innerHTML = `
        <div class="lb-backdrop" data-close></div>
        <div class="lb-panel">
          <header class="lb-head"><h3 class="lb-title"></h3><span class="lb-count"></span>
            <button type="button" class="lb-close" data-close aria-label="Fechar">×</button></header>
          <div class="lb-stage">
            <button type="button" class="lb-nav prev" aria-label="Tela anterior">‹</button>
            <figure><img alt="" /><figcaption></figcaption></figure>
            <button type="button" class="lb-nav next" aria-label="Próxima tela">›</button>
          </div>
          <div class="lb-thumbs"></div>
          <p class="lb-note">Telas reais do aplicativo, rodando num banco de teste local que criamos com dados fictícios. Nenhum dado exibido é da Datateck.</p>
        </div>`;
      document.body.appendChild(box);
      img = $("img", box); cap = $("figcaption", box); count = $(".lb-count", box); thumbs = $(".lb-thumbs", box);
      box.addEventListener("click", (e) => {
        if (e.target.closest("[data-close]")) close();
        else if (e.target.closest(".prev")) go(-1);
        else if (e.target.closest(".next")) go(1);
        else if (e.target.closest(".lb-thumbs button")) show(+e.target.closest("button").dataset.i);
      });
      addEventListener("keydown", (e) => {
        if (!box.classList.contains("open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      });
    }
    function show(i) {
      cur = (i + items.length) % items.length;
      const it = items[cur];
      img.classList.toggle("in", false);
      img.onload = () => img.classList.add("in");
      img.src = it.src; img.alt = it.caption || "";
      cap.textContent = it.caption || "";
      count.textContent = items.length > 1 ? `${cur + 1} / ${items.length}` : "";
      $$("button", thumbs).forEach((b, j) => b.classList.toggle("active", j === cur));
    }
    function go(d) { if (items.length > 1) show(cur + d); }
    function open(p) {
      if (!box) build();
      items = p.gallery; lastFocus = document.activeElement;
      $(".lb-title", box).textContent = p.title;
      box.classList.toggle("single", items.length < 2);
      thumbs.innerHTML = items.length > 1
        ? items.map((it, j) => `<button type="button" data-i="${j}" aria-label="Tela ${j + 1}"><img src="${it.src}" alt="" /></button>`).join("") : "";
      show(0);
      box.classList.add("open");
      document.documentElement.classList.add("lb-lock");
      $(".lb-close", box).focus();
    }
    function close() {
      box.classList.toggle("open", false);
      document.documentElement.classList.toggle("lb-lock", false);
      lastFocus?.focus?.();
    }
    return { open };
  })();

  /* ======================================================
     Carrossel de Destaques (topo da página)
     ====================================================== */
  function renderDestaques() {
    const track = $("#spotTrack"), dotsEl = $("#spotDots"), spot = $("#spotlight");
    const slides = DATA.destaques || [];
    if (!track || !slides.length) return;

    track.innerHTML = slides
      .map((s, i) => `
      <article class="spot-slide" aria-hidden="${i === 0 ? "false" : "true"}">
        <figure class="spot-media"><img src="${s.img}" alt="${s.title}" loading="${i === 0 ? "eager" : "lazy"}" /></figure>
        <div class="spot-info">
          <span class="spot-tag">${s.project}${s.tag ? " · " + s.tag : ""}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
          ${s.cta ? `<a href="${s.cta.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${s.cta.label}<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></a>` : ""}
        </div>
      </article>`)
      .join("");
    dotsEl.innerHTML = slides
      .map((_, i) => `<button type="button" aria-label="Ir para o destaque ${i + 1}" class="${i === 0 ? "active" : ""}"></button>`)
      .join("");

    const slideEls = $$(".spot-slide", track);
    const dots = $$("button", dotsEl);
    let idx = 0, timer;

    function goTo(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle("active", di === idx));
      slideEls.forEach((el, si) => el.setAttribute("aria-hidden", si === idx ? "false" : "true"));
    }
    function restart() {
      clearInterval(timer);
      if (reduce) return;
      timer = setInterval(() => goTo(idx + 1), 6500);
    }

    $("#spotPrev").addEventListener("click", () => { goTo(idx - 1); restart(); });
    $("#spotNext").addEventListener("click", () => { goTo(idx + 1); restart(); });
    dots.forEach((d, i) => d.addEventListener("click", () => { goTo(i); restart(); }));
    spot.addEventListener("mouseenter", () => clearInterval(timer));
    spot.addEventListener("mouseleave", restart);
    spot.addEventListener("focusin", () => clearInterval(timer));
    spot.addEventListener("focusout", restart);
    spot.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { goTo(idx - 1); restart(); }
      else if (e.key === "ArrowRight") { goTo(idx + 1); restart(); }
    });

    restart();
  }

  function renderDeployed() {
    const list = DATA.deployed || [];
    $("#deployed").innerHTML = list
      .map((a, i) => `
        <article class="ticket reveal" style="transition-delay:${(i % 4) * 0.07}s">
          <header><span class="ticket-sector">${a.sector}</span><span class="ticket-status"><i></i>Em produção</span></header>
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
          <ul class="chips">${a.stack.map((t) => `<li>${t}</li>`).join("")}</ul>
        </article>`)
      .join("");
    $("#deployedCount").textContent = list.length;
  }

  // Ícones de linha (padrão Lucide, licença ISC)
  const LINE_ICONS = {
    pipeline: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
  };
  const lineIcon = (k) => LINE_ICONS[k] ? `<svg viewBox="0 0 24 24">${LINE_ICONS[k]}</svg>` : k;

  function renderFrentes() {
    $("#frentes").innerHTML = (DATA.frentes || [])
      .map((f, i) => `
        <article class="frente reveal" style="transition-delay:${(i % 3) * 0.08}s">
          <span class="frente-icon" aria-hidden="true">${lineIcon(f.icon)}</span>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
          <ul class="chips">${f.stack.map((t) => `<li>${t}</li>`).join("")}</ul>
        </article>`)
      .join("");
  }

  function setupTabs(tabsSel, itemSel) {
    const tabs = $(tabsSel);
    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      $$("button", tabs).forEach((b) => b.classList.toggle("active", b === btn));
      const cat = btn.dataset.cat;
      $$(itemSel).forEach((el) => {
        const show = cat === "all" || el.dataset.cat === cat;
        el.classList.toggle("hide", !show);
        if (show) { el.classList.remove("in"); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in"))); }
      });
      if (itemSel === ".skill") $$(".skill:not(.hide)").forEach(growSkill);
      if (itemSel === ".sign") requestAnimationFrame(() => Trail.layout());
    });
  }
  function growSkill(el) {
    const s = $(".stem span", el);
    s.style.width = s.dataset.w + "%";
    el.classList.add("grown");
  }

  const Trail = (() => {
    let base, prog, hiker, svg, box, len = 0, markers = [], items = [];
    function render() {
      $("#milestones").innerHTML = DATA.timeline
        .map((m) => `<li class="milestone"><span class="year">${m.year}</span><h3>${m.title}</h3><p>${m.text}</p></li>`)
        .join("");
    }
    function layout() {
      box = $("#trail"); svg = $("#trailSvg"); base = $("#trailBase"); prog = $("#trailProgress"); hiker = $("#hiker");
      items = $$(".milestone");
      const W = box.clientWidth, H = box.clientHeight;
      if (!W || !H) return;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const mobile = W < 700;
      const pts = items.map((li, i) => {
        const y = li.offsetTop + li.offsetHeight / 2;
        const x = mobile ? 22 : W / 2 + (i % 2 ? 40 : -40);
        return { x, y };
      });
      const start = { x: mobile ? 22 : W / 2, y: 0 };
      const end = { x: mobile ? 22 : W / 2, y: H };
      const all = [start, ...pts, end];
      let d = `M${start.x} ${start.y}`;
      for (let i = 1; i < all.length; i++) {
        const a = all[i - 1], b = all[i], dy = (b.y - a.y) / 2;
        const wob = mobile ? (i % 2 ? 14 : -14) : 0;
        d += ` C${a.x + wob} ${a.y + dy}, ${b.x + wob} ${b.y - dy}, ${b.x} ${b.y}`;
      }
      base.setAttribute("d", d);
      prog.setAttribute("d", d);
      len = prog.getTotalLength();
      prog.style.strokeDasharray = `${len}`;
      markers.forEach((m) => m.remove());
      markers = pts.map((p) => {
        const m = document.createElement("span");
        m.className = "marker";
        m.style.left = p.x + "px"; m.style.top = p.y + "px";
        m.dataset.y = p.y;
        box.appendChild(m);
        return m;
      });
      update();
    }
    function update() {
      if (!len) return;
      const r = box.getBoundingClientRect();
      const p = clamp((innerHeight * 0.6 - r.top) / r.height, 0, 1);
      prog.style.strokeDashoffset = len * (1 - p);
      const pt = prog.getPointAtLength(len * p);
      const ahead = prog.getPointAtLength(Math.min(len, len * p + 2));
      if (Math.abs(ahead.x - pt.x) > 0.3) hiker.classList.toggle("flip", ahead.x < pt.x);
      hiker.style.left = pt.x + "px";
      hiker.style.top = pt.y + "px";
      markers.forEach((m, i) => {
        const on = pt.y >= +m.dataset.y - 4;
        m.classList.toggle("reached", on);
        items[i]?.classList.toggle("reached", on);
      });
    }
    return { render, layout, update };
  })();

  /* ======================================================
     Cachoeira (canvas)
     ====================================================== */
  const Falls = (() => {
    const c = $("#falls");
    const x = c.getContext("2d");
    let W, H, dpr, bg, cx, top, fw, poolY, drops = [], splash = [], ripples = [], running = false, t = 0;

    function layout() {
      const r = c.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      if (!W || !H) return;
      c.width = W * dpr; c.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W * 0.5; top = H * 0.08; fw = Math.max(26, W * 0.08); poolY = H * 0.74;
      renderBg();
    }

    function renderBg() {
      bg = document.createElement("canvas");
      bg.width = W * dpr; bg.height = H * dpr;
      const g = bg.getContext("2d");
      g.scale(dpr, dpr);
      // céu no topo
      const sky = g.createLinearGradient(0, 0, 0, top * 2);
      sky.addColorStop(0, "#9fd3ef"); sky.addColorStop(1, "#cfe9df");
      g.fillStyle = sky; g.fillRect(0, 0, W, top * 2);
      // paredão de rocha
      const rock = g.createLinearGradient(0, 0, 0, poolY);
      rock.addColorStop(0, "#7d6a55"); rock.addColorStop(0.6, "#584a3c"); rock.addColorStop(1, "#2f2721");
      g.fillStyle = rock;
      g.beginPath(); g.moveTo(0, top * 0.6);
      for (let i = 0; i <= 12; i++) g.lineTo((W / 12) * i, top * rand(0.5, 1.1));
      g.lineTo(W, poolY + 10); g.lineTo(0, poolY + 10); g.closePath(); g.fill();
      // colunas de basalto
      g.save(); g.clip();
      for (let xx = 0; xx < W; ) {
        const w = rand(9, 24), s = rand(-1, 1);
        g.fillStyle = s > 0 ? `rgba(255,235,210,${s * 0.09})` : `rgba(0,0,0,${-s * 0.18})`;
        g.fillRect(xx, rand(top * 0.6, top * 2.2), w - 1.5, poolY);
        g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(xx + w - 1.5, 0, 1.5, poolY);
        xx += w;
      }
      for (let i = 0; i < 26; i++) { // fissuras
        g.fillStyle = "rgba(0,0,0,.15)";
        g.fillRect(rand(0, W), rand(top, poolY), rand(20, 60), 1.5);
      }
      g.restore();
      // sombra atrás da queda
      const sh = g.createRadialGradient(cx, poolY * 0.55, 10, cx, poolY * 0.55, W * 0.32);
      sh.addColorStop(0, "rgba(0,0,0,.35)"); sh.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = sh; g.fillRect(0, 0, W, poolY);
      // vegetação
      const greens = ["#4f8a3a", "#6aa548", "#3d7030", "#86b85a", "#2f5c28"];
      const blob = (bx, by, r) => { g.fillStyle = greens[(Math.random() * greens.length) | 0]; g.beginPath(); g.ellipse(bx, by, r, r * rand(0.7, 1), 0, 0, 6.29); g.fill(); };
      for (let i = 0; i < 90; i++) blob(rand(-10, W * 0.34), rand(top * 0.4, poolY * rand(0.4, 0.95)), rand(8, 24));
      for (let i = 0; i < 40; i++) blob(rand(W * 0.66, W + 10), rand(top * 0.4, poolY * rand(0.2, 0.6)), rand(6, 18));
      for (let i = 0; i < 50; i++) blob(rand(0, W), rand(top * 0.3, top * 1.3), rand(6, 16));
      // poço
      const pool = g.createLinearGradient(0, poolY, 0, H);
      pool.addColorStop(0, "#7a906a"); pool.addColorStop(0.4, "#4e6a52"); pool.addColorStop(1, "#2a3f33");
      g.fillStyle = pool; g.fillRect(0, poolY, W, H - poolY);
      // reflexo da cachoeira
      const rf = g.createLinearGradient(0, poolY, 0, poolY + 70);
      rf.addColorStop(0, "rgba(230,245,255,.4)"); rf.addColorStop(1, "rgba(230,245,255,0)");
      g.fillStyle = rf; g.fillRect(cx - fw, poolY, fw * 2, 70);
      // pedras da margem
      for (let i = 0; i < 55; i++) {
        const sx = rand(-10, W + 10), sy = H - rand(0, H * 0.07), r = rand(6, 18);
        g.fillStyle = `hsl(${rand(20, 40)},${rand(5, 15)}%,${rand(12, 26)}%)`;
        g.beginPath(); g.ellipse(sx, sy, r * 1.3, r * 0.7, 0, 0, 6.29); g.fill();
      }
    }

    function frame() {
      if (!running) return;
      t++;
      const night = root.dataset.theme === "night";
      x.clearRect(0, 0, W, H);
      x.drawImage(bg, 0, 0, W, H);

      // corpo da queda
      const bodyG = x.createLinearGradient(cx - fw, 0, cx + fw, 0);
      bodyG.addColorStop(0, "rgba(220,240,250,0)");
      bodyG.addColorStop(0.25, "rgba(230,245,255,.75)");
      bodyG.addColorStop(0.5, "rgba(255,255,255,.95)");
      bodyG.addColorStop(0.75, "rgba(230,245,255,.75)");
      bodyG.addColorStop(1, "rgba(220,240,250,0)");
      x.fillStyle = bodyG;
      x.beginPath();
      x.moveTo(cx - fw / 2, top); x.lineTo(cx + fw / 2, top);
      x.lineTo(cx + fw * 0.85, poolY); x.lineTo(cx - fw * 0.85, poolY); x.closePath(); x.fill();

      // estrias descendo
      x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 1.4;
      const fallH = poolY - top;
      for (let k = 0; k < 22; k++) {
        const u = (k * 0.137) % 1;
        const yy = top + ((t * (5 + (k % 4)) + k * 53) % fallH);
        const spread = 0.5 + (0.35 * (yy - top)) / fallH;
        const xx = cx + (u - 0.5) * fw * 2 * spread;
        x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, Math.min(yy + 26, poolY)); x.stroke();
      }

      // gotas
      for (let i = 0; i < 5; i++) drops.push({ x: cx + rand(-fw / 2, fw / 2), y: top, vx: rand(-0.25, 0.25), vy: rand(1, 3) });
      x.fillStyle = "rgba(255,255,255,.7)";
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.vy += 0.2; d.x += d.vx; d.y += d.vy;
        if (d.y >= poolY) {
          drops.splice(i, 1);
          if (Math.random() < 0.6) splash.push({ x: d.x, y: poolY, vx: rand(-2.6, 2.6), vy: rand(-4.5, -1), life: 1 });
          continue;
        }
        x.fillRect(d.x, d.y, 1.6, 6);
      }

      // respingos
      for (let i = splash.length - 1; i >= 0; i--) {
        const s = splash[i];
        s.vy += 0.15; s.x += s.vx; s.y += s.vy; s.life -= 0.02;
        if (s.life <= 0 || s.y > poolY + 6) { splash.splice(i, 1); continue; }
        x.fillStyle = `rgba(255,255,255,${s.life * 0.8})`;
        x.beginPath(); x.arc(s.x, s.y, 1.8, 0, 6.29); x.fill();
      }

      // ondulações
      if (t % 14 === 0) ripples.push({ x: cx + rand(-fw * 1.4, fw * 1.4), y: poolY + rand(10, (H - poolY) * 0.6), r: 4, a: 0.5 });
      x.lineWidth = 1.2;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.r += 0.7; r.a -= 0.006;
        if (r.a <= 0) { ripples.splice(i, 1); continue; }
        x.strokeStyle = `rgba(230,245,255,${r.a})`;
        x.beginPath(); x.ellipse(r.x, r.y, r.r, r.r * 0.22, 0, 0, 6.29); x.stroke();
      }

      // névoa
      for (let k = 0; k < 3; k++) {
        const pulse = 0.18 + 0.08 * Math.sin(t * 0.02 + k * 2);
        const mx = cx + Math.sin(t * 0.006 + k) * W * 0.06;
        const mg = x.createRadialGradient(mx, poolY - 10, 0, mx, poolY - 10, W * (0.22 + k * 0.08));
        mg.addColorStop(0, `rgba(255,255,255,${pulse})`); mg.addColorStop(1, "rgba(255,255,255,0)");
        x.fillStyle = mg; x.fillRect(0, poolY - W * 0.4, W, W * 0.8);
      }

      // à noite, escurece a cena e dá um brilho de luar
      if (night) {
        x.fillStyle = "rgba(6,12,35,.5)"; x.fillRect(0, 0, W, H);
        const mg = x.createRadialGradient(cx, poolY * 0.5, 0, cx, poolY * 0.5, W * 0.3);
        mg.addColorStop(0, "rgba(200,220,255,.15)"); mg.addColorStop(1, "rgba(200,220,255,0)");
        x.fillStyle = mg; x.fillRect(0, 0, W, H);
      }

      requestAnimationFrame(frame);
    }

    return {
      init() {
        layout();
        addEventListener("resize", layout);
        if (reduce) { running = true; frame(); running = false; return; }
        new IntersectionObserver(([e]) => {
          const was = running;
          running = e.isIntersecting;
          if (running && !was) requestAnimationFrame(frame);
        }).observe(c);
      },
    };
  })();

  /* ======================================================
     Sons da natureza (Web Audio, gerados na hora)
     ====================================================== */
  const Sound = (() => {
    let ctx, master, birdTimer, on = false;
    function build() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      // rio: ruído marrom filtrado
      const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900;
      const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
      lfo.frequency.value = 0.12; lfoG.gain.value = 300; lfo.connect(lfoG).connect(lp.frequency); lfo.start();
      const g = ctx.createGain(); g.gain.value = 0.55;
      src.connect(lp).connect(g).connect(master); src.start();
    }
    function chirp() {
      if (!on) return;
      const night = root.dataset.theme === "night";
      const now = ctx.currentTime, n = night ? 1 : (2 + (Math.random() * 3) | 0);
      for (let i = 0; i < n; i++) {
        const o = ctx.createOscillator(), g = ctx.createGain(), st = now + i * rand(0.12, 0.2);
        const f = night ? rand(4200, 4600) : rand(2400, 3800);
        o.type = "sine";
        o.frequency.setValueAtTime(f, st);
        o.frequency.exponentialRampToValueAtTime(f * (night ? 1.02 : rand(1.2, 1.6)), st + 0.09);
        g.gain.setValueAtTime(0, st);
        g.gain.linearRampToValueAtTime(night ? 0.015 : 0.035, st + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.12);
        o.connect(g).connect(master); o.start(st); o.stop(st + 0.14);
      }
      birdTimer = setTimeout(chirp, rand(night ? 600 : 2000, night ? 1400 : 6000));
    }
    return {
      toggle() {
        on = !on;
        if (!ctx) build();
        if (on) {
          ctx.resume();
          master.gain.cancelScheduledValues(ctx.currentTime);
          master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.5);
          chirp();
        } else {
          clearTimeout(birdTimer);
          master.gain.cancelScheduledValues(ctx.currentTime);
          master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
        }
        return on;
      },
    };
  })();

  /* ======================================================
     Revelar ao rolar, contadores, nav
     ====================================================== */
  function observeReveal() {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        if (e.target.classList.contains("skill")) setTimeout(() => growSkill(e.target), 250);
        $$("[data-count]", e.target).forEach(countUp);
        io.unobserve(e.target);
      }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }
  function countUp(el) {
    const target = +el.dataset.count, suf = el.dataset.suffix || "", fin = el.dataset.final;
    if (reduce) { el.textContent = fin || target + suf; return; }
    const t0 = performance.now(), dur = 1600;
    (function step(now) {
      const p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = p === 1 && fin ? fin : Math.round(target * e) + (p === 1 ? suf : "");
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  function setupNav() {
    const nav = $("#nav"), menu = $("#menu"), btn = $("#menuToggle");
    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    $$("a", menu).forEach((a) => a.addEventListener("click", () => { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }));
    const links = $$("a", menu);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$("main section").forEach((s) => io.observe(s));
    return nav;
  }

  /* ======================================================
     Inicialização
     ====================================================== */
  document.body.classList.add("loading");
  $("#year").textContent = new Date().getFullYear();

  Ambient.init();
  setTheme(initialTheme(), false);
  buildStars();
  buildBirds();
  buildTreeline($("#treesBack"), 34, 90, 150, 30);
  buildTreeline($("#treesFront"), 22, 120, 200, 18);
  renderDestaques();
  renderSkills();
  renderProjects();
  renderDeployed();
  renderFrentes();
  Trail.render();
  setupTabs("#skillTabs", ".skill");
  setupTabs("#projectTabs", ".sign");
  const nav = setupNav();

  $("#themeToggle").addEventListener("click", () => setTheme(root.dataset.theme === "day" ? "night" : "day"));
  $("#soundToggle").addEventListener("click", (e) => {
    const on = Sound.toggle();
    e.currentTarget.setAttribute("aria-pressed", on);
    e.currentTarget.setAttribute("aria-label", on ? "Desligar sons da natureza" : "Ligar sons da natureza");
    const hp = $("#hobbyPlay");
    if (hp) { hp.textContent = on ? "pausar a natureza" : "ouvir a natureza"; hp.classList.toggle("on", on); }
    document.body.classList.toggle("music-on", on);
  });
  $("#hobbyPlay")?.addEventListener("click", () => $("#soundToggle").click());

  /* Código do topo: digita o "fim de semana" com destaque de sintaxe */
  (function heroCode() {
    const el = $("#heroCode");
    if (!el) return;
    const lines = [
      "# o que roda quando eu fecho o notebook",
      "def fim_de_semana(lucas):",
      "    lucas.moto.ligar()",
      "    rota = mapa.estradas(tipo=\"chão\")",
      "    while not rota.chegou(\"cachoeira\"):",
      "        lucas.ouvir(playlist=\"estrada\")",
      "    lucas.ler(capitulo=\"próximo\")",
      "    return \"energia recarregada\"",
    ];
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const hl = (line) => {
      if (/^\s*#/.test(line)) return `<span class="c-com">${esc(line)}</span>`;
      return esc(line)
        .replace(/("[^"]*"?)/g, '<span class="c-str">$1</span>')
        .replace(/\b(def|while|not|return)\b/g, '<span class="c-key">$1</span>')
        .replace(/\b([a-z_]+)(?=\()/g, '<span class="c-fn">$1</span>');
    };
    const full = lines.join("\n");
    if (reduce) { el.innerHTML = lines.map(hl).join("\n"); return; }
    let i = 0;
    const tick = () => {
      i++;
      const typed = full.slice(0, i).split("\n");
      el.innerHTML = typed.map(hl).join("\n") + '<span class="c-cursor"></span>';
      if (i < full.length) setTimeout(tick, full[i - 1] === "\n" ? 260 : 28 + Math.random() * 40);
      else setTimeout(() => { i = 0; tick(); }, 9000);
    };
    setTimeout(tick, 1400);
  })();

  if (!reduce) {
    addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / innerWidth - 0.5) * -1;
      mouseY = (e.clientY / innerHeight - 0.5) * -1;
      requestAnimationFrame(parallax);
    }, { passive: true });
  }

  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (!reduce) parallax();
      nav.classList.toggle("scrolled", scrollY > 40);
      const max = document.documentElement.scrollHeight - innerHeight;
      $("#vineBar").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
      Trail.update();
      ticking = false;
    });
  }, { passive: true });

  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(Trail.layout, 150); });

  addEventListener("load", () => {
    Trail.layout();
    Falls.init();
    document.fonts?.ready.then(() => Trail.layout());
    typeRoles();
    setTimeout(() => {
      $("#preloader").classList.add("done");
      document.body.classList.remove("loading");
      observeReveal();
    }, 700);
  });
})();

/* E-mail montado no navegador: robôs que leem o HTML não encontram o endereço */
(function () {
  const a = document.getElementById("mailBtn");
  if (!a) return;
  const addr = a.dataset.u + "\u0040" + a.dataset.d;
  a.href = "mailto:" + addr;
  a.textContent = addr;
})();
