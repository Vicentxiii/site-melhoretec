/* MelhoreTec — scripts das duas páginas */

/* Habilita o menu mobile (sem JS os links ficam visíveis e embrulhados) */
document.documentElement.classList.add("js");

const menuBtn = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");
if (menuBtn && menu) {
  const setMenu = open => {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  menuBtn.addEventListener("click", e => {
    e.stopPropagation();
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", e => {
    if (!menu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenu(false);
  });
}

/* Formulário: monta a mensagem e abre o WhatsApp */
const form = document.getElementById("f");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const extra = form.dataset.extra ? " " + form.dataset.extra : "";
    const msg = "Olá! Sou " + d.get("n") + " (" + d.get("t") + ", " + d.get("e") + "). Segmento: " + d.get("s") + "." + extra + " " + d.get("m");
    window.open("https://wa.me/5547991122521?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
}

/* Home: carrossel de sistemas integrados */
const trk = document.getElementById("trk");
if (trk) {
  const sys = "Limber Software,Linx Menew,Alfalabs,barFácil,Bee Food,Ema,Mogo,Multipedidos,Opdv,Sisfood,Takeat,Dynaset,Teknisa,Viavox,Vuca,xmenu,PDVlegal,CiSS,Colibri,CPlug,Consumer,DFranquias,Desbravador,Gourmetsa,MyTapp,Nola,Saipos,TOTVS,Zerofila,Cardápio Web,Siclop,Selbetti,NextSoft,Next Fit,LancheCard,Comanda10,Tascom,KeyAccess".split(",");
  trk.innerHTML = [...sys, ...sys].map(s => "<span>" + s + "</span>").join("");
}

/* Home: total do totem sobe cerca de 30% depois da sugestão de combo */
const tot = document.getElementById("tot");
if (tot) {
  let v = 32;
  const fim = 41.6;
  setTimeout(() => {
    const t = setInterval(() => {
      v = Math.min(fim, v + 0.4);
      tot.textContent = "R$ " + v.toFixed(2).replace(".", ",");
      if (v >= fim) clearInterval(t);
    }, 40);
  }, 2100);
}

/* Alugar totem: filtro por tamanho de tela */
const chips = document.querySelectorAll(".chip[data-v]");
if (chips.length) {
  const sel = new Set();
  const mods = [...document.querySelectorAll(".mod")];
  const clr = document.getElementById("clr");
  const aplicar = () => {
    mods.forEach(m => {
      const s = m.dataset.s.split(",");
      m.classList.toggle("off", sel.size > 0 && ![...sel].some(v => s.includes(v)));
      m.querySelectorAll("i").forEach((i, k) => i.classList.toggle("on", sel.has(s[k])));
    });
    clr.hidden = !sel.size;
  };
  chips.forEach(b => b.onclick = () => {
    const v = b.dataset.v;
    sel.has(v) ? sel.delete(v) : sel.add(v);
    b.setAttribute("aria-pressed", sel.has(v));
    aplicar();
  });
  clr.onclick = () => {
    sel.clear();
    chips.forEach(b => b.setAttribute("aria-pressed", "false"));
    aplicar();
  };
}

/* Monitores: duplica o conjunto de cards para o carrossel não ter quebra no loop */
const monSet = document.querySelector(".mon-set");
const monTrack = document.querySelector(".mon-track");
if (monSet && monTrack) {
  const clone = monSet.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  clone.querySelectorAll("a").forEach(a => { a.tabIndex = -1; });
  monTrack.appendChild(clone);
}

/* Títulos principais: contorno que se desenha e depois recebe o preenchimento */
document.querySelectorAll("h1[data-anim]").forEach(h1 => {
  const texto = h1.textContent.trim();
  h1.setAttribute("aria-label", texto);
  const contorno = document.createElement("span");
  contorno.className = "anim-title__stroke";
  contorno.setAttribute("aria-hidden", "true");
  contorno.textContent = texto;
  const preenchimento = document.createElement("span");
  preenchimento.className = "anim-title__fill";
  preenchimento.setAttribute("aria-hidden", "true");
  preenchimento.textContent = texto;
  h1.replaceChildren(contorno, preenchimento);
  h1.classList.add("anim-title");
});
