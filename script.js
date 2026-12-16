/* =========================================================
   IRONCREST HOUSE — comportamento
   Configuração no topo: edite WHATSAPP_NUMBER e endereço.
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Configuração ---------- */
  const CONFIG = {
    WHATSAPP_NUMBER: "5500000000000", // DDI + DDD + número, só dígitos
    BRAND: "Ironcrest House",
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---------- Ícones (SVG inline próprios) ---------- */
  const ICONS = {
    area: '<path d="M4 4h16v16H4z M4 12h16 M12 4v16"/>',
    roof: '<path d="M3 20h18 M5 20V10l7-6 7 6v10 M9 20v-6h6v6"/>',
    car: '<path d="M5 16l1.5-5h11L19 16 M4 16h16v3H4z M7 19v2 M17 19v2"/>',
    shower: '<path d="M6 10a6 6 0 0 1 12 0z M9 14v2 M12 14v4 M15 14v2"/>',
    snow: '<path d="M12 3v18 M4.2 7.5l15.6 9 M19.8 7.5l-15.6 9"/>',
    dumbbell: '<path d="M3 9v6 M6 7v10 M18 7v10 M21 9v6 M6 12h12"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18"/>',
    pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    bolt: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
  };

  const renderIcons = () => {
    $$("i[data-icon]").forEach((el) => {
      const path = ICONS[el.dataset.icon];
      if (!path) return;
      el.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        path + "</svg>";
    });
  };

  /* ---------- Cabeçalho: estado ao rolar + menu mobile ---------- */
  const header = $("#header");
  const toggle = $("#menuToggle");
  const menu = $("#menu");

  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-open", open);
  };

  const initMenu = () => {
    toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
    window.addEventListener("resize", () => window.innerWidth > 860 && setMenu(false));
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  /* ---------- Link ativo no menu ---------- */
  const initActiveLinks = () => {
    const links = $$(".main-nav ul a");
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.classList.remove("active"));
          map.get(entry.target.id)?.classList.add("active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    map.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) io.observe(section);
    });
  };

  /* ---------- Animações de entrada ---------- */
  const initReveal = () => {
    const items = $$(".reveal");
    // atraso escalonado para irmãos dentro de grids
    items.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.setProperty("--delay", `${siblings.indexOf(el) * 0.08}s`);
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  };

  /* ---------- Contadores ---------- */
  const initCounters = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const format = (el, n) =>
      `${el.dataset.prefix || ""}${n.toLocaleString("pt-BR")}${el.dataset.suffix || ""}`;

    const run = (el) => {
      const target = Number(el.dataset.count);
      if (reduce) return (el.textContent = format(el, target));
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(el, Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            run(e.target);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.6 }
    );
    $$("[data-count]").forEach((el) => io.observe(el));
  };

  /* ---------- Mapa ---------- */
  const initMap = () => {
    const iframe = $("#mapa");
    const route = $("#rotaLink");
    if (!iframe) return;
    const q = encodeURIComponent(iframe.dataset.address);
    iframe.src = `https://maps.google.com/maps?q=${q}&t=m&z=14&output=embed`;
    route.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  };

  /* ---------- Planos -> formulário ---------- */
  const initPlans = () => {
    const form = $("#signupForm");
    $$("[data-plan]").forEach((btn) =>
      btn.addEventListener("click", () => {
        form.elements.plano.value = btn.dataset.plan;
        form.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => form.elements.nome.focus({ preventScroll: true }), 600);
      })
    );
  };

  /* ---------- Formulário ---------- */
  const validators = {
    nome: (v) => (v.trim().length >= 3 ? "" : "Informe seu nome completo."),
    telefone: (v) => (v.replace(/\D/g, "").length >= 10 ? "" : "Informe um telefone válido com DDD."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Informe um e-mail válido."),
    plano: (v) => (v ? "" : "Selecione um plano."),
  };

  const maskPhone = (value) => {
    const d = value.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d ? `(${d}` : "";
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };

  const initForm = () => {
    const form = $("#signupForm");
    const note = $("#formNote");

    const check = (field) => {
      const msg = validators[field.name](field.value);
      field.classList.toggle("invalid", Boolean(msg));
      field.parentElement.querySelector(".error").textContent = msg;
      return !msg;
    };

    form.elements.telefone.addEventListener("input", (e) => (e.target.value = maskPhone(e.target.value)));
    Object.keys(validators).forEach((name) => {
      const f = form.elements[name];
      f.addEventListener("blur", () => check(f));
      f.addEventListener("input", () => f.classList.contains("invalid") && check(f));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = Object.keys(validators).map((n) => check(form.elements[n])).every(Boolean);
      if (!ok) {
        note.textContent = "Revise os campos destacados.";
        return;
      }
      const d = Object.fromEntries(new FormData(form));
      const text = [
        `Olá! Quero fazer minha pré-matrícula na ${CONFIG.BRAND}.`,
        `Nome: ${d.nome}`,
        `WhatsApp: ${d.telefone}`,
        `E-mail: ${d.email}`,
        `Plano: ${d.plano}`,
      ].join("\n");
      note.textContent = "Abrindo o WhatsApp com seus dados...";
      window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      form.reset();
    });
  };

  /* ---------- Ano no rodapé ---------- */
  const initYear = () => {
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  };

  /* ---------- Início ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderIcons();
    initMenu();
    initActiveLinks();
    initReveal();
    initCounters();
    initMap();
    initPlans();
    initForm();
    initYear();
  });
})();
