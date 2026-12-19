/* =========================================================
   Bash in 10 Days — app logic
   - hash routing (#home, #day-3)
   - language switch (en / bn / both), remembered
   - progress tracking in localStorage (days, tasks, quiz)
   ========================================================= */

const STORE_KEY = "bash10-progress-v1";
const LANG_KEY = "bash10-lang";
const $ = (sel, el = document) => el.querySelector(sel);

/* ---------- state ---------- */
let state = loadState();
function loadState() {
  try {
    return { done: {}, tasks: {}, quiz: {}, ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") };
  } catch {
    return { done: {}, tasks: {}, quiz: {} };
  }
}
function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
  renderProgress();
  renderNav();
}

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const bi = (o, tag = "span", cls = "") =>
  typeof o === "string" ? `<${tag} class="${cls}">${o}</${tag}>`
    : `<${tag} class="t-en ${cls}">${o.en}</${tag}><${tag} class="t-bn ${cls}">${o.bn}</${tag}>`;
const bnDigits = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

function toast(msg) {
  const t = $("#toast");
  t.innerHTML = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

function confetti() {
  const colors = ["#22c55e", "#6366f1", "#f59e0b", "#ec4899", "#0ea5e9"];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.animationDelay = Math.random() * 0.6 + "s";
    c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3200);
  }
}

/* ---------- language ---------- */
function setLang(lang) {
  document.body.classList.remove("lang-en", "lang-bn", "lang-both");
  document.body.classList.add("lang-" + lang);
  document.documentElement.lang = lang === "bn" ? "bn" : "en";
  localStorage.setItem(LANG_KEY, lang);
  document.querySelectorAll("[data-setlang]").forEach((b) => b.classList.toggle("active", b.dataset.setlang === lang));
}
document.querySelectorAll("[data-setlang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.setlang)));

/* ---------- progress ring + nav ---------- */
function renderProgress() {
  const n = Object.keys(state.done).length;
  const total = LESSONS.length;
  const pct = Math.round((n / total) * 100);
  $("#ringFg").style.strokeDashoffset = 314.16 * (1 - n / total);
  $("#pctText").textContent = pct + "%";
  $("#countText").textContent = `${n} / ${total}`;
}

function renderNav() {
  const current = currentDay();
  $("#dayNav").innerHTML =
    `<a href="#home" class="${current === null ? "active" : ""}"><span class="num">🏠</span><span class="lbl"><b class="t-en">Start here</b><b class="t-bn">শুরু এখানে</b></span></a>` +
    LESSONS.map((l) => {
      const done = state.done[l.id];
      return `<a href="#day-${l.id}" class="${done ? "done" : ""} ${current === l.id ? "active" : ""} ${l.bonus ? "bonus" : ""}">
        <span class="num">${done ? "✓" : l.id}</span>
        <span class="lbl"><span>${l.emoji} <span class="t-en">${l.title.en}</span><span class="t-bn">${l.title.bn}</span></span>
        <small>${l.bonus ? "⭐ " : ""}<span class="t-en">${l.bonus ? "Bonus · " : ""}Day ${l.id}</span><span class="t-bn">${l.bonus ? "বোনাস · " : ""}দিন ${bnDigits(l.id)}</span> · ${l.time}</small></span>
      </a>`;
    }).join("");
}

/* ---------- code rendering ---------- */
function highlightLine(line, isScript) {
  if (/^\s*#/.test(line)) return `<span class="cmt">${esc(line)}</span>`;
  const m = line.match(/^(.*?\S)(\s+#\s.*)$/); // trailing comment
  const body = m ? esc(m[1]) + `<span class="cmt">${esc(m[2])}</span>` : esc(line);
  return isScript ? body : `<span class="prompt">$ </span>${body}`;
}

function renderExample(ex, i) {
  const isScript = !!ex.script;
  const codeHtml = ex.code.split("\n").map((ln) => highlightLine(ln, isScript)).join("\n");
  const outHtml = ex.output
    ? `<div class="out-pre"><pre class="out">${ex.output.split("\n").map((ln) =>
        ln.startsWith("$ ") ? `<span class="prompt">$ </span><span style="color:#e2e8f0">${esc(ln.slice(2))}</span>` : esc(ln)
      ).join("\n")}</pre></div>`
    : "";
  return `<div class="example">
    <div class="example-title"><span class="n">${i + 1}</span>${bi(ex.title)}</div>
    <div class="term">
      <div class="term-bar"><i></i><i></i><i></i><span>${isScript ? "📄 " + esc(ex.script) : "bash"}</span>
        <button class="copy-btn" data-copy="${encodeURIComponent(ex.code)}">Copy</button></div>
      <pre>${codeHtml}</pre>
      ${outHtml ? `<div class="out-label">output · ফলাফল</div>${outHtml}` : ""}
    </div>
    <div class="explain">${bi(ex.explain, "p")}</div>
  </div>`;
}

/* ---------- pages ---------- */
function renderHome() {
  const n = Object.keys(state.done).length;
  const next = LESSONS.find((l) => !state.done[l.id]) || LESSONS[LESSONS.length - 1];
  const finished = n === LESSONS.length;
  $("#main").innerHTML = `
    <section class="hero">
      <h1>Learn Bash in 10 easy days</h1>
      <p class="bn-title">১০টি সহজ দিনে ব্যাশ শেখো</p>
      ${bi(L(
        "No experience needed. One small lesson a day, with pictures, real examples, practice and a mini quiz. Switch between English and Bangla any time.",
        "কোনো অভিজ্ঞতা লাগবে না। প্রতিদিন একটা ছোট পাঠ — ছবি, আসল উদাহরণ, অনুশীলন আর ছোট কুইজসহ। যেকোনো সময় ইংরেজি আর বাংলা বদলাতে পারো।"
      ), "p")}
      <a class="cta" href="#day-${next.id}">${finished ? "🏆 " : "▶ "}${bi(finished
        ? L("Review the course", "কোর্সটা আবার দেখো")
        : n ? L(`Continue: Day ${next.id}`, `চালিয়ে যাও: দিন ${bnDigits(next.id)}`) : L("Start Day 1", "দিন ১ শুরু করো"))}</a>
      <div class="hero-term"><span class="p">$</span> echo "Ami Bash shikhchi!"<br>Ami Bash shikhchi!<br><span class="p">$</span> <span class="cursor"></span></div>
    </section>
    <div class="section expect">
      <h3><span class="ico">🎯</span>${bi(L("What to expect from 10 days", "১০ দিনে কী আশা করবে"))}</h3>
      ${bi(L(
        "With about 1–2 hours a day, 10 days is enough to become <b>comfortable and useful</b> with Bash: moving around the terminal, working with files, using pipes and everyday tools like <code>grep</code> and <code>find</code>, and writing small scripts that automate real tasks. It is <b>not</b> enough to master Bash — tricky quoting, robust error handling, deeper <code>sed</code>/<code>awk</code> and processes come with weeks of real use.",
        "প্রতিদিন ১–২ ঘণ্টা দিলে ১০ দিনে তুমি ব্যাশে <b>স্বচ্ছন্দ আর কাজের উপযোগী</b> হয়ে উঠবে: টার্মিনালে ঘোরাফেরা, ফাইল নিয়ে কাজ, পাইপ আর <code>grep</code>, <code>find</code>-এর মতো রোজকার টুল ব্যবহার, আর আসল কাজ অটোমেট করার ছোট স্ক্রিপ্ট লেখা। তবে ব্যাশে <b>দক্ষ</b> হতে এটা যথেষ্ট নয় — জটিল কোটিং, ঠিকঠাক এরর হ্যান্ডলিং, গভীর <code>sed</code>/<code>awk</code> আর প্রসেস শিখতে কয়েক সপ্তাহের বাস্তব ব্যবহার লাগে।"
      ), "p")}
      ${bi(L(
        "<b>Get the most out of it:</b> type every example yourself, practise a little every day, check your scripts with <a href=\"https://www.shellcheck.net\" target=\"_blank\" rel=\"noopener\">ShellCheck</a>, and after Day 10 automate one real annoyance from your own work.",
        "<b>সবচেয়ে বেশি শিখতে:</b> প্রতিটি উদাহরণ নিজে টাইপ করো, প্রতিদিন একটু অনুশীলন করো, তোমার স্ক্রিপ্ট <a href=\"https://www.shellcheck.net\" target=\"_blank\" rel=\"noopener\">ShellCheck</a> দিয়ে যাচাই করো, আর ১০ম দিনের পর নিজের কাজের একটা বিরক্তিকর কাজ অটোমেট করো।"
      ), "p")}
    </div>
    ${finished ? `<div class="section" style="text-align:center;background:linear-gradient(135deg,#fef9c3,#dcfce7)">
      <div style="font-size:54px">🏆</div>
      <h2 style="margin:4px 0">${bi(L("Course complete! You are a Bash beginner no more.", "কোর্স শেষ! তুমি আর নতুন নও, এখন তুমি ব্যাশ জানো।"))}</h2>
      <p>${bi(L("Next: write a script that saves you time every day.", "এরপর: এমন একটা স্ক্রিপ্ট লেখো যা প্রতিদিন তোমার সময় বাঁচায়।"))}</p></div>` : ""}
    <div class="how">
      <div><b>📖 ${bi(L("Read", "পড়ো"))}</b>${bi(L("Short lesson + picture", "ছোট পাঠ + ছবি"))}</div>
      <div><b>⌨️ ${bi(L("Try", "চেষ্টা করো"))}</b>${bi(L("Copy each example into your terminal", "প্রতিটি উদাহরণ টার্মিনালে চালাও"))}</div>
      <div><b>✅ ${bi(L("Practice", "অনুশীলন"))}</b>${bi(L("Tick the tasks and take the quiz", "কাজগুলো টিক দাও, কুইজ দাও"))}</div>
      <div><b>🏁 ${bi(L("Complete", "শেষ করো"))}</b>${bi(L("Mark the day done — progress is saved", "দিনটা শেষ চিহ্নিত করো — অগ্রগতি সেভ থাকে"))}</div>
    </div>
    <div class="grid-days">
      ${LESSONS.map((l) => `<a class="day-card ${l.bonus ? "bonus" : ""}" href="#day-${l.id}">
        ${state.done[l.id] ? `<span class="badge">✓ ${bi(L("Done", "শেষ"))}</span>` : ""}
        <div class="emoji">${l.emoji}</div>
        <div class="dlabel">${l.bonus ? "⭐ " : ""}${bi(l.bonus ? L("Bonus · Day " + l.id, "বোনাস · দিন " + bnDigits(l.id)) : L("Day " + l.id, "দিন " + bnDigits(l.id)))}</div>
        <h3>${bi(l.title.en ? { en: l.title.en, bn: l.title.bn } : l.title)}</h3>
        <small style="color:var(--muted)">⏱ ${l.time}</small>
      </a>`).join("")}
    </div>`;
}

function renderDay(id) {
  const l = LESSONS.find((x) => x.id === id);
  if (!l) return renderHome();
  const done = !!state.done[l.id];
  const prev = LESSONS.find((x) => x.id === id - 1);
  const next = LESSONS.find((x) => x.id === id + 1);

  $("#main").innerHTML = `
    <div class="lesson-head">
      <div class="big-emoji">${l.emoji}</div>
      <div>
        <div class="dlabel">${l.bonus ? "⭐ " : ""}${bi(l.bonus
          ? L("Bonus day · Day " + l.id, "বোনাস দিন · দিন " + bnDigits(l.id))
          : L("Day " + l.id + " of 10", "দিন " + bnDigits(l.id) + " / ১০"))}</div>
        <h1 class="t-en">${l.title.en}</h1>
        <h2 class="t-bn">${l.title.bn}</h2>
      </div>
    </div>
    <div class="meta-row">
      <span class="chip">⏱ ${l.time}</span>
      <span class="chip">🧪 ${l.examples.length} ${bi(L("examples", "উদাহরণ"))}</span>
      <span class="chip">✅ ${l.tasks.length} ${bi(L("tasks", "কাজ"))}</span>
      ${done ? `<span class="chip" style="background:#dcfce7;color:#166534">🎉 ${bi(L("Completed " + state.done[l.id], "শেষ করেছ " + state.done[l.id]))}</span>` : ""}
    </div>

    <div class="section">
      <h3><span class="ico">💡</span>${bi(L("The idea", "মূল ধারণা"))}</h3>
      ${bi(l.intro, "p")}
      <div class="analogy"><div class="ae">${l.analogy.emoji}</div><div>${bi(l.analogy, "div", "para")}</div></div>
      ${l.setup ? `<div class="tip" style="background:#e0f2fe"><div class="ti">🛠️</div><div>${bi(l.setup, "div", "para")}</div></div>` : ""}
    </div>

    <div class="section">
      <h3><span class="ico">🗺️</span>${bi(L("Picture it", "ছবিতে দেখো"))}</h3>
      <div class="diagram">${l.diagram}</div>
      <div class="diagram-caption">${bi(l.caption)}</div>
    </div>

    <div class="section">
      <h3><span class="ico">📋</span>${bi(L("Commands for today", "আজকের কমান্ড"))}</h3>
      <table class="cmd-table">
        <tr><th>${bi(L("Command", "কমান্ড"))}</th><th>${bi(L("What it does", "কী করে"))}</th></tr>
        ${l.commands.map(([c, en, bn]) => `<tr><td><code>${esc(c)}</code></td><td>${bi({ en, bn })}</td></tr>`).join("")}
      </table>
    </div>

    <div class="section">
      <h3><span class="ico">⌨️</span>${bi(L("Try it yourself", "নিজে চালিয়ে দেখো"))}</h3>
      ${l.examples.map(renderExample).join("")}
      <div class="tip"><div class="ti">✨</div><div>${bi(l.tip, "div", "para")}</div></div>
    </div>

    <div class="section">
      <h3><span class="ico">🏋️</span>${bi(L("Practice", "অনুশীলন"))}</h3>
      <ul class="tasks">
        ${l.tasks.map((t, i) => {
          const key = `${l.id}-${i}`;
          const ch = !!state.tasks[key];
          return `<li><label class="${ch ? "checked" : ""}"><input type="checkbox" data-task="${key}" ${ch ? "checked" : ""}/>
            <span class="task-text">${bi(t, "div", "para")}</span></label></li>`;
        }).join("")}
      </ul>
    </div>

    <div class="section">
      <h3><span class="ico">🧠</span>${bi(L("Mini quiz", "ছোট কুইজ"))}</h3>
      ${l.quiz.map((q, qi) => {
        const key = `${l.id}-${qi}`;
        const picked = state.quiz[key];
        return `<div class="q" data-q="${key}" data-answer="${q.answer}">
          <div class="qtext">${qi + 1}. ${bi(q.q)}</div>
          <div class="opts">${q.options.map((o, oi) => {
            let cls = "";
            if (picked !== undefined) { if (oi === q.answer) cls = "right"; else if (oi === picked) cls = "wrong"; }
            return `<button class="opt ${cls}" data-opt="${oi}" ${picked !== undefined ? "disabled" : ""}>${typeof o === "string" ? `<code>${esc(o)}</code>` : bi(o)}</button>`;
          }).join("")}</div>
          <div class="feedback">${picked !== undefined ? (picked === q.answer ? "🎉 " : "💡 ") + bi(q.why) : ""}</div>
        </div>`;
      }).join("")}
    </div>

    <div class="complete-bar">
      <div class="cb-text">
        ${done
          ? `<b>${bi(L("Great job! Day " + l.id + " is complete.", "দারুণ! দিন " + bnDigits(l.id) + " শেষ।"))}</b><br><small>${bi(L("You can still review any time.", "যেকোনো সময় আবার দেখতে পারো।"))}</small>`
          : `<b>${bi(L("Finished the examples and practice?", "উদাহরণ আর অনুশীলন শেষ?"))}</b><br><small>${bi(L("Mark this day complete to track your progress.", "অগ্রগতি রাখতে দিনটা শেষ চিহ্নিত করো।"))}</small>`}
      </div>
      <button class="btn ${done ? "btn-undo" : "btn-done"}" id="doneBtn">${done ? bi(L("↺ Mark as not done", "↺ শেষ হয়নি করো")) : bi(L("✔ Mark Day " + l.id + " complete", "✔ দিন " + bnDigits(l.id) + " শেষ"))}</button>
    </div>

    <div class="pager">
      ${prev ? `<a href="#day-${prev.id}">← ${bi(L("Day " + prev.id, "দিন " + bnDigits(prev.id)))}</a>` : `<a href="#home">← ${bi(L("Home", "হোম"))}</a>`}
      ${next ? `<a href="#day-${next.id}">${bi(L("Day " + next.id, "দিন " + bnDigits(next.id)))} →</a>` : `<a href="#home">${bi(L("Finish 🏆", "শেষ 🏆"))} →</a>`}
    </div>`;

  // events
  $("#doneBtn").addEventListener("click", () => {
    if (state.done[l.id]) {
      delete state.done[l.id];
    } else {
      state.done[l.id] = new Date().toISOString().slice(0, 10);
      const all = Object.keys(state.done).length === LESSONS.length;
      confetti();
      toast(all ? "🏆 All lessons complete! সব পাঠ শেষ!" : `🎉 Day ${l.id} complete! দিন ${bnDigits(l.id)} শেষ!`);
    }
    saveState();
    renderDay(l.id);
  });

  document.querySelectorAll("[data-task]").forEach((cb) =>
    cb.addEventListener("change", () => {
      if (cb.checked) state.tasks[cb.dataset.task] = true; else delete state.tasks[cb.dataset.task];
      cb.closest("label").classList.toggle("checked", cb.checked);
      saveState();
      const allTicked = l.tasks.every((_, i) => state.tasks[`${l.id}-${i}`]);
      if (allTicked && !state.done[l.id]) toast("All tasks ticked! Now mark the day complete ✔ · সব কাজ শেষ!");
    })
  );

  document.querySelectorAll(".q").forEach((qEl) =>
    qEl.querySelectorAll(".opt").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.quiz[qEl.dataset.q] = Number(btn.dataset.opt);
        saveState();
        renderDay(l.id);
        document.querySelector(`[data-q="${qEl.dataset.q}"]`).scrollIntoView({ block: "center" });
      })
    )
  );
}

/* ---------- copy buttons (delegated) ---------- */
document.addEventListener("click", async (e) => {
  const b = e.target.closest(".copy-btn");
  if (!b) return;
  const text = decodeURIComponent(b.dataset.copy);
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
  }
  b.textContent = "Copied ✓";
  setTimeout(() => (b.textContent = "Copy"), 1400);
});

/* ---------- routing ---------- */
function currentDay() {
  const m = location.hash.match(/^#day-(\d+)$/);
  return m ? Number(m[1]) : null;
}
function route() {
  const d = currentDay();
  d ? renderDay(d) : renderHome();
  renderNav();
  $("#sidebar").classList.remove("open");
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

$("#menuBtn").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
$("#resetBtn").addEventListener("click", () => {
  if (confirm("Reset all progress? সব অগ্রগতি মুছে ফেলবে?")) {
    state = { done: {}, tasks: {}, quiz: {} };
    saveState();
    route();
  }
});

/* ---------- start ---------- */
setLang(localStorage.getItem(LANG_KEY) || "both");
renderProgress();
route();
