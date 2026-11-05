const state = {
  lang: localStorage.getItem("orbit.lang") || "en",
  view: "home",
  filter: "all",
};

function t(key) {
  return I18N[state.lang][key] || I18N.en[key] || key;
}

function loc(obj) {
  return obj[state.lang] || obj.en;
}

function applyChrome() {
  document.documentElement.lang = state.lang === "lv" ? "lv" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.getElementById("langToggle").textContent =
    state.lang === "en" ? "LV" : "EN";
  document.querySelectorAll(".nav button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === state.view);
  });
}

function exampleCard(ex) {
  const copy = loc(ex);
  return `
    <article class="example" id="${ex.id}">
      <p class="idea">${ex.subject === "math" ? (state.lang === "lv" ? "Matemātika" : "Mathematics") : state.lang === "lv" ? "Fizika" : "Physics"}</p>
      <h3>${copy.title}</h3>
      <p>${copy.prompt}</p>
      <details>
        <summary>${state.lang === "lv" ? "Soļi (pēc mēģinājuma)" : "Steps (after you try)"}</summary>
        <pre class="formula">${copy.formula}</pre>
        <ol class="steps">${copy.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
      </details>
      <div class="check">
        <input data-answer="${ex.answer}" placeholder="${t("tryIt")}" />
        <button class="primary" data-check="${ex.id}">${t("check")}</button>
        <button class="ghost" data-hint="${ex.id}">${t("hint")}</button>
      </div>
      <p class="result" hidden></p>
    </article>`;
}

function renderHome() {
  return `
    <section class="hero">
      <div class="hero-copy">
        <p class="kicker">${t("heroKicker")}</p>
        <h1>${t("heroTitle")}</h1>
        <p class="lede">${t("heroLede")}</p>
        <div class="actions">
          <button class="primary" data-nav="math">${t("openMath")}</button>
          <button class="ghost" data-nav="physics">${t("openPhysics")}</button>
        </div>
      </div>
      <div class="card orbit-card">
        <div class="orbit" aria-hidden="true"><b></b><span></span><i></i></div>
        <p class="kicker">${t("orbitCaption")}</p>
      </div>
    </section>
    <h2 style="margin-top:36px">${t("ideasTitle")}</h2>
    <div class="grid">
      ${CURRICULUM.mathIdeas
        .map(
          (idea) => `
        <article class="card">
          <p class="idea">${idea.id}</p>
          <h3>${loc(idea).title}</h3>
          <p>${loc(idea).text}</p>
        </article>`
        )
        .join("")}
    </div>
    <h2 style="margin-top:36px">${t("physicsTitle")}</h2>
    <div class="grid">
      ${CURRICULUM.physics
        .map(
          (p) => `
        <article class="card">
          <h3>${loc(p).title}</h3>
          <p>${loc(p).text}</p>
        </article>`
        )
        .join("")}
    </div>
    <aside class="vendor">
      <h3>${t("vendorTitle")}</h3>
      <p>${t("vendorBody")}</p>
    </aside>`;
}

function renderMath() {
  return `
    <p class="kicker">${t("navMath")}</p>
    <h1>${t("ideasTitle")}</h1>
    <div class="chips">
      <button class="chip ${state.filter === "all" ? "on" : ""}" data-filter="all">All</button>
      ${CURRICULUM.mathModules
        .map(
          (m) =>
            `<button class="chip ${state.filter === m.id ? "on" : ""}" data-filter="${m.id}">${state.lang === "lv" ? m.lv : m.en}</button>`
        )
        .join("")}
    </div>
    <div class="grid">
      ${CURRICULUM.mathIdeas
        .map(
          (idea) => `
        <article class="topic">
          <h3>${loc(idea).title}</h3>
          <p>${loc(idea).text}</p>
        </article>`
        )
        .join("")}
    </div>
    <h2 style="margin-top:28px">${t("examples")}</h2>
    <div class="grid">
      ${EXAMPLES.filter((e) => e.subject === "math")
        .filter((e) => state.filter === "all" || e.module === state.filter)
        .map(exampleCard)
        .join("")}
    </div>`;
}

function renderPhysics() {
  return `
    <p class="kicker">${t("navPhysics")}</p>
    <h1>${t("physicsTitle")}</h1>
    <div class="grid">
      ${CURRICULUM.physics
        .map(
          (p) => `
        <article class="topic">
          <h3>${loc(p).title}</h3>
          <p>${loc(p).text}</p>
        </article>`
        )
        .join("")}
    </div>
    <h2 style="margin-top:28px">${t("examples")}</h2>
    <div class="grid">
      ${EXAMPLES.filter((e) => e.subject === "physics").map(exampleCard).join("")}
    </div>`;
}

function renderPractice() {
  return `
    <p class="kicker">${t("navPractice")}</p>
    <h1>${t("practiceTitle")}</h1>
    <p class="lede">${t("practiceLede")}</p>
    <div class="grid">${EXAMPLES.map(exampleCard).join("")}</div>`;
}

function render() {
  applyChrome();
  const app = document.getElementById("app");
  const views = { home: renderHome, math: renderMath, physics: renderPhysics, practice: renderPractice };
  app.innerHTML = (views[state.view] || renderHome)();
}

function openTutor(seed) {
  const panel = document.getElementById("tutor");
  panel.hidden = false;
  if (seed) sendChat(seed);
}

function addBubble(role, text) {
  const chat = document.getElementById("chat");
  const div = document.createElement("div");
  div.className = `bubble ${role}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function sendChat(text) {
  const value = (text || "").trim();
  if (!value) return;
  addBubble("user", value);
  addBubble("bot", "…");
  const pending = document.querySelector("#chat .bubble.bot:last-child");
  const reply = await Tutor.reply(value, state.lang);
  pending.textContent = reply;
}

function bootTutorWelcome() {
  const chat = document.getElementById("chat");
  if (chat.dataset.ready) return;
  chat.dataset.ready = "1";
  addBubble(
    "bot",
    state.lang === "lv"
      ? "Sveiks. Esmu Nova. Ielīmē uzdevumu vai nosauc tematu — vektori, taisne, sinuss, varbūtība, gravitācija, siltums…"
      : "Hi. I’m Nova. Paste a task or name a topic — vectors, line, sine, probability, gravity, heat…"
  );
}

document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) {
    state.view = nav.dataset.nav;
    state.filter = "all";
    render();
  }
  const filter = e.target.closest("[data-filter]");
  if (filter) {
    state.filter = filter.dataset.filter;
    render();
  }
  const hint = e.target.closest("[data-hint]");
  if (hint) {
    const ex = EXAMPLES.find((x) => x.id === hint.dataset.hint);
    bootTutorWelcome();
    openTutor(
      state.lang === "lv"
        ? `Padoms par uzdevumu: ${loc(ex).title}. ${loc(ex).prompt}`
        : `Hint for the task: ${loc(ex).title}. ${loc(ex).prompt}`
    );
  }
  const check = e.target.closest("[data-check]");
  if (check) {
    const box = check.parentElement;
    const input = box.querySelector("input");
    const result = box.parentElement.querySelector(".result");
    const ok =
      String(input.value).trim().replace(",", ".") ===
      String(input.dataset.answer);
    result.hidden = false;
    result.className = `result ${ok ? "ok" : "bad"}`;
    result.textContent = ok ? t("correct") : t("incorrect");
  }
});

document.getElementById("langToggle").addEventListener("click", () => {
  state.lang = state.lang === "en" ? "lv" : "en";
  localStorage.setItem("orbit.lang", state.lang);
  document.getElementById("chat").innerHTML = "";
  document.getElementById("chat").dataset.ready = "";
  render();
  bootTutorWelcome();
});

document.getElementById("openTutor").addEventListener("click", () => {
  bootTutorWelcome();
  document.getElementById("tutor").hidden = false;
});
document.getElementById("closeTutor").addEventListener("click", () => {
  document.getElementById("tutor").hidden = true;
});
document.getElementById("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  sendChat(input.value);
  input.value = "";
});

["apiUrl", "apiKey", "apiModel"].forEach((id) => {
  const el = document.getElementById(id);
  const key = "orbit." + id;
  el.value = localStorage.getItem(key) || "";
  el.addEventListener("change", () => localStorage.setItem(key, el.value.trim()));
});

render();
