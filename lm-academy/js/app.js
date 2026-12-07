/* The Slip — shell: contents, the step-by-step lesson player, daily review, reference cards and the glossary. No framework, no build. */
(() => {
  "use strict";
  const SL = window.SLIP;
  const { esc, fmt, paras, qa } = SL.kit;
  const CH = SL.compose();
  const PARTS = SL.course.parts;
  const MAIN = CH.filter((c) => !c.shelf);
  const SHELF = CH.filter((c) => c.shelf);
  const REF = window.SLIP_REF || { teams: [], classes: [], kpis: [] };
  const BY = Object.fromEntries(CH.map((c) => [c.id, c]));
  const app = document.getElementById("app");
  const back = document.getElementById("backfab");
  const { hash, slug, sitHTML, tagHTML } = SL;

  /* ---- saved progress ---- */
  const KEY = "the-slip/v3", OLD = "the-slip/v2";
  const blank = () => ({ at: {}, done: {}, ans: {}, rev: {} });
  let S = blank();
  const read = (k) => { try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };
  /* progress saved by the old, syllabus-ordered course: answers were keyed by chapter and step number. Each is moved
     to the step's lasting key, so a question answered there shows as answered wherever the step now sits. */
  function migrate(o) {
    const n = blank(), LIB = SL.libById, X = SL.extra || {};
    Object.entries(o.ans || {}).forEach(([k, val]) => {
      const m = /^([a-z0-9]+):(\d+)(g.*)?$/i.exec(k), L = m && LIB[m[1]];
      if (!L) return;
      const j = +m[2];
      let key;
      if (j < L.steps.length) key = `${L.id}/${slug(L.steps[j].h)}`;
      else { const ck = (L.checks || (X[L.id] || {}).checks || [])[j - L.steps.length]; if (!ck) return; key = "k/" + hash(ck.q); }
      n.ans[m[3] ? `${key}#${m[3]}` : key] = val;
    });
    Object.entries(o.rev || {}).forEach(([id, e]) => { const h = id.slice(id.indexOf("~") + 1); if (!n.rev[h] || n.rev[h].due > e.due) n.rev[h] = e; });
    ["mgamap", "panel"].forEach((id) => { if (o.done && o.done[id] && BY[id]) n.done[id] = o.done[id]; });
    return n;
  }
  const saved = read(KEY);
  if (saved) S = Object.assign(blank(), saved);
  else { const o = read(OLD); if (o) { S = migrate(o); save(); } }
  /* today as a whole number of local days, for scheduling review */
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
  const dayName = (n) => new Date(n * 864e5).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

  const call = (x, v) => (typeof x === "function" ? x(v) : x);
  const ICON = {
    back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    repeat: '<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13"/><path d="M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>',
    cards: '<rect x="3.5" y="6" width="12" height="15" rx="2"/><path d="M8 3h10.5a2 2 0 0 1 2 2v12.5"/>',
    chart: '<path d="M4 20h16"/><path d="M7 16v-5"/><path d="M12 16V6"/><path d="M17 16v-8"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
    book: '<path d="M5 4.5h10.5A2.5 2.5 0 0 1 18 7v13H7.5A2.5 2.5 0 0 1 5 17.5z"/><path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H18"/>',
    shelf: '<path d="M4 20h16"/><path d="M6 20V6h3v14"/><path d="M10.5 20V4h3v16"/><path d="M15.2 20.3l-1-13 3-.3 1 13"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

  /* ---- chapter state: the numbers you set carry from step to step ---- */
  const VALS = {};
  const vals = (c) => VALS[c.id] || (VALS[c.id] = Object.assign({}, c.init || {}));
  /* every step has a lasting key, so saved answers survive the course being rearranged */
  const ansKey = (c, i) => c.steps[i].$key;
  /* a goal's key carries its version, so a reworked exercise is not shown as already solved */
  const goalKey = (c, i) => `${ansKey(c, i)}#g${(c.steps[i].goal && c.steps[i].goal.v) || ""}`;
  const view = (c, i) => Object.assign({}, vals(c), { $ans: S.ans[ansKey(c, i)], $done: S.ans[ansKey(c, i)] !== undefined, $goal: !!S.ans[goalKey(c, i)] });
  /* answer options are shown in a shuffled order that is stable for each step, so position never gives the answer away */
  const optText = (o) => (Array.isArray(o) ? o[0] : o);
  const optNote = (o) => (Array.isArray(o) ? o[1] : "");
  function order(st) {
    const n = st.ask.opts.length, idx = st.ask.opts.map((_, j) => j);
    if (st.ask.fix) return idx;
    let h = 2166136261;
    for (const ch of st.$key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    for (let k = n - 1; k > 0; k--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const r = h % (k + 1); [idx[k], idx[r]] = [idx[r], idx[k]]; }
    return idx;
  }
  const label = (c) => (c.shelf ? "Reference shelf" : `${c.num} · ${c.title}`);

  /* ---- review: every question you answer comes back at growing intervals (1, 2, 4, 8, 16, 32 days) ---- */
  const INT = [0, 1, 2, 4, 8, 16, 32];
  const cid = (st) => hash((st.ask && st.ask.q) || (st.chk && st.chk.q) || st.h || "");
  const CARDS = {};
  MAIN.forEach((c) => c.steps.forEach((st, i) => { if ((st.ask || st.chk) && !CARDS[cid(st)]) CARDS[cid(st)] = { c, st, i }; }));
  const enrol = (c, st) => { const id = cid(st); if (CARDS[id] && !S.rev[id]) S.rev[id] = { b: 1, due: today() + 1 }; };
  const grade = (id, ok) => { const e = S.rev[id] || { b: 1 }; e.b = ok ? Math.min(e.b + 1, INT.length - 1) : 1; e.due = today() + INT[e.b]; S.rev[id] = e; save(); };
  const dueIds = () => { const t = today(); return Object.keys(S.rev).filter((id) => CARDS[id] && S.rev[id].due <= t); };
  /* questions answered before review existed join the deck, spread over the next few days */
  (() => {
    let n = 0; const t = today();
    Object.entries(CARDS).forEach(([id, { c, i }]) => { if (!S.rev[id] && S.ans[ansKey(c, i)] !== undefined) S.rev[id] = { b: 1, due: t + (n++ % 5) }; });
    if (n) save();
  })();
  function nextDue() {
    const t = today(), later = Object.keys(S.rev).filter((id) => CARDS[id] && S.rev[id].due > t).map((id) => S.rev[id].due);
    if (!later.length) return null;
    const d = Math.min(...later);
    return { day: d, n: later.filter((x) => x === d).length };
  }

  /* ---- contents ---- */
  const nextUp = () => MAIN.find((c) => !S.done[c.id]) || MAIN[0];
  const progress = (c) => { const at = S.at[c.id] || 0, done = !!S.done[c.id]; return { at, done, p: done ? 100 : Math.round((at / Math.max(1, c.steps.length - 1)) * 100) }; };
  function row(c, up) {
    const { at, done, p } = progress(c);
    return `<a class="ch${done ? " is-done" : ""}${c === up ? " is-next" : ""}" href="#${c.id}">
      <span class="ch-n">${done ? icon("check") : esc(c.num)}</span>
      <span class="ch-main"><b>${esc(c.title)}</b><span>${fmt(c.blurb)}</span>
        <span class="ch-meta">${tagHTML(c.teams)}<span>${c.minutes} min${!done && at > 0 ? ` · step ${at + 1} of ${c.steps.length}` : ""}${done ? " · done" : ""}</span></span>
        ${!done && at > 0 ? `<span class="ch-bar"><i style="width:${p}%"></i></span>` : ""}
      </span>
    </a>`;
  }
  function viewHome() {
    const up = nextUp();
    const started = Object.keys(S.at).length > 0 || Object.keys(S.done).length > 0 || Object.keys(S.ans).length > 0;
    const doneN = MAIN.filter((c) => S.done[c.id]).length;
    const due = dueIds().length, nd = nextDue();
    const revLine = due ? `${due} question${due === 1 ? "" : "s"} due today, about ${Math.max(2, Math.round(Math.min(due, 10) * 0.5))} minutes` : nd ? `Nothing due today. Next: ${dayName(nd.day)}` : "Questions you answer in chapters come back here";
    const parts = PARTS.filter((p) => !p.shelf).map((p) => {
      const cs = MAIN.filter((c) => c.part === p.id);
      if (!cs.length) return "";
      const d = cs.filter((c) => S.done[c.id]).length;
      return `<section class="part" id="part-${esc(p.id)}"><h3><b>${esc(p.label)}</b><span>${esc(p.title)}</span><em>${d}/${cs.length}</em></h3>${p.sub ? `<p class="part-sub">${fmt(p.sub)}</p>` : ""}${cs.map((c) => row(c, up)).join("")}</section>`;
    }).join("");
    const shelf = PARTS.find((p) => p.shelf);
    return `<div class="spread home">
      <header class="page cover"><div class="cover-in">
        <p class="eyebrow">A field guide to the London Market</p>
        <h1>The Slip</h1>
        <p class="lede">How an MGA works, team by team: what each one owns, the numbers it argues about, and the questions to ask.</p>
        <a class="btn" href="#${up.id}">${started ? `Continue: ${esc(up.num)} ${esc(up.title)}` : "Start here"}${icon("next")}</a>
        <div class="cover-acts">${due ? `<a class="btn-2" href="#review">${icon("repeat")}Review: ${due} due</a>` : ""}<a class="btn-2" href="#ref">${icon("cards")}Before a meeting</a></div>
        <p class="cover-foot">${doneN} of ${MAIN.length} chapters done</p>
      </div></header>
      <main class="page list"><div class="list-in">
        <h2 class="eyebrow">Contents</h2>
        <p class="intro">Start with the map of the business and your panel. Then one part for each team you work with: what it owns, how its numbers work, and what to ask it. Tags show which teams a chapter helps you talk to.</p>
        <nav class="chs">${parts}</nav>
        <section class="part"><h3><b>Tools</b><span>For the day job</span></h3>
          <a class="gloss-link" href="#ref">${icon("cards")}<span><b>Before a meeting</b><span>${REF.teams.length} team cards and ${REF.classes.length} class cards: their numbers, what to ask, the red flags</span></span>${icon("next")}</a>
          <a class="gloss-link" href="#ref/questions">${icon("chat")}<span><b>Question bank</b><span>Every question in the course, by team, with what a good answer sounds like</span></span>${icon("next")}</a>
          <a class="gloss-link" href="#ref/kpis">${icon("chart")}<span><b>Measures</b><span>${REF.kpis.length} KPIs: formula, meaning, what to watch</span></span>${icon("next")}</a>
          <a class="gloss-link" href="#review">${icon("repeat")}<span><b>Daily review</b><span>${revLine}</span></span>${icon("next")}</a>
          <a class="gloss-link" href="#glossary">${icon("book")}<span><b>Glossary</b><span>${window.SLIP_DATA.glossary.length} terms, searchable</span></span>${icon("next")}</a>
        </section>
        ${shelf && SHELF.length ? `<section class="part shelf"><h3><b>${esc(shelf.label)}</b><span>${esc(shelf.title)}</span></h3>${shelf.sub ? `<p class="part-sub">${fmt(shelf.sub)}</p>` : ""}
          ${[...new Set(SHELF.map((c) => c.group || ""))].map((g) => `${g ? `<h4 class="rgroup">${esc(g)}</h4>` : ""}${SHELF.filter((c) => (c.group || "") === g).map((c) => `<a class="rrow${S.done[c.id] ? " is-done" : ""}" href="#${c.id}"><b>${esc(c.title)}</b><span>${fmt(c.blurb)}</span><em>${S.done[c.id] ? "Read" : `${c.minutes} min`}</em></a>`).join("")}`).join("")}</section>` : ""}
        <p class="fine">Figures in the models are invented to teach, not market data. Real cases are dated and sourced. <button type="button" class="linkish" data-act="reset">Reset progress</button></p>
      </div></main>
    </div>`;
  }

  /* ---- the lesson player ---- */
  let cur = null; // { c, i }
  function controlsHTML(st, v) {
    if (!st.ctl) return "";
    return `<div class="ctls">${st.ctl.map((k) => {
      if (k.opts) return `<div class="ctl"><span class="ctl-l">${esc(k.label)}</span><div class="seg-ctl" role="group" aria-label="${esc(k.label)}">${k.opts.map((o, j) => `<button type="button" data-act="opt" data-k="${esc(k.k)}" data-v="${j}" aria-pressed="${v[k.k] === j}">${esc(o)}</button>`).join("")}</div></div>`;
      const show = k.fmt ? k.fmt(v[k.k]) : String(v[k.k]);
      return `<label class="ctl"><span class="ctl-l"><span>${esc(k.label)}</span><output data-out="${esc(k.k)}">${esc(show)}</output></span><input type="range" data-k="${esc(k.k)}" min="${k.min}" max="${k.max}" step="${k.step || 1}" value="${v[k.k]}"></label>`;
    }).join("")}</div>`;
  }
  function askHTML(c, i, st) {
    if (!st.ask) return "";
    const a = S.ans[ansKey(c, i)];
    const done = a !== undefined;
    return `<div class="ask${done ? " answered" : ""}"><p class="ask-q">${fmt(st.ask.q)}</p>
      <div class="ask-opts">${order(st).map((j) => `<button type="button" data-act="answer" data-j="${j}"${done ? " disabled" : ""} class="${done && j === st.ask.a ? "right" : ""}${done && j === a && j !== st.ask.a ? "wrong" : ""}">${fmt(optText(st.ask.opts[j]))}</button>`).join("")}</div>
      ${done ? `<div class="ask-why">${a !== st.ask.a && optNote(st.ask.opts[a]) ? `<p class="ask-miss">${fmt(optNote(st.ask.opts[a]))}</p>` : ""}<p><b>${a === st.ask.a ? "Yes." : "Not quite."}</b> ${fmt(st.ask.why)}</p></div>` : ""}</div>`;
  }
  /* a challenge for a step with controls: something to achieve, ticked once the reader gets there */
  function goalHTML(st, v) {
    if (!st.goal) return "";
    return `<div class="goal${v.$goal ? " met" : ""}" data-goal><span class="goal-k">${v.$goal ? "Done" : "Try this"}</span><p>${fmt(v.$goal ? st.goal.done : st.goal.say)}</p></div>`;
  }
  /* a scenario: think first, then compare with a model answer and say how you did */
  function checkBody(k, shown, rate, pre) {
    return `<div class="chk"><p class="ask-q">${fmt(k.q)}</p>
      ${shown ? `<div class="chk-a"><span class="goal-k">A model answer</span>${paras(k.a)}</div>
        <div class="chk-rate"><span>How did you do?</span><div class="seg-ctl" role="group">${["I missed some", "I had the main points"].map((t, j) => `<button type="button" data-act="${pre}rate" data-j="${j}" aria-pressed="${rate === j}">${t}</button>`).join("")}</div></div>`
      : `<button type="button" class="btn-2" data-act="${pre}reveal">Show a model answer</button>`}</div>`;
  }
  const liveHTML = (st, v, where) => (st.live ? `<div class="live live-${where}" data-live>${paras(st.live(v))}</div>` : "");
  const stageHTML = (st, v) => (st.scene ? st.scene(v) : "");

  function viewChapter(c) {
    const i = Math.min(S.at[c.id] || 0, c.steps.length - 1);
    cur = { c, i };
    const st = c.steps[i];
    const v = view(c, i);
    const last = i === c.steps.length - 1;
    const waiting = ((st.ask || st.isCheck) && !v.$done) || (st.goal && !v.$goal);
    return `<div class="spread lesson">
      <section class="page stage-page"><div class="stage-top"><span class="eyebrow">${i === 0 && st.isOpen ? "In one minute" : esc(label(c))}</span></div>
        <div class="stage-wrap"><div class="stage" id="stage">${stageHTML(st, v)}</div>${liveHTML(st, v, "stage")}</div></section>
      <section class="page talk-page">
        <div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="${c.steps.length}" aria-valuenow="${i + 1}" aria-label="Step ${i + 1} of ${c.steps.length}">${c.steps.map((_, j) => `<i class="${j < i ? "past" : j === i ? "now" : ""}"></i>`).join("")}</div>
        <div class="talk" id="talk">
          ${i === 0 ? `<p class="talk-k">${c.shelf ? "Reference shelf" : `${esc(c.partLabel)} · ${esc(c.partTitle)}`}</p><h1 class="talk-t">${c.shelf ? "" : `<span>${esc(c.num)}</span> `}${esc(c.title)}</h1>${c.teams ? tagHTML(c.teams) : ""}` : ""}
          ${st.h && !(i === 0 && st.isOpen) ? `<h2>${fmt(st.h)}</h2>` : ""}
          ${st.isCheck ? "" : `<div class="say">${paras(call(st.say, v) || "")}</div>`}
          ${st.extra ? call(st.extra, v) : ""}
          ${st.isCheck ? checkBody(st.chk, v.$done, v.$ans, "") : ""}
          ${askHTML(c, i, st)}
          ${goalHTML(st, v)}
          ${controlsHTML(st, v)}
          ${liveHTML(st, v, "talk")}
          ${st.after && v.$done ? `<div class="say">${paras(call(st.after, v))}</div>` : ""}
        </div>
        <div class="nav"><button type="button" class="nav-b" data-act="prev"${i === 0 ? " disabled" : ""} aria-label="Previous step">${icon("back")}</button>
          <button type="button" class="nav-n${waiting ? " quiet" : ""}" data-act="next">${last ? (c.shelf ? "Finish topic" : "Finish chapter") : waiting ? "Skip" : "Next"}${icon(last ? "check" : "next")}</button></div>
      </section>
    </div>`;
  }

  function refreshStage() {
    const { c, i } = cur, st = c.steps[i];
    let v = view(c, i);
    if (st.goal && !v.$goal && st.goal.test(v)) {
      S.ans[goalKey(c, i)] = 1; save(); v = view(c, i);
      const g = document.querySelector("[data-goal]");
      if (g) g.outerHTML = goalHTML(st, v);
      const n = document.querySelector(".nav-n");
      if (n && !(st.ask && !v.$done)) { n.classList.remove("quiet"); n.firstChild.textContent = i === c.steps.length - 1 ? (c.shelf ? "Finish topic" : "Finish chapter") : "Next"; }
    }
    const stage = document.getElementById("stage");
    if (stage) stage.innerHTML = stageHTML(st, v);
    if (st.live) document.querySelectorAll("[data-live]").forEach((el) => { el.innerHTML = paras(st.live(v)); });
    (st.ctl || []).forEach((k) => {
      const o = document.querySelector(`[data-out="${k.k}"]`);
      if (o) o.textContent = k.fmt ? k.fmt(v[k.k]) : String(v[k.k]);
      document.querySelectorAll(`[data-act="opt"][data-k="${k.k}"]`).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.v === v[k.k])));
    });
  }

  function go(delta) {
    if (!cur) return;
    const { c, i } = cur;
    const j = i + delta;
    if (j < 0) return;
    if (j >= c.steps.length) { S.done[c.id] = Date.now(); S.at[c.id] = 0; save(); location.hash = c.shelf ? "home/shelf" : "home"; return; }
    S.at[c.id] = j; save();
    if (delta > 0 && c.steps[j].set) Object.assign(vals(c), c.steps[j].set);
    render(delta > 0 ? "fwd" : "rev");
  }

  /* ---- daily review: up to ten due questions, mixed across chapters ---- */
  let R = null;
  function startReview() {
    const t = today(), by = {}, out = [];
    dueIds().sort((a, b) => S.rev[a].due - S.rev[b].due || (hash(a + t) < hash(b + t) ? -1 : 1))
      .forEach((id) => (by[CARDS[id].c.id] = by[CARDS[id].c.id] || []).push(id));
    const qs = Object.values(by), want = Math.min(10, qs.reduce((a, q) => a + q.length, 0));
    while (out.length < want) qs.forEach((q) => { if (q.length && out.length < want) out.push(q.shift()); });
    R = { ids: out, k: 0, res: {}, day: t };
  }
  function reviewEnd() {
    const n = R.ids.length, res = Object.values(R.res), right = res.filter((x) => x.ok).length;
    const more = dueIds().length, nd = nextDue();
    const after = more ? `${more} more ${more === 1 ? "is" : "are"} due.` : nd ? `Next review: ${dayName(nd.day)}, ${nd.n} question${nd.n === 1 ? "" : "s"}.` : "";
    return `<div class="spread gloss">
      <header class="page cover small"><div class="cover-in"><p class="eyebrow">Daily review</p><h1>${n ? "Done for today" : "Nothing due"}</h1>
        <p class="lede">${n ? `${right} of ${res.length} right. ` : "Questions you answer in chapters come back here: the next day, then after two, four and eight days, and longer while you keep getting them right. "}${after}</p>
        <div class="cover-acts">${more ? `<button type="button" class="btn" data-act="r-more">Review ${Math.min(10, more)} more${icon("next")}</button>` : ""}<a class="btn-2" href="#home">Contents</a></div>
      </div></header>
      <main class="page list"><div class="list-in">${n ? `<h2 class="eyebrow">What came back today</h2><ul class="k-check rv">${R.ids.map((id, j) => {
        const { c, st } = CARDS[id], r = R.res[j];
        return `<li class="${r && r.ok ? "" : "n"}"><span><b>${esc(c.num)} ${esc(c.title)}.</b> ${fmt((st.ask || st.chk).q)}</span></li>`;
      }).join("")}</ul>` : ""}</div></main></div>`;
  }
  function viewReview() {
    if (!R || R.day !== today()) startReview();
    const n = R.ids.length;
    if (R.k >= n) return reviewEnd();
    const id = R.ids[R.k], { c, st } = CARDS[id], r = R.res[R.k] || {};
    let scene = "";
    try { scene = st.chk ? sitHTML(st.chk) : st.scene ? st.scene(Object.assign({}, c.init || {}, { $ans: undefined, $done: false, $goal: false })) : ""; } catch (e) { scene = ""; }
    const answered = st.chk ? r.rate !== undefined : r.pick !== undefined;
    const body = st.chk ? checkBody(st.chk, r.shown, r.rate, "r-") : `<div class="ask${answered ? " answered" : ""}"><p class="ask-q">${fmt(st.ask.q)}</p>
      <div class="ask-opts">${order(st).map((j) => `<button type="button" data-act="r-pick" data-j="${j}"${answered ? " disabled" : ""} class="${answered && j === st.ask.a ? "right" : ""}${answered && j === r.pick && j !== st.ask.a ? "wrong" : ""}">${fmt(optText(st.ask.opts[j]))}</button>`).join("")}</div>
      ${answered ? `<div class="ask-why">${r.pick !== st.ask.a && optNote(st.ask.opts[r.pick]) ? `<p class="ask-miss">${fmt(optNote(st.ask.opts[r.pick]))}</p>` : ""}<p><b>${r.pick === st.ask.a ? "Yes." : "Not quite."}</b> ${fmt(st.ask.why)}</p></div>` : ""}</div>`;
    return `<div class="spread lesson review">
      <section class="page stage-page"><div class="stage-top"><span class="eyebrow">Review · ${esc(c.num)} ${esc(c.title)}</span></div>
        <div class="stage-wrap"><div class="stage" id="stage">${scene}</div></div></section>
      <section class="page talk-page">
        <div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${R.k + 1}" aria-label="Question ${R.k + 1} of ${n}">${R.ids.map((_, j) => `<i class="${j < R.k ? "past" : j === R.k ? "now" : ""}"></i>`).join("")}</div>
        <div class="talk" id="talk"><h2>${st.chk ? "Think it through" : fmt(st.h)}</h2>${body}</div>
        <div class="nav"><button type="button" class="nav-b" data-act="r-home" aria-label="Back to contents">${icon("back")}</button>
          <button type="button" class="nav-n${answered ? "" : " quiet"}" data-act="r-next">${answered ? (R.k === n - 1 ? "Finish" : "Next") : "Skip"}${icon(answered && R.k === n - 1 ? "check" : "next")}</button></div>
      </section></div>`;
  }

  /* ---- reference: cards to read before a meeting ---- */
  const TEAM = Object.fromEntries(REF.teams.map((t) => [t.id, t]));
  const CLS = Object.fromEntries(REF.classes.map((k) => [k.id, k]));
  const FAM = {};
  REF.classes.forEach((k) => (FAM[k.family] = FAM[k.family] || []).push(k));
  const sec = (h, inner) => (inner ? `<section class="rc-sec"><h3>${h}</h3>${inner}</section>` : "");
  const ul = (xs) => (xs && xs.length ? `<ul class="rc-list">${xs.map((t) => `<li>${fmt(t)}</li>`).join("")}</ul>` : "");
  const facts = (rows) => `<dl class="facts">${rows.filter((r) => r[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${fmt(v)}</dd></div>`).join("")}</dl>`;
  const rrow = (href, b, sub) => `<a class="rrow" href="${href}"><b>${esc(b)}</b><span>${fmt(sub)}</span></a>`;
  /* the chapters that ask questions of a team, so a card can point to where its subject is taught */
  const chaptersFor = (tid) => MAIN.filter((c) => (c.qs || []).some((x) => x.t === tid));
  function viewRefHome() {
    return `<div class="spread gloss">
      <header class="page cover small ref"><div class="cover-in"><p class="eyebrow">Tools</p><h1>Before a meeting</h1>
        <p class="lede">Pick who you are seeing. Each card gives their numbers, the questions to ask, what a good answer sounds like and the red flags.</p>
        <div class="cover-acts"><a class="btn-2" href="#ref/questions">${icon("chat")}Question bank</a><a class="btn-2" href="#ref/kpis">${icon("chart")}Measures</a><a class="btn-2" href="#glossary">${icon("book")}Glossary</a></div>
      </div></header>
      <main class="page list"><div class="list-in">
        <section class="part"><h3><b>Teams</b><span>Who owns what</span></h3>${REF.teams.map((t) => rrow(`#ref/team/${t.id}`, t.name, t.line)).join("")}</section>
        ${Object.keys(FAM).map((f) => `<section class="part"><h3><b>${esc(f)}</b></h3>${FAM[f].map((k) => rrow(`#ref/class/${k.id}`, k.name, k.line)).join("")}</section>`).join("")}
      </div></main></div>`;
  }
  function viewTeam(t) {
    const cs = chaptersFor(t.id);
    return `<div class="spread gloss">
      <header class="page cover small ref"><div class="cover-in"><p class="eyebrow">Team</p><h1>${esc(t.name)}</h1><p class="lede">${fmt(t.line)}</p>
        ${facts([["Owns", t.owns], ["Their numbers", t.numbers], ["Their year", t.year]])}
      </div></header>
      <main class="page list"><div class="list-in rc">
        ${sec("What they need from you", ul(t.need))}
        ${sec("What you need from them", ul(t.give))}
        ${sec("Questions to ask", (t.questions || []).map((x) => qa(x)).join(""))}
        ${sec("Red flags", ul(t.flags))}
        ${sec("Check how we do it here", ul(t.local))}
        ${cs.length ? sec("Where the course covers it", cs.map((c) => rrow(`#${c.id}`, `${c.num} ${c.title}`, c.blurb)).join("")) : ""}
      </div></main></div>`;
  }
  function viewClass(k) {
    return `<div class="spread gloss">
      <header class="page cover small ref"><div class="cover-in"><p class="eyebrow">${esc(k.family)}</p><h1>${esc(k.name)}</h1><p class="lede">${fmt(k.line)}</p>
        ${facts([["Covers", k.covers], ["Priced on", k.priced], ["Losses come from", k.drivers], ["Exposure is controlled by", k.exposure], ["Claims take", k.tail]])}
      </div></header>
      <main class="page list"><div class="list-in rc">
        ${sec("Watch in the numbers", ul(k.watch))}
        ${sec("Questions to ask the underwriter", (k.questions || []).map((x) => qa(x)).join(""))}
        ${sec("Red flags", ul(k.flags))}
        ${k.loss ? sec("A real loss", `<p class="rc-p">${fmt(k.loss.text)}</p>${k.loss.src ? `<p class="src">Source: ${esc(k.loss.src)}</p>` : ""}`) : ""}
        ${k.market ? sec(`The market now <em>${esc(k.market.asOf)}</em>`, `<p class="rc-p">${fmt(k.market.text)}</p>${k.market.src ? `<p class="src">Source: ${esc(k.market.src)}</p>` : ""}`) : ""}
        ${sec("Check how we do it here", ul(k.local))}
      </div></main></div>`;
  }
  let kq = "";
  const kpiList = () => {
    const n = kq.trim().toLowerCase();
    const xs = n ? REF.kpis.filter((k) => [k.term, k.formula, k.means, k.watch, k.area].join(" ").toLowerCase().includes(n)) : REF.kpis;
    if (!xs.length) return `<p class="fine">Nothing matches “${esc(kq.trim())}”.</p>`;
    const areas = [...new Set(xs.map((k) => k.area))];
    return areas.map((a) => `<section class="part"><h3><b>${esc(a)}</b></h3><dl class="gl kp">${xs.filter((k) => k.area === a).map((k) => `<div><dt>${esc(k.term)}</dt>${k.formula ? `<dd class="kp-f">${fmt(k.formula)}</dd>` : ""}<dd>${fmt(k.means)}</dd>${k.watch ? `<dd class="kp-w"><b>Watch:</b> ${fmt(k.watch)}</dd>` : ""}</div>`).join("")}</dl></section>`).join("");
  };
  function viewKpis() {
    return `<div class="spread gloss">
      <header class="page cover small ref"><div class="cover-in"><p class="eyebrow">Tools</p><h1>Measures</h1>
        <p class="lede">The numbers the teams argue about: how each is worked out, what it tells you and what to watch.</p>
        <label class="search">${icon("search")}<input id="kq" type="search" placeholder="Search ${REF.kpis.length} measures" value="${esc(kq)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Search the measures"></label>
      </div></header>
      <main class="page list"><div class="list-in" id="kl">${kpiList()}</div></main></div>`;
  }
  /* the question bank: the team cards' questions, then every chapter's, then the class cards' for underwriters */
  let qf = "all";
  const qList = () => {
    const out = REF.teams.filter((t) => qf === "all" || qf === t.id).map((t) => {
      const fromCh = MAIN.flatMap((c) => (c.qs || []).filter((x) => x.t === t.id).map((x) => qa(x, `${c.num} ${c.title}`)));
      return `<section class="part"><h3><b>${esc(t.name)}</b><em>${(t.questions || []).length + fromCh.length}</em></h3>${(t.questions || []).map((x) => qa(x)).join("")}${fromCh.join("")}</section>`;
    });
    if (qf === "all" || qf === "uw") out.push(`<section class="part"><h3><b>Underwriters, class by class</b></h3>${REF.classes.map((k) => (k.questions || []).map((x) => qa(x, k.name)).join("")).join("")}</section>`);
    return out.join("");
  };
  function viewQuestions() {
    return `<div class="spread gloss">
      <header class="page cover small ref"><div class="cover-in"><p class="eyebrow">Tools</p><h1>Question bank</h1>
        <p class="lede">Each question comes with what a good answer sounds like, and what to ask next if you do not get one.</p>
        <div class="chips" role="group" aria-label="Team">${[["all", "All teams"], ...REF.teams.map((t) => [t.id, t.short || t.name])].map(([id, nm]) => `<button type="button" data-act="qf" data-v="${id}" aria-pressed="${qf === id}">${esc(nm)}</button>`).join("")}</div>
      </div></header>
      <main class="page list"><div class="list-in rc" id="ql">${qList()}</div></main></div>`;
  }

  /* ---- glossary ---- */
  let gq = "";
  const GL = window.SLIP_DATA.glossary.map(([term, def]) => ({ term, def })).sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
  const glossList = () => {
    const n = gq.trim().toLowerCase();
    const items = n ? GL.filter((g) => g.term.toLowerCase().includes(n) || g.def.toLowerCase().includes(n)) : GL;
    if (!items.length) return `<p class="fine">Nothing matches “${esc(gq.trim())}”.</p>`;
    return `<dl class="gl">${items.map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd></div>`).join("")}</dl>`;
  };
  function viewGlossary() {
    return `<div class="spread gloss">
      <header class="page cover small"><div class="cover-in"><p class="eyebrow">Tools</p><h1>Glossary</h1>
        <p class="lede">Market jargon in plain words.</p>
        <label class="search">${icon("search")}<input id="gq" type="search" placeholder="Search ${GL.length} terms" value="${esc(gq)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Search the glossary"></label>
      </div></header>
      <main class="page list"><div class="list-in" id="gl">${glossList()}</div></main>
    </div>`;
  }

  /* ---- routing ---- */
  let last = "";
  function render(dir) {
    let h = location.hash.replace(/^#/, "") || "home";
    if (!BY[h] && SL.alias[h]) h = SL.alias[h];
    let html, isLesson = false;
    if (h === "review" && last !== "review" && R && R.k >= R.ids.length && dueIds().length) startReview();
    if (BY[h]) { html = viewChapter(BY[h]); isLesson = true; }
    else if (h === "review") { cur = null; html = viewReview(); isLesson = R.k < R.ids.length; }
    else if (h === "glossary") { html = viewGlossary(); cur = null; }
    else if (h === "ref") { html = viewRefHome(); cur = null; }
    else if (h === "ref/kpis") { html = viewKpis(); cur = null; }
    else if (h === "ref/questions") { html = viewQuestions(); cur = null; }
    else if (h.startsWith("ref/team/") && TEAM[h.slice(9)]) { html = viewTeam(TEAM[h.slice(9)]); cur = null; }
    else if (h.startsWith("ref/class/") && CLS[h.slice(10)]) { html = viewClass(CLS[h.slice(10)]); cur = null; }
    else { html = viewHome(); cur = null; }
    const from = last;
    last = h;
    app.innerHTML = html;
    app.dataset.dir = dir || "";
    document.body.classList.toggle("in-lesson", isLesson);
    back.hidden = h === "home" || h.startsWith("home/");
    back.setAttribute("href", h.startsWith("ref/") ? "#ref" : "#home");
    window.scrollTo(0, 0);
    const talk = document.getElementById("talk");
    if (talk) talk.scrollTop = 0;
    /* returning to the contents from a chapter keeps that chapter's part in view */
    const anchor = h === "home/shelf" ? document.querySelector(".part.shelf") : BY[from] && !BY[from].shelf && h === "home" ? document.getElementById(`part-${BY[from].part}`) : null;
    if (anchor && anchor.scrollIntoView) anchor.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", () => render());
  /* re-draw after an answer, keeping the answer in view */
  function keep(sel) {
    render();
    const el = document.querySelector(sel || ".ask-why, .chk-a");
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-act]");
    if (!t) return;
    const act = t.dataset.act;
    if (act === "next") go(1);
    else if (act === "prev") go(-1);
    else if (act === "answer" && cur) {
      const { c, i } = cur;
      S.ans[ansKey(c, i)] = +t.dataset.j; enrol(c, c.steps[i]); save();
      const y = document.getElementById("talk").scrollTop;
      render();
      const talk = document.getElementById("talk");
      talk.scrollTop = y;
      const why = talk.querySelector(".ask-why");
      if (why && why.scrollIntoView) why.scrollIntoView({ block: "nearest", behavior: "smooth" });
    } else if (act === "reveal" && cur) {
      const { c, i } = cur;
      S.ans[ansKey(c, i)] = -1; enrol(c, c.steps[i]); save(); keep();
    } else if (act === "rate" && cur) {
      const { c, i } = cur;
      S.ans[ansKey(c, i)] = +t.dataset.j; save(); keep(".chk-rate");
    } else if (act === "r-pick" && R) {
      const id = R.ids[R.k], j = +t.dataset.j, ok = j === CARDS[id].st.ask.a;
      R.res[R.k] = { pick: j, ok }; grade(id, ok); keep();
    } else if (act === "r-reveal" && R) {
      R.res[R.k] = { shown: true }; keep();
    } else if (act === "r-rate" && R) {
      const ok = t.dataset.j === "1";
      R.res[R.k] = { shown: true, rate: +t.dataset.j, ok }; grade(R.ids[R.k], ok); keep(".chk-rate");
    } else if (act === "r-next" && R) { R.k++; render("fwd"); }
    else if (act === "r-more") { startReview(); render("fwd"); }
    else if (act === "r-home") { location.hash = "home"; }
    else if (act === "qf") {
      qf = t.dataset.v;
      document.getElementById("ql").innerHTML = qList();
      document.querySelectorAll('[data-act="qf"]').forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === qf)));
    } else if (act === "opt" && cur) {
      vals(cur.c)[t.dataset.k] = +t.dataset.v;
      refreshStage();
    } else if (act === "reset") {
      if (t.dataset.armed) { S = blank(); save(); Object.keys(VALS).forEach((k) => delete VALS[k]); render(); }
      else { t.dataset.armed = "1"; t.textContent = "Tap again to erase everything"; }
    }
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "gq") { gq = t.value; document.getElementById("gl").innerHTML = glossList(); return; }
    if (t.id === "kq") { kq = t.value; document.getElementById("kl").innerHTML = kpiList(); return; }
    if (t.type === "range" && cur && t.dataset.k) { vals(cur.c)[t.dataset.k] = +t.value; refreshStage(); }
  });
  document.addEventListener("keydown", (e) => {
    if (!cur || e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });
  /* swipe between steps, but never while dragging a slider */
  let sw = null;
  document.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    sw = cur && e.touches.length === 1 && !e.target.closest("input, .seg-ctl") ? { x: t.clientX, y: t.clientY } : null;
  }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (!sw) return;
    const t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y;
    sw = null;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 50) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  render();

  if (!window.SLIP_ARTIFACT && "serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    /* when a new version takes over, reload once so the page never runs a mix of old and new files */
    const had = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !reloaded) { reloaded = true; location.reload(); } });
    window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((r) => r.update()).catch(() => {}); });
  }
})();
