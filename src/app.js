import { getLinks } from "./data/links.js";

const CATEGORY_LABELS = {
  learning: "לימוד",
  tools: "כלים",
  community: "קהילה",
  personal: "אישי",
};

const THEME_KEY = "theme";

const state = {
  links: getLinks(),
  query: "",
  category: "all",
};

const els = {
  search: document.getElementById("search"),
  filters: document.querySelectorAll(".filter"),
  list: document.getElementById("links"),
  empty: document.getElementById("empty"),
  count: document.getElementById("results-count"),
  themeToggle: document.getElementById("theme-toggle"),
  toast: document.getElementById("toast"),
};

/* ---------- סינון ---------- */

function getFilteredLinks() {
  const q = state.query.trim().toLowerCase();
  return state.links.filter((link) => {
    const inCategory = state.category === "all" || link.category === state.category;
    if (!inCategory) return false;
    if (!q) return true;
    return [link.title, link.description, link.url, CATEGORY_LABELS[link.category]]
      .some((field) => field.toLowerCase().includes(q));
  });
}

/* ---------- הדגשת התאמות ---------- */

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// מחזיר צמתי DOM שבהם כל התאמה לחיפוש עטופה ב-<mark> (ללא innerHTML)
function highlight(text, query) {
  const q = query.trim();
  if (!q) return [document.createTextNode(text)];
  // split עם קבוצה לוכדת: אינדקסים אי-זוגיים הם ההתאמות
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "gi"));
  const nodes = [];
  parts.forEach((part, i) => {
    if (!part) return;
    if (i % 2 === 0) {
      nodes.push(document.createTextNode(part));
    } else {
      const mark = document.createElement("mark");
      mark.className = "highlight";
      mark.textContent = part;
      nodes.push(mark);
    }
  });
  return nodes;
}

/* ---------- רינדור ---------- */

function createCard(link) {
  const li = document.createElement("li");
  li.className = "card";

  const tag = document.createElement("span");
  tag.className = `tag tag-${link.category}`;
  tag.textContent = CATEGORY_LABELS[link.category];

  const title = document.createElement("h2");
  title.className = "card-title";
  const anchor = document.createElement("a");
  anchor.href = link.url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.append(...highlight(link.title, state.query));
  title.append(anchor);

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.append(...highlight(link.description, state.query));

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const url = document.createElement("bdi");
  url.className = "card-url";
  url.dir = "ltr";
  url.textContent = link.url;

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "copy-btn";
  copyBtn.textContent = "העתקה";
  copyBtn.setAttribute("aria-label", `העתקת הקישור ${link.title}`);
  copyBtn.addEventListener("click", () => copyToClipboard(link.url, copyBtn));

  footer.append(url, copyBtn);
  li.append(tag, title, desc, footer);
  return li;
}

function render() {
  const results = getFilteredLinks();
  els.list.replaceChildren(...results.map(createCard));
  els.empty.hidden = results.length > 0;
  els.count.textContent = `מציג ${results.length} מתוך ${state.links.length} קישורים`;
}

/* ---------- העתקה ---------- */

async function copyToClipboard(text, button) {
  let ok = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {
    ok = false;
  }

  if (!ok) {
    // גיבוי לדפדפנים / הקשרים ללא Clipboard API
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
  }

  showToast(ok ? "הקישור הועתק" : "ההעתקה נכשלה");
  if (ok) {
    button.textContent = "הועתק ✓";
    button.classList.add("copied");
    setTimeout(() => {
      button.textContent = "העתקה";
      button.classList.remove("copied");
    }, 1500);
  }
}

let toastTimer;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 1800);
}

/* ---------- מצב כהה ---------- */

function applyTheme(theme) {
  const dark = theme === "dark";
  if (dark) document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
  els.themeToggle.setAttribute("aria-pressed", String(dark));
  els.themeToggle.querySelector(".theme-icon").textContent = dark ? "☀️" : "🌙";
  const label = dark ? "מעבר למצב בהיר" : "מעבר למצב כהה";
  els.themeToggle.querySelector(".theme-label").textContent = dark ? "מצב בהיר" : "מצב כהה";
  els.themeToggle.setAttribute("aria-label", label);
  els.themeToggle.title = label;
}

function initTheme() {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(current);
  els.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* localStorage לא זמין */
    }
  });
}

/* ---------- אירועים ---------- */

els.search.addEventListener("input", (e) => {
  state.query = e.target.value;
  render();
});

els.filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.category = btn.dataset.category;
    els.filters.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    render();
  });
});

initTheme();
render();
