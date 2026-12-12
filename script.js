/* =========================================================
   Gasthof Rose – Script
   ========================================================= */

/* PLATZHALTER: echte Öffnungszeiten eintragen.
   Schlüssel = Wochentag (0 = Sonntag … 6 = Samstag), Werte = [von, bis] im Format "HH:MM".
   "24:00" = Mitternacht. Leeres Array = Ruhetag. */
const OPENING_HOURS = {
  0: [["11:00", "21:00"]],
  1: [],
  2: [],
  3: [["11:30", "14:00"], ["17:30", "23:00"]],
  4: [["11:30", "14:00"], ["17:30", "23:00"]],
  5: [["11:30", "14:00"], ["17:30", "24:00"]],
  6: [["11:30", "24:00"]],
};
/* Live-Status „Jetzt geöffnet / geschlossen“ – erst auf true setzen,
   wenn OPENING_HOURS die echten Zeiten enthält. */
const SHOW_LIVE_STATUS = false;

const DAY_NAMES = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

/* ---------- Navigation ---------- */
const nav = $("#nav");
const burger = $("#burger");
const links = $("#navLinks");
const fab = $(".fab");

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 40);
  const res = $("#reservieren").getBoundingClientRect();
  fab.classList.toggle("show", y > window.innerHeight * 0.8 && (res.top > window.innerHeight || res.bottom < 0));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  links.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
$$("a", links).forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ---------- Scroll-Reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const siblings = $$(".reveal", e.target.parentElement);
    e.target.style.transitionDelay = `${Math.min(siblings.indexOf(e.target), 5) * 80}ms`;
    e.target.classList.add("in");
    io.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el) => io.observe(el));

/* ---------- Fotos: echtes Bild anzeigen, sobald es existiert ---------- */
$$(".photo[data-img]").forEach((el) => {
  const img = new Image();
  img.onload = () => { el.style.setProperty("--img", `url("${el.dataset.img}")`); el.classList.add("has-img"); };
  img.src = el.dataset.img;
});

/* ---------- Speisekarte Tabs ---------- */
const tabs = $$('[role="tab"]');
const indicator = $(".tab-indicator");
function moveIndicator(tab) {
  indicator.style.width = `${tab.offsetWidth}px`;
  indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
}
function selectTab(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute("aria-controls"));
    panel.hidden = !on;
    panel.classList.toggle("is-active", on);
  });
  moveIndicator(tab);
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    next.focus();
    selectTab(next);
  });
});
window.addEventListener("resize", () => moveIndicator($('[role="tab"][aria-selected="true"]')));
requestAnimationFrame(() => moveIndicator(tabs[0]));

/* ---------- Live-Öffnungsstatus ---------- */
function openStatus(now = new Date()) {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  for (const [from, to] of OPENING_HOURS[day]) {
    if (mins >= toMin(from) && mins < toMin(to)) {
      return { open: true, text: `Jetzt geöffnet · bis ${to === "24:00" ? "Mitternacht" : to + " Uhr"}` };
    }
  }
  // nächste Öffnung suchen
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7;
    const slot = OPENING_HOURS[d].find(([from]) => i > 0 || toMin(from) > mins);
    if (slot) {
      const when = i === 0 ? "heute" : i === 1 ? "morgen" : DAY_NAMES[d];
      return { open: false, text: `Gerade geschlossen · öffnet ${when} um ${slot[0]} Uhr` };
    }
  }
  return { open: false, text: "Gerade geschlossen" };
}
function renderStatus() {
  if (!SHOW_LIVE_STATUS) {
    ["#heroStatus", "#liveStatus"].forEach((sel) => { $(sel).hidden = true; });
    return;
  }
  const s = openStatus();
  ["#heroStatus", "#liveStatus"].forEach((sel) => {
    const el = $(sel);
    el.classList.toggle("is-open", s.open);
    el.classList.toggle("is-closed", !s.open);
    $(".status-text", el).textContent = s.text;
  });
  const today = new Date().getDay();
  $$("#hoursList li").forEach((li) => li.classList.toggle("today", Number(li.dataset.day) === today));
}
renderStatus();
setInterval(renderStatus, 60_000);

/* ---------- Reservierung ---------- */
const dateInput = $("#f-date");
const timeSelect = $("#f-time");
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
dateInput.min = iso(new Date());

function fillTimes() {
  const prev = timeSelect.value;
  timeSelect.innerHTML = "";
  if (!dateInput.value) {
    timeSelect.add(new Option("Erst Datum wählen", ""));
    return;
  }
  const d = new Date(dateInput.value + "T12:00");
  const slots = OPENING_HOURS[d.getDay()];
  if (!slots.length) {
    timeSelect.add(new Option(`${DAY_NAMES[d.getDay()]} ist Ruhetag`, ""));
    return;
  }
  timeSelect.add(new Option("Bitte wählen", ""));
  const isToday = dateInput.value === iso(new Date());
  const nowMins = new Date().getHours() * 60 + new Date().getMinutes();
  slots.forEach(([from, to]) => {
    // letzte Reservierung 1 Stunde vor Schluss (warme Küche)
    for (let m = toMin(from); m <= toMin(to) - 60; m += 30) {
      if (isToday && m <= nowMins + 30) continue;
      const t = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
      timeSelect.add(new Option(`${t} Uhr`, t));
    }
  });
  if (timeSelect.options.length === 1) timeSelect.options[0].text = "Heute keine Zeiten mehr frei";
  if ([...timeSelect.options].some((o) => o.value === prev)) timeSelect.value = prev;
}
dateInput.addEventListener("change", fillTimes);
fillTimes();

const pers = $("#f-pers");
$$(".stepper button").forEach((b) => b.addEventListener("click", () => {
  pers.value = Math.min(120, Math.max(1, (Number(pers.value) || 1) + Number(b.dataset.step)));
}));

$("#resForm").addEventListener("submit", (e) => {
  const form = e.currentTarget;
  if (form.action.includes("RESERVIERUNG@GASTHOF-ROSE.DE")) {
    e.preventDefault();
    $("#formMsg").textContent = "Demo-Modus: Das Formular wird aktiv, sobald die E-Mail-Adresse des Gasthofs eingetragen ist.";
    return;
  }
  if (Number(pers.value) > 12) {
    $("#formMsg").textContent = "Für Gruppen ab 13 Personen melden wir uns persönlich bei Ihnen.";
  }
});

$("#year").textContent = new Date().getFullYear();
