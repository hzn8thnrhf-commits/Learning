/* Part 6. Appetite and capital: why carriers give capacity, how much capital it uses, and what they want back. */
(() => {
  const SL = window.SLIP;
  const { use, chk, K } = SL;
  const { esc, fmt, plot, bars, stats, wfall, money, num, pct, signed } = SL.kit;

  SL.part({ id: "6", label: "Part 6", title: "Appetite and capital", sub: "Talking to capital and the carriers: risk appetite and limits, how much capital a carrier needs, the return it expects, and where capacity comes from." });

  /* ---- 6.1: the MGA’s own appetite ---- */
  const MRISK = [
    ["Capacity", "A carrier leaves, or cuts its limits, at renewal. Without capacity the MGA cannot trade.", "No carrier above 40% of capacity, and at least six months’ notice in every agreement."],
    ["Earnings", "Profit commission and sliding-scale commission swing with the loss ratio, and may be clawed back.", "Profit commission no more than a fifth of planned revenue, accrued only once a year is mature."],
    ["Operational", "Binding outside authority, late bordereaux, failed systems. Errors can become claims against the MGA itself.", "Every breach of authority reported to the carrier within five working days; no bordereau later than 30 days."],
    ["Conduct", "Poor outcomes or poor value for customers, which the FCA holds the MGA responsible for as well as the carrier.", "Every product reviewed for fair value each year; none renewed with a concern still open."],
    ["Liquidity", "Premium and claims money passing through, client money rules, and commission paid later than it is earned.", "Cash of at least three months’ fixed costs, excluding money held for carriers and clients."]
  ];
  SL.chapter({
    id: "risk-appetite", part: "6", num: "6.1", teams: ["GOV", "EM", "CAP"],
    title: "Risk appetite and limits",
    blurb: "Capacity, appetite and tolerance; what an appetite statement holds; how it becomes a limit; the three lines of defence; and the MGA’s own appetite.",
    lead: "Every limit in your binder starts as a sentence in a carrier’s risk appetite statement. This chapter shows how a board’s appetite becomes a line size or an aggregate, who polices it, what happens when it is breached, and why an MGA needs an appetite of its own.",
    gist: [
      "**Capacity** is what a firm could lose before it breaches a hard constraint; **appetite** is what its board is willing to risk; **tolerance** is the variation allowed before action.",
      "An appetite statement covers several dimensions, for every material risk, not only underwriting. It becomes useful only when it is translated, step by step, into limits that constrain decisions.",
      "The first line owns the risk, the second sets the framework and challenges, the third gives independent assurance. A breach has four legitimate responses; quietly ignoring it is not one of them.",
      "An MGA bears no insurance risk, but it has its own risks: capacity, earnings, operations, conduct and liquidity. It needs an appetite for each."
    ],
    aims: [
      "Distinguish risk capacity, appetite and tolerance.",
      "Follow an appetite statement down to the limits in a binder.",
      "Say who acts when a limit is breached, and what the legitimate responses are.",
      "Set out the MGA’s own risks and an appetite for each."
    ],
    init: { mr: 0 },
    steps: [
      use("appetite", "Capacity, appetite and tolerance"),
      use("appetite", "What an appetite statement contains"),
      use("appetite", "The risks an insurer bears"),
      use("appetite", "From statement to limit"),
      use("appetite", "Three lines of defence"),
      use("appetite", "Appetite and strategy"),
      use("appetite", "When appetite is breached"),
      { h: "The MGA’s own appetite", say: "The appetite statements above belong to your carriers. The MGA bears no insurance risk, but it has risks of its own, and its board should set an appetite for each, in the same way. Pick a risk to see how it hits the MGA, and an example of an appetite measure for it.",
        ctl: [{ k: "mr", label: "Risk", opts: MRISK.map((r) => r[0]) }],
        scene: (v) => { const r = MRISK[v.mr]; return `<div class="k-card"><p class="eyebrow">${esc(r[0])} risk</p><dl class="k-moves"><div><dt>How it hits the MGA</dt><dd>${fmt(r[1])}</dd></div><div><dt>An appetite measure, for example</dt><dd>${fmt(r[2])}</dd></div></dl></div>`; },
        ask: { q: "Why should an MGA, which bears no insurance risk, still set an appetite for the loss ratio?", opts: [
          ["It should not: the loss ratio is the carriers’ concern", "The carriers bear the claims, but the MGA bears the consequences."],
          "Its commission, its capacity and its reputation all depend on the carriers’ results",
          ["Because the FCA requires it", "The reason is commercial: the MGA’s income and capacity follow the loss ratio."]], a: 1,
          why: "Profit commission and sliding scales move with the loss ratio, and carriers renew capacity on results. An MGA that waits for its carriers to react to the loss ratio has already lost control of its own revenue." } }
    ],
    numbers: [
      ["Appetite measures", "A few numbers the board watches: the 1-in-200 loss against capital, scenario losses, concentration."],
      ["Limit utilisation", "Each limit’s usage against its amber and red triggers."],
      ["Breaches", "Counted, explained and closed: the number that tells a carrier whether your limits are real."],
      ["The MGA’s own measures", "Carrier concentration, the share of revenue from profit commission, cash headroom."]
    ],
    links: [
      ["GOV", "Owns the translation of appetite into limits, and the monitoring of breaches."],
      ["EM", "Measures the exposures that most appetite limits are set on."],
      ["CAP", "Each carrier’s appetite statement sets the outer bounds of your binder."],
      ["FP&A", "The plan must fit inside the carriers’ appetite and the MGA’s own before it is agreed."]
    ],
    qs: [
      { t: "gov", q: "Which carrier appetite limits apply to our binders, and where are they written down?", good: "A schedule by carrier and binder: lines, aggregates, scenarios, territories and excluded activities, linked to the clauses.", next: "When did each carrier last change its appetite, and how did we hear about it?" },
      { t: "gov", q: "What breaches of authority or limits did we have this year, and what happened next?", good: "A log with the cause, the date the carrier was told, the remedy, and whether it recurred.", next: "Which breaches did we find ourselves, and which did a carrier’s audit find?" },
      { t: "cap", q: "How does our book sit within your overall appetite?", good: "Our share of their main measures: scenario losses, capital and premium by class, and where we are close to a limit.", next: "What would make you cut our capacity, and what would make you increase it?" }
    ],
    flags: [
      "Appetite limits that exist in carrier documents but not in the MGA’s systems.",
      "Breaches found by carriers’ auditors rather than by the MGA.",
      "Limits raised after a breach without a recorded decision.",
      "No appetite statement for the MGA’s own risks."
    ],
    example: { when: "2020", title: "An appetite that ruled out whole activities",
      text: "In December 2020 Lloyd’s published its first environmental, social and governance report. Managing agents were asked to stop providing new insurance for thermal coal-fired power plants, thermal coal mines, oil sands and new Arctic energy exploration from 1 January 2022, and to phase out the renewal of existing cover by 1 January 2030. An appetite statement can exclude activities outright, not only cap amounts. For an MGA writing energy, a decision like this changes what its carriers can accept, whatever the price.",
      src: "Lloyd’s ESG report, December 2020" },
    checks: [chk("appetite", 1),
      K("Appetite cut", "A carrier tells you its board has cut its appetite for Gulf of Mexico windstorm by a quarter for next year. Your energy book is its largest exposure there.", "What do you expect, and what would you prepare?",
        "Expect a lower scenario limit for your book, and possibly a smaller share or higher costs passed on through commission.\n\nPrepare your book’s contribution to the carrier’s Gulf scenario, gross and net; the risks that drive it; the options to reduce it (smaller lines, higher deductibles, exclusions, more of the limit on another carrier); and the effect of each on premium, commission and the plan. Ask the carrier when the new limit applies, whether it covers renewals as well as new business, and when it will next be reviewed.",
        [["Cut in appetite", "−25%"]])],
    local: ["Our MGA’s own risk appetite statement, and who owns it.", "How changes in a carrier’s appetite reach our underwriters."],
    work: ["Map one carrier’s appetite statement to the limits in its binder with us.", "Count last year’s breaches, and who found each one."]
  });

  /* ---- 6.2 ---- */
  SL.chapter({
    id: "capital-need", part: "6", num: "6.2", teams: ["C&R", "CAP", "GOV"],
    title: "Capital: how much a carrier needs",
    blurb: "What capital is for, the regulatory, rating and economic views of how much is needed, capital at Lloyd’s and its chain of security, ratings, and stress tests.",
    lead: "Your capacity is a carrier’s capital, lent to your underwriting. This chapter shows how much capital a carrier needs and who decides it: the regulator, the rating agencies, the carrier’s own model and, at Lloyd’s, the Corporation.",
    gist: [
      "Premium pays for expected claims; capital absorbs the worse than expected. How much is needed depends on the confidence wanted, usually surviving a 1-in-200 year, and on how volatile the book is.",
      "Three views must all be met: the regulator’s (the SCR), the rating agency’s and the carrier’s own. The most demanding binds.",
      "At Lloyd’s each syndicate’s requirement is set over the life of its liabilities, plus a 35% uplift, and every policy is backed by a chain of security ending in the Central Fund.",
      "Ratings decide whether brokers can use a carrier at all. Stress tests and the ORSA show how capital would hold up in particular disasters."
    ],
    aims: [
      "Explain what capital is for, and what drives how much is needed.",
      "Distinguish the regulatory, rating and economic views of capital.",
      "Describe how capital works at Lloyd’s, including the chain of security.",
      "Explain why a carrier’s rating matters to an MGA."
    ],
    steps: [
      use("capital", "What capital is for"),
      use("statistics", "Dispersion"),
      use("capital", "Three measures of capital"),
      use("capital", "The supervisory ladder"),
      use("capital", "Standard formula or internal model"),
      use("capital", "Capital at Lloyd’s"),
      use("security", "Lloyd’s chain of security"),
      use("security", "Lloyd’s as a single undertaking"),
      use("security", "Rating agencies"),
      use("capital", "Stress testing and the ORSA")
    ],
    numbers: [
      ["Solvency ratio", "Capital held ÷ capital required (the SCR). Carriers aim to stay well above 100%."],
      ["SCR and, at Lloyd’s, the ECA", "The 1-in-200 requirement, and Lloyd’s 35% uplift on it."],
      ["Financial strength rating", "From A.M. Best, S&P or Fitch: the figure brokers check first."],
      ["Capital by class", "How much of the requirement each class drives. Your book’s volatility shows up here."]
    ],
    links: [
      ["C&R", "Builds the capital model and runs the stress tests."],
      ["CAP", "A carrier’s capital position decides how much capacity it can give you."],
      ["EM", "Catastrophe model results are among the largest inputs to the capital model."],
      ["GOV", "The ORSA and the board’s appetite rest on the capital numbers."]
    ],
    qs: [
      { t: "cap", q: "How strong is your capital position, and what would change your capacity for us?", good: "Their solvency ratio, rating and outlook, and the levels at which they would cut capacity.", next: "How much of your capital does our book use, and how has that changed?" },
      { t: "cr", q: "What does our book add to each carrier’s capital requirement?", good: "An estimate by carrier and class, with the main drivers: catastrophe, premium volatility and reserve risk.", next: "Which change to our book would reduce it most for the same premium?" },
      { t: "gov", q: "Which carrier is closest to a rating or capital level that would affect us?", good: "A watch list of ratings and outlooks, against the minimum ratings our brokers require.", next: "What is our plan if that carrier is downgraded mid-year?" }
    ],
    flags: [
      "A carrier on negative outlook, with no plan for a downgrade.",
      "Capital judged only for the regulated insurer, not the group around it.",
      "Brokers’ minimum rating requirements unknown to the MGA.",
      "A stress test that nobody outside the actuarial team has read."
    ],
    example: { when: "2008", title: "Capital in the wrong place",
      text: "In September 2008 AIG, one of the world’s largest insurers, needed an $85bn loan from the US Federal Reserve to survive. Its insurance companies were regulated and solvent. The losses came from AIG Financial Products, a unit that had sold credit protection on mortgage-related securities and had to post collateral as their value fell and AIG’s ratings were cut. Capital and liquidity have to be judged across the whole group, and a downgrade can itself trigger the cash calls that make things worse.",
      src: "US Federal Reserve, September 2008; Financial Crisis Inquiry Commission, 2011" },
    checks: [chk("security", 0), chk("security", 1)],
    local: ["Each carrier’s rating, outlook and solvency ratio, and where we keep them.", "Which brokers require which minimum ratings."],
    work: ["Ask one carrier how much capital our book uses.", "Read the summary of a carrier’s latest public solvency report (its SFCR) for our main class."]
  });

  /* ---- 6.3: capital use and return ---- */
  const CARR = [["Company market", 0.45], ["Syndicate A", 0.8], ["Syndicate B", 0.6], ["Consortium", 0.55]];
  const MARGIN = 8;
  const marg = (lr) => 100 - lr - 25 - 5 + 3;
  SL.chapter({
    id: "capital-return", part: "6", num: "6.3", teams: ["C&R", "CAP", "FP&A"],
    title: "Return on capital and the cost of your book",
    blurb: "Diversification, allocating capital to classes, the cost of capital, leverage, and why the same book is worth more to some carriers than to others.",
    lead: "A carrier gives you capacity because it expects a return on the capital behind it. This chapter shows how that return is measured, why classes and carriers differ so much in the capital they need, and what that means for your terms.",
    gist: [
      "Classes need less capital together than apart, because their worst years rarely coincide. That diversification belongs to the portfolio, so allocating it to classes is a choice of method.",
      "Return on capital = profit ÷ capital. The same combined ratio can be excellent in a class that needs little capital and poor in one that needs a lot.",
      "The same book can use different amounts of capital at different carriers, depending on what else each one writes. So it is worth more to some than to others.",
      "Leverage magnifies returns in both directions. A carrier earning below its hurdle on your book will push for better terms or leave."
    ],
    aims: [
      "Explain diversification and how capital is allocated to classes.",
      "Work out a return on capital from the loss ratio, expenses and capital.",
      "Explain why the same book uses different capital at different carriers.",
      "Say which levers improve a carrier’s return on your book."
    ],
    init: { bs: 0, lr3: 60 },
    steps: [
      use("capital", "Diversification"),
      use("capital", "Allocating capital to classes"),
      use("capital", "The cost of capital"),
      use("capital", "Leverage"),
      { h: "How much capital your book uses at each carrier", say: "Your energy book earns an expected margin of **8%** of premium for every carrier on the panel. On its own, it would need capital of about 0.65 times its premium. But no carrier holds it on its own: each adds it to everything else it writes. A carrier with little else in the Gulf of Mexico gains diversification; one that already has a lot there needs more capital, not less.\n\nSwitch between the two ways of measuring.",
        ctl: [{ k: "bs", label: "Capital measured", opts: ["Book on its own", "Inside each carrier"] }],
        scene: (v) => bars(CARR.map(([n, c]) => { const cap = v.bs ? c : 0.65, r = MARGIN / cap; return { label: n, right: `${num(cap, 2)} × premium: ${pct(r, 1)}`, segs: [[r, r >= 12 ? "c1" : "bad"]] }; }), { max: 20, marks: [[12, "Hurdle 12%"]], legend: [["c1", "Return on capital"], ["bad", "Below the hurdle"]] }),
        live: (v) => (v.bs ? "Same book, same margin, four different returns. Syndicate A already has large Gulf exposure, so your book adds to its concentration and earns it only 10%." : "Measured on its own, the book earns 12.3% for everyone: just above a 12% hurdle."),
        ask: { q: "Which carrier is likely to push hardest for better terms on your energy book?", opts: [
          ["The company market", "It earns almost 18% on the same book: your book diversifies what it already writes."],
          "Syndicate A",
          ["None: the loss ratio is the same for all of them", "The loss ratio is the same, but the capital each needs to hold against it is not."]], a: 1,
          why: "Your book adds to risks Syndicate A already has, so it needs more capital there: a 10% return against a 12% hurdle. The company market earns about 18% on the same business. A book is worth different amounts to different carriers, which is why terms differ across a panel, and why it helps to know where yours fits best." } },
      { h: "One return formula", say: "Every carrier’s view of your book comes down to one formula:\n\n**Return on capital = margin ÷ capital**, where the margin is 100% less the loss ratio, your commission (25%) and the carrier’s own costs (5%), plus investment income (3%), all as a share of premium.\n\nThink of capital as the deposit on a rented-out flat: the same rent is a better return on a smaller deposit. Syndicate A must hold 0.8 of premium as capital for your book. Change the loss ratio.",
        ctl: [{ k: "lr3", label: "Loss ratio", min: 50, max: 75, step: 1, fmt: (x) => pct(x) }],
        scene: (v) => { const m = marg(v.lr3), r = m / 0.8;
          return wfall([{ label: "Premium", v: 100, total: true }, { label: "Claims", v: -v.lr3 }, { label: "Your commission", v: -25 }, { label: "Carrier’s costs", v: -5 }, { label: "Investment income", v: 3 }, { label: "Margin", total: true }], { fmt: (x) => `£${num(x, 0)}` }) +
            stats([["Margin on £100 of premium", `£${num(m, 0)}`, m < 0 ? "bad" : ""], ["Capital held", "£80"], ["Return on capital", pct(r, 1), r >= 12 ? "good" : "bad"]]); },
        live: (v) => `£${num(marg(v.lr3), 0)} of margin on £80 of capital is a return of **${pct(marg(v.lr3) / 0.8, 1)}**.`,
        goal: { say: "Find the highest loss ratio at which Syndicate A still earns its 12% hurdle.", test: (v) => marg(v.lr3) / 0.8 >= 12 && marg(v.lr3 + 1) / 0.8 < 12,
          done: "63%. At that loss ratio the margin is £10 on £80 of capital: 12.5%. One more point of loss ratio and Syndicate A falls short. The same three levers improve any carrier’s return: a lower loss ratio (price and selection), lower costs (including commission), or less capital (less catastrophe concentration)." } }
    ],
    numbers: [
      ["Return on capital", "Margin ÷ capital: the measure each carrier judges your book by."],
      ["Capital per £ of premium", "Differs by class and by carrier. Catastrophe and long-tail classes use the most."],
      ["Hurdle rate", "The return a carrier must earn to keep its capital in your book rather than elsewhere."],
      ["Diversification benefit", "The capital saved because classes do not all lose in the same year."]
    ],
    links: [
      ["C&R", "Allocates capital to classes, and so to your book."],
      ["CAP", "Each carrier sets its own hurdle and judges your book against it."],
      ["FP&A", "Commission, loss ratio and growth plans all feed the carriers’ return."],
      ["EM", "Catastrophe exposure is usually the largest driver of the capital your book uses."]
    ],
    qs: [
      { t: "cap", q: "What return on capital do you need from our book, and how do you measure the capital?", good: "A hurdle rate, and how capital is allocated to our classes: on their own, or after diversification with the rest of the carrier’s book.", next: "Which change in our book would most improve your return?" },
      { t: "cr", q: "Which of our classes uses the most capital for each pound of profit?", good: "A ranking of classes by capital use and expected profit, carrier by carrier where possible.", next: "Is that class priced to earn its capital, or carried by the others?" },
      { t: "fpa", q: "How would two points of commission change each carrier’s return on our book?", good: "A sensitivity by carrier, using their capital ratios and our plan loss ratios.", next: "Which carrier is closest to its hurdle, and so most likely to renegotiate?" }
    ],
    flags: [
      "A carrier earning below its hurdle on your book for several years.",
      "Growth concentrated in the classes that use the most capital.",
      "Diversification assumed between classes that one event could hit together.",
      "Commission negotiated without knowing the carrier’s return on your book."
    ],
    example: { when: "2020", title: "When unrelated classes lost together",
      text: "In 2020 the Covid-19 pandemic produced claims in classes thought to have little in common: event cancellation, business interruption, trade credit, travel and more. Lloyd’s estimated its gross Covid claims at £6.2bn, £3.4bn after reinsurance. They added about 13 points to a combined ratio of 110%, turning an underlying profit into a £887m loss. Diversification assumes classes do not suffer together. A pandemic showed when they can.",
      src: "Lloyd’s 2020 annual results" },
    checks: [chk("capital", 0),
      K("Capacity terms", "Syndicate A will renew your energy binder only if commission falls from 25% to 22.5%. The company market is happy at 25% for the same book.", "Why might the two differ, and what would you do?",
        "The same book can be worth more to one carrier than another. Syndicate A already has large Gulf of Mexico exposure, so your energy book adds to its catastrophe concentration and uses more of its capital; at 25% commission it may fall short of its hurdle. The company market, with less in the Gulf, earns more on the same capital.\n\nThe options: accept lower commission on Syndicate A’s share only, if the agreements allow different terms by carrier; move share towards the company market at renewal, within its limits; or reduce the book’s Gulf exposure, which lowers Syndicate A’s capital charge. Ask Syndicate A what return it is seeking and how it measures your book’s capital.",
        [["Syndicate A wants", "22.5%"], ["Company market", "25%"]])],
    local: ["Which carriers have told us their hurdle rates.", "How our classes rank on capital use."],
    work: ["Work out one carrier’s return on our largest class with the formula.", "Ask each carrier which of our classes uses the most of its capital."]
  });

  /* ---- 6.4: providers ---- */
  const roc4 = (c) => (100 - 60 - c - 5 + 3) / 0.6;
  const LEAVE = [
    ["Poor results", "The loss ratio on your book runs above plan for two or three years.", "More questions at quarterly reviews; requests for remediation plans; a smaller line offered.", "Act first: show the remediation and its effect before the carrier asks."],
    ["New strategy", "A new chief executive, a merger or a decision to leave the class, nothing to do with your results.", "A strategic review announced; senior people leaving.", "Keep another carrier ready to take a bigger share."],
    ["Capital needed elsewhere", "Losses in other parts of the carrier’s business, or better returns elsewhere.", "A profit warning or downgrade; growth in other classes.", "Know your book’s return to the carrier compared with its other uses of capital."],
    ["The market turns", "In a soft market capital floods in; in a hard one, carriers ration capacity to their best partners.", "Rate changes; reinsurance costs at the 1 January renewals.", "Secure multi-year agreements while capacity is plentiful."],
    ["Control failures", "Audit findings, breaches of authority, late or poor data.", "Graded audit findings, and the same issues recurring.", "Fix findings quickly and visibly. Data quality is cheap to improve and much noticed."]
  ];
  SL.chapter({
    id: "providers", part: "6", num: "6.4", teams: ["CAP", "FP&A", "ALL"],
    title: "Capacity providers and what they want",
    blurb: "Where capacity comes from, how carriers choose an MGA, how capacity is priced, multi-year agreements, and why capacity leaves.",
    lead: "Capacity is the MGA’s licence to trade, and it is capital looking for a return. This chapter shows where that capital comes from, how providers choose and price an MGA, and the reasons capacity leaves.",
    gist: [
      "Capacity comes from insurance companies, Lloyd’s syndicates and consortia, reinsurers behind fronting carriers, and investors. Each has its own cost of capital and staying power.",
      "A carrier treats capacity as an investment. Its due diligence covers the team, the plan, the data, the controls and how the MGA is paid.",
      "Commission is the price of capacity. The most a carrier will pay is the commission that still leaves it its hurdle return.",
      "Capacity leaves for poor results, but also for reasons unrelated to the MGA. Multi-year agreements and a spread of providers buy resilience."
    ],
    aims: [
      "Name the main sources of capacity and what each wants.",
      "Explain what a carrier’s due diligence looks for.",
      "Work out the highest commission a carrier can pay and still meet its hurdle.",
      "List the reasons capacity leaves, and what the MGA can do about each."
    ],
    init: { com: 25, lv: 0 },
    steps: [
      use("mga", "Sources of capacity"),
      use("framework", "The sources of capital"),
      use("mga", "The carrier’s due diligence"),
      { h: "How capacity is priced", say: "Commission is the price at which a carrier buys your underwriting. Like a franchise, the carrier supplies the balance sheet and the MGA runs the shop; the commission decides who keeps what from the same sales.\n\nFor this carrier the expected loss ratio is **60%**, its own costs are 5% of premium, investment income adds 3%, and it holds capital of 0.6 times premium. Its hurdle is **12%**. Set the commission.",
        ctl: [{ k: "com", label: "Commission", min: 15, max: 40, step: 1, fmt: (x) => pct(x) }],
        scene: (v) => plot({ title: "The carrier’s return by commission", h: 200, x: { min: 15, max: 40, ticks: [15, 20, 25, 30, 35, 40], fmt: (x) => x + "%", title: "Commission paid to the MGA" }, y: { min: -10, max: 40, ticks: [-10, 0, 10, 20, 30, 40], fmt: (x) => x + "%" },
          refs: [{ y: 12, label: "Hurdle 12%", left: true }],
          series: [{ pts: [[15, roc4(15)], [40, roc4(40)]], tone: "c1" }],
          dots: [{ x: v.com, y: roc4(v.com), tone: roc4(v.com) >= 12 ? "c1" : "bad", label: pct(roc4(v.com), 1), left: v.com > 30 }] }),
        live: (v) => `At ${pct(v.com)} commission the carrier keeps a margin of **${pct(100 - 60 - v.com - 5 + 3)}** of premium: **${pct(roc4(v.com), 1)}** on its capital${roc4(v.com) >= 12 ? ", above its hurdle." : ", below its hurdle."}`,
        goal: { say: "Find the highest commission at which the carrier still earns its 12% hurdle.", test: (v) => roc4(v.com) >= 12 && roc4(v.com + 1) < 12,
          done: "30%. Each point of commission costs the carrier 1.7 points of return here, because its capital is only 0.6 times premium. Above 30% it earns less from your book than from its other uses of capital, and will ask for a lower commission, a better loss ratio or a smaller share." } },
      { h: "Multi-year capacity and why capacity leaves", say: "Most binders run for one year. A **multi-year** agreement, usually two or three years with break clauses, gives the MGA certainty to hire and invest, and the carrier a committed partner. The price is usually lower commission or tighter break clauses.\n\nCapacity is withdrawn for many reasons, several of them nothing to do with the MGA. Pick one.",
        ctl: [{ k: "lv", label: "Why capacity leaves", opts: LEAVE.map((x) => x[0]) }],
        scene: (v) => { const x = LEAVE[v.lv]; return `<div class="k-card"><p class="eyebrow">${esc(x[0])}</p><dl class="k-moves"><div><dt>What happens</dt><dd>${fmt(x[1])}</dd></div><div><dt>The early signs</dt><dd>${fmt(x[2])}</dd></div><div><dt>What the MGA can do</dt><dd>${fmt(x[3])}</dd></div></dl></div>`; },
        ask: { q: "A carrier offers a three-year binder at two points less commission than a one-year deal. When is it worth taking?", opts: [
          ["Always: certainty is worth any price", "Two points on a £50m book is £1m a year. Certainty has a price, and it can be too high."],
          "When the MGA needs certainty to invest, and the carrier can break only for clearly defined reasons",
          ["Never: a one-year deal can always be renewed", "Renewal is never guaranteed. Carriers leave for reasons that have nothing to do with you."]], a: 1,
          why: "A multi-year agreement is only as long as its break clauses allow. If the carrier can leave for any reason, it is a one-year deal at a lower price. It is worth paying for when the MGA must commit to people, systems or new classes, and the breaks are limited to poor results, a change of control or regulatory reasons." } }
    ],
    numbers: [
      ["Commission and profit commission", "The price of capacity: what the carrier pays the MGA to produce and manage the book."],
      ["Carrier’s return on capital", "Whether that price works for the carrier. Below its hurdle, it will reprice or leave."],
      ["Capacity concentration", "Each provider’s share of capacity, and where each one’s own capital comes from."],
      ["Term and break clauses", "How long capacity is committed for, and what lets a provider leave early."]
    ],
    links: [
      ["CAP", "Each provider’s source of capital, hurdle and appetite set what it will offer."],
      ["FP&A", "Models the carriers’ returns, and the MGA’s income, under each set of terms."],
      ["GOV", "Due diligence works both ways: the MGA should check its carriers too."],
      ["ALL", "Capacity is the licence to trade: every team’s work feeds the renewal."]
    ],
    qs: [
      { t: "cap", q: "What would make you increase our capacity next year?", good: "Specific results, data, controls or classes they want to see, with numbers.", next: "And what would make you reduce it?" },
      { t: "cap", q: "Where does your capital come from, and how committed is it to this class?", good: "Their own balance sheet, a parent group, reinsurers or investors, and how long each is committed.", next: "What happened to your capacity in this class after the last bad year?" },
      { t: "inv", q: "What return are you seeking on the capital behind our capacity, and over what period?", good: "A target return and horizon, and how they measure it.", next: "How have our results compared with that target?" },
      { t: "fpa", q: "How do our commission terms compare with what each carrier needs to meet its hurdle?", good: "A model of each carrier’s return on our book under current and proposed terms.", next: "Which carrier has least room, and what would we offer it first?" }
    ],
    flags: [
      "One provider supplying most of the capacity, renewing on a single date.",
      "Capacity backed by investors who can withdraw their funding at short notice.",
      "Commission pushed up while the carrier’s return falls below its hurdle.",
      "No plan for replacing a provider at short notice."
    ],
    example: { when: "2024", title: "Capital looking for a return",
      text: "Alternative capital, mainly investors in catastrophe bonds and collateralised reinsurance, reached a record $115bn at the end of 2024, according to Aon. Much of it backs property catastrophe reinsurance and retrocession, classes your MGA writes. It moves with returns: it grew when large losses lifted prices, and it slowed after the 2017 hurricanes, when investors’ funds were locked up by claims for years. Capacity is capital looking for a return, and it goes where the return is best.",
      src: "Aon, reported by Artemis, 2025" },
    checks: [
      K("New capacity", "An investment fund offers your MGA a three-year quota share on the property treaty book, fronted by a rated insurer. The commission is two points better than your current terms.", "What would you check before accepting?",
        "Who stands behind the risk: the fronting insurer’s rating, and whether the fund’s promise to it is fully collateralised, in what assets, and checked by whom.\n\nThe break clauses: can the fund leave after a bad year, or if its own investors withdraw? How quickly collateral is released to pay claims, and what happens to collateral trapped after a catastrophe. And fit: does the fund want this book, or a different mix? Two points of commission are worth little if the capacity disappears after the first large loss.",
        [["Term", "3 years"], ["Commission", "+2 points"]]),
      K("Hurdle", "The company market says your marine book earns it 10% on capital against a 12% hurdle. The loss ratio is 68%, your commission is 25%, its own costs are 5%, investment income adds 3%, and it holds capital of half the premium.", "Show the 10%, and what would get it to 12%.",
        "Margin = 100 − 68 − 25 − 5 + 3 = 5% of premium. On capital of 50% of premium, that is a 10% return. To earn 12%, the margin must be 6%: one point more.\n\nCommission of 24% would do it. So would a loss ratio of 67%, or holding less capital: about 0.42 times premium at the same margin, for example by cutting the catastrophe exposure that drives the capital charge. A lower loss ratio is worth more to the MGA than lower commission, because it also earns profit commission.",
        [["Loss ratio", "68%"], ["Commission", "25%"], ["Capital ÷ premium", "0.5"], ["Return on capital", "10%"]])
    ],
    local: ["Where each of our carriers’ capital comes from, and for how long it is committed.", "When each capacity agreement renews, and its break clauses."],
    work: ["Work out the commission at which our largest carrier just meets its hurdle.", "List the reasons each carrier could leave, and what we would see first."]
  });
})();
