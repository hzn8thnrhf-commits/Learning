/* The Slip — the course. Each chapter is assembled from steps in the library (js/chapters, the original
   course) and new steps written for it, then given the same opening and closing:
     In one minute → the steps → In the numbers → Questions to ask → Red flags and a real case
     → Check yourself → Take it to work.
   The part files in js/course/ declare the chapters; compose() builds them when the app starts. */
(() => {
  "use strict";
  const SL = window.SLIP;
  const course = { parts: [], chapters: [] };
  SL.course = course;

  /* ---- what the part files call ---- */
  SL.part = (p) => course.parts.push(p);
  SL.chapter = (c) => course.chapters.push(c);
  /* borrow one step from a library chapter by its heading; `over` replaces fields (a new heading keeps the saved answer) */
  SL.use = (src, h, over) => ({ $use: [src, h], over });
  /* borrow every step of a library chapter */
  SL.all = (src, skip) => ({ $all: src, skip: skip || [] });
  /* borrow a scenario check written for a library chapter (js/extra.js) */
  SL.chk = (src, i) => ({ $chk: [src, i] });
  /* a new scenario check */
  SL.K = (who, sit, q, a, nums) => ({ who, sit, q, a, nums });

  /* the six teams a chapter can be tagged with, and the people behind each question */
  const TAGS = { UW: "Underwriters", EM: "Exposure management", "C&R": "Capital and reserving", "FP&A": "FP&A", GOV: "Underwriting governance", CAP: "Capacity providers", ALL: "Every team" };
  const WHO = { uw: "Underwriters", em: "Exposure management", cr: "Reserving and capital", fpa: "FP&A", gov: "Governance", clm: "Claims", cap: "Carriers", inv: "Investors" };
  SL.TAGS = TAGS;
  SL.WHO = WHO;

  const slug = (s) => String(s).toLowerCase().replace(/[’'“”"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const hash = (str) => { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h.toString(36); };
  SL.slug = slug;
  SL.hash = hash;

  SL.compose = () => {
    const { esc, fmt, paras, recap, stats, qa } = SL.kit;
    const LIB = Object.fromEntries(SL.lib.map((c) => [c.id, c]));
    const EXTRA = SL.extra || {};
    const libChecks = (id) => (LIB[id] && LIB[id].checks) || (EXTRA[id] || {}).checks || [];
    const fail = (m) => { throw new Error("The Slip course: " + m); };

    /* a library step, with its numbers kept apart from every other chapter's: its slider keys become "src.key" */
    function borrow(src, h, over) {
      const L = LIB[src] || fail(`no library chapter "${src}"`);
      const st = L.steps.find((s) => s.h === h) || fail(`no step "${h}" in ${src}`);
      const pre = src + ".";
      const sub = (v) => { const o = { $ans: v.$ans, $done: v.$done, $goal: v.$goal }; for (const k in v) if (k.startsWith(pre)) o[k.slice(pre.length)] = v[k]; return o; };
      const w = Object.assign({}, st, { $key: `${src}/${slug(h)}`, $src: src });
      ["scene", "live", "say", "after", "extra"].forEach((f) => { if (typeof st[f] === "function") w[f] = (v) => st[f](sub(v)); });
      if (st.goal) w.goal = Object.assign({}, st.goal, { test: (v) => st.goal.test(sub(v)) });
      if (st.ctl) w.ctl = st.ctl.map((k) => Object.assign({}, k, { k: pre + k.k }));
      if (st.set) w.set = Object.fromEntries(Object.entries(st.set).map(([k, x]) => [pre + k, x]));
      return Object.assign(w, over || {});
    }

    /* ---- the shared opening and closing ---- */
    const sitHTML = (k) => `<div class="sit"><p class="eyebrow">${esc(k.who || "The situation")}</p><div class="sit-t">${paras(k.sit)}</div>${k.nums ? stats(k.nums) : ""}</div>`;
    SL.sitHTML = sitHTML;
    const tagHTML = (ts) => (ts && ts.length ? `<span class="tags">${ts.map((t) => `<b class="tag" title="${esc(TAGS[t] || t)}">${esc(t === "ALL" ? "All teams" : t)}</b>`).join("")}</span>` : "");
    SL.tagHTML = tagHTML;
    const aimsHTML = (c) => `<div class="aims"><p class="eyebrow">By the end you should be able to</p><ul>${c.aims.map((t) => `<li>${fmt(t)}</li>`).join("")}</ul></div>`;
    const movesHTML = (rows) => `<dl class="k-moves">${rows.map(([k, v]) => `<div><dt>${fmt(k)}</dt><dd>${fmt(v)}</dd></div>`).join("")}</dl>`;
    const linksHTML = (rows) => `<div class="links"><p class="eyebrow">Who else it touches</p><ul>${rows.map(([t, x]) => `<li>${tagHTML([t])}<span>${fmt(x)}</span></li>`).join("")}</ul></div>`;
    const flagsHTML = (xs) => `<ul class="k-flags">${xs.map((t) => `<li>${fmt(t)}</li>`).join("")}</ul>`;
    const caseHTML = (x) => `<div class="case"><p class="eyebrow">A real case${x.when ? ` · ${esc(x.when)}` : ""}</p>${x.title ? `<p class="case-h">${fmt(x.title)}</p>` : ""}${paras(x.text)}${x.src ? `<p class="src">Source: ${esc(x.src)}</p>` : ""}</div>`;
    const workHTML = (c) => [["Check how we do it here", c.local], ["Try it at work", c.work]].filter((x) => x[1] && x[1].length)
      .map(([h, xs]) => `<div class="tw"><p class="eyebrow">${h}</p><ul>${xs.map((t) => `<li>${fmt(t)}</li>`).join("")}</ul></div>`).join("");

    function build(d, part) {
      const c = Object.assign({}, d, { part: part.id, partTitle: part.title, partLabel: part.label, shelf: !!part.shelf, steps: [], init: Object.assign({}, d.init || {}) });
      const used = new Set();
      const take = (src) => { if (used.has(src)) return; used.add(src); Object.entries(LIB[src].init || {}).forEach(([k, x]) => { c.init[`${src}.${k}`] = x; }); };
      const own = (st) => Object.assign({}, st, { $key: st.$key || `${c.id}/${slug(st.h)}` });

      if (d.gist || d.aims) c.steps.push({ isOpen: true, $key: `${c.id}/open`, h: "In one minute",
        say: d.lead || "The chapter’s main points come first. The steps that follow show why each one holds.",
        scene: () => (d.gist ? recap(d.gist) : ""), extra: d.aims ? aimsHTML(d) : "" });

      const first = c.steps.length;
      (d.steps || []).forEach((x) => {
        if (x.$use) { take(x.$use[0]); c.steps.push(borrow(x.$use[0], x.$use[1], x.over)); }
        else if (x.$all) { take(x.$all); LIB[x.$all].steps.filter((s) => !x.skip.includes(s.h)).forEach((s) => c.steps.push(borrow(x.$all, s.h))); }
        else c.steps.push(own(x));
      });
      c.nContent = c.steps.length - first;

      if (d.numbers) c.steps.push({ isClose: true, $key: `${c.id}/numbers`, h: "In the numbers",
        say: d.numbersSay || "Where this chapter shows up in the figures you work with, and who else it touches.",
        scene: () => movesHTML(d.numbers), extra: d.links ? linksHTML(d.links) : "" });

      if (d.qs && d.qs.length) {
        const teams = [...new Set(d.qs.map((x) => x.t))];
        const set = (t) => `<div class="qa-set">${d.qs.filter((x) => x.t === t).map((x) => qa(x)).join("")}</div>`;
        if (teams.length > 1) c.init._qt = 0;
        c.steps.push({ isClose: true, $key: `${c.id}/questions`, h: "Questions to ask",
          say: teams.length > 1 ? "Pick who you are meeting. Each question says what a good answer sounds like, and what to ask next if you do not get one." : "Each question says what a good answer sounds like, and what to ask next if you do not get one.",
          ctl: teams.length > 1 ? [{ k: "_qt", label: "Meeting", opts: teams.map((t) => WHO[t] || t) }] : undefined,
          scene: (v) => set(teams[teams.length > 1 ? v._qt : 0]) });
      }

      if (d.flags || d.example) c.steps.push({ isClose: true, $key: `${c.id}/flags`, h: d.flags ? "Red flags" : "A real case",
        say: d.flags ? d.flagsSay || "The signs that something is going wrong, and one time it did." : "",
        scene: () => (d.flags ? flagsHTML(d.flags) : caseHTML(d.example)), extra: d.flags && d.example ? caseHTML(d.example) : "" });

      const checks = (d.checks || []).map((k) => (k.$chk ? libChecks(k.$chk[0])[k.$chk[1]] || fail(`no check ${k.$chk.join("/")}`) : k));
      checks.forEach((k, j, all) => c.steps.push({ isCheck: true, chk: k, $key: "k/" + hash(k.q), h: all.length > 1 ? `Check yourself: ${j + 1} of ${all.length}` : "Check yourself", scene: () => sitHTML(k) }));

      if ((d.local && d.local.length) || (d.work && d.work.length)) c.steps.push({ isWork: true, $key: `${c.id}/work`, h: "Take it to work",
        say: "Practice differs between MGAs, so find out how yours does it. Then use the idea once, on your own book, while it is fresh.", scene: () => workHTML(c) });

      c.srcs = [...used];
      /* reading time: a minute a step, a little more for scenarios, less for the opening and closing screens */
      if (!c.minutes) c.minutes = Math.max(4, Math.round(c.nContent * 1.1 + checks.length * 1.5 + (c.steps.length - c.nContent - checks.length) * 0.5));
      const keys = new Set();
      c.steps.forEach((s) => { if (keys.has(s.$key)) fail(`two steps share the key ${s.$key} in ${c.id}`); keys.add(s.$key); });
      return c;
    }

    const parts = Object.fromEntries(course.parts.map((p) => [p.id, p]));
    const out = course.chapters.map((d) => build(d, parts[d.part] || fail(`no part "${d.part}" for ${d.id}`)));
    /* old addresses (#risk, #mga…) open the first chapter that now holds that chapter's steps */
    SL.alias = {};
    out.forEach((c) => c.srcs.forEach((s) => { if (!SL.alias[s]) SL.alias[s] = c.id; }));
    SL.libById = LIB;
    return out;
  };
})();
