/* Part 4. Reinsurance and the portfolio: how carriers protect themselves, and how the book is steered. */
(() => {
  const SL = window.SLIP;
  const { use, chk, K } = SL;
  const { esc, fmt, plot, bars, stats, money, num, pct, signed, table } = SL.kit;

  SL.part({ id: "4", label: "Part 4", title: "Reinsurance and the portfolio", sub: "How your carriers protect themselves, and how the whole book is read and steered segment by segment." });

  /* ---- 4.1: reinstatements ---- */
  const rein = (v) => {
    const r1 = Math.min(Math.max(v.e1 - 10, 0), 20), r2 = Math.min(Math.max(v.e2 - 10, 0), 20, 40 - r1);
    return { r1, r2, rp: (2 * Math.min(r1 + r2, 20)) / 20, left: 40 - r1 - r2 };
  };
  const storm = (e, r) => [[Math.min(e, 10), "c1"], [r, "c2"], [Math.max(0, e - Math.min(e, 10) - r), "bad"]];
  /* ceding commission: £100m of premium, the carrier’s costs 30% (your 25% plus its own 5%), a 35% ceding commission */
  const netRes = (q, L) => (1 - q) * (70 - L) + q * 5;
  const beL = (q) => 70 + (5 * q) / (1 - q);
  const sgn = (y) => (y < 0 ? "−" : "") + "£" + Math.abs(y) + "m";
  const FRONT = [
    ["Reinsurer leaves", "The carrier must replace most of the risk before it can renew your capacity, usually on worse terms. Capacity may be cut, priced up or ended.", "More questions and data requests near renewal; decisions left late.", "When does the reinsurance behind our capacity renew, and how many reinsurers share it?"],
    ["Reinsurer fails", "The carrier still owes the policyholders in full. It draws on any collateral, bears the rest itself, and is likely to cut the business that exposed it.", "A downgrade or collateral problem at the reinsurer; the carrier asking how much of our book it covers.", "Is the reinsurance collateralised, and who checks that the collateral is really there?"],
    ["Losses rise", "A sliding-scale ceding commission falls as the loss ratio rises, so the carrier’s margin shrinks. The reinsurer may ask for higher rates or less growth.", "A lower provisional commission; questions about individual large losses.", "What loss ratio does the reinsurer price on, and where does our book sit against it?"],
    ["Carrier downgraded", "Many brokers and clients require a minimum financial strength rating. Below it they cannot place business with the carrier at all, whatever reinsurance stands behind it.", "Brokers asking for different security; renewals lost on security grounds.", "What minimum rating do our brokers’ clients require, and how close is each carrier to it?"]
  ];

  SL.chapter({
    id: "protect", part: "4", num: "4.1", teams: ["CAP", "C&R", "EM", "FP&A"],
    title: "Reinsurance: how carriers protect themselves",
    blurb: "Proportional and excess of loss cover, reinstatements, ceding commission, and why the reinsurers behind your carriers shape your capacity.",
    lead: "Your carriers rarely keep all of the risk you bind for them. They reinsure it, and the reinsurers’ terms decide how much of your book each carrier wants, and at what price. This chapter shows how the main types of reinsurance work and what they mean for an MGA.",
    gist: [
      "Reinsurance protects a carrier’s capital and its result: it adds capacity and smooths the bad years. The carrier still owes its policyholders in full if a reinsurer fails.",
      "**Proportional** cover (quota share, surplus) shares premium and claims in a set proportion. **Excess of loss** pays the part of a loss above a retention, up to a limit.",
      "An excess of loss limit is used up by losses and restored by **reinstatements**, for extra premium. A heavy season can exhaust it.",
      "Under a quota share the reinsurer pays the carrier a **ceding commission**. When most of the risk is ceded, the carrier earns mainly from that commission, and the reinsurers behind it decide whether your capacity continues."
    ],
    aims: [
      "Tell proportional from excess of loss reinsurance, and work out a recovery under each.",
      "Apply several reinsurances to one loss in the right order.",
      "Work out a reinstatement premium and the cover left after a loss.",
      "Explain how a ceding commission shapes a carrier’s result, and what fronted capacity depends on."
    ],
    init: { e1: 25, e2: 0, q: 50, fr: 0 },
    steps: [
      use("reinsurance", "The purpose of reinsurance"),
      use("classes", "The purposes of reinsurance", { h: "Capacity, stability and expertise" }),
      use("reinsurance", "Facultative and treaty"),
      use("reinsurance", "Quota share"),
      use("reinsurance", "Surplus"),
      use("reinsurance", "Excess of loss"),
      use("reinsurance", "An excess of loss calculation"),
      use("reinsurance", "The effect of excess of loss"),
      use("reinsurance", "The order of recovery"),
      { h: "Reinstatements", say: "A catastrophe layer of **£20m xs £10m** costs the carrier £2m a year, with **one reinstatement at 100%**. After a loss the limit is restored once, for an extra premium in proportion to the amount used. So the layer can pay at most £40m in the year.\n\nSet the losses from two storms in the same year.",
        ctl: [{ k: "e1", label: "First storm: the carrier’s loss", min: 0, max: 40, step: 1, fmt: money }, { k: "e2", label: "Second storm", min: 0, max: 40, step: 1, fmt: money }],
        scene: (v) => { const r = rein(v);
          return bars([{ label: "First storm", right: money(v.e1), segs: storm(v.e1, r.r1) }, { label: "Second storm", right: money(v.e2), segs: storm(v.e2, r.r2) }], { max: 40, legend: [["c1", "Carrier keeps"], ["c2", "Layer pays"], ["bad", "Beyond the cover"]] }) +
            stats([["Layer pays", money(r.r1 + r.r2)], ["Reinstatement premium", money(r.rp)], ["Cover left this year", money(r.left), r.left <= 0 ? "bad" : ""]]); },
        live: (v) => { const r = rein(v); return r.left <= 0 ? "The layer and its one reinstatement are used up. Any further storm this year falls entirely on the carrier." : `The layer has paid **${money(r.r1 + r.r2)}**. The carrier has paid **${money(r.rp)}** of reinstatement premium to restore it, and **${money(r.left)}** of cover is left for the rest of the year.`; },
        goal: { say: "Set two storms that use up all of the cover for the year.", test: (v) => rein(v).left <= 0,
          done: "Two losses of £30m or more exhaust the layer: £40m recovered, for £2m of premium and £2m of reinstatement premium. A third storm would be the carrier’s alone, which is one reason a carrier may slow your catastrophe-exposed writing after an active first half of the season." } },
      { h: "Ceding commission and the net result", say: "Your carrier pays you **25%** commission and has **5%** of costs of its own. It cedes a share of your book under a quota share, and the reinsurer pays it a **ceding commission of 35%** on the premium ceded: enough to cover the carrier’s costs on that share, plus a margin.\n\nThe chart shows the carrier’s result on £100m of your premium at every loss ratio, before the quota share (grey) and after it (blue). Set the share ceded.",
        ctl: [{ k: "q", label: "Share ceded to the reinsurer", min: 0, max: 95, step: 5, fmt: (x) => pct(x) }],
        scene: (v) => { const q = v.q / 100, b = beL(q);
          return plot({ title: "The carrier’s result by loss ratio", h: 210, x: { min: 40, max: 100, ticks: [40, 55, 70, 85, 100], fmt: (x) => x + "%", title: "Loss ratio on your book" }, y: { min: -30, max: 30, ticks: [-30, -15, 0, 15, 30], fmt: sgn },
            refs: [{ y: 0, label: "Break-even", left: true }],
            series: [{ pts: [[40, 30], [100, -30]], tone: "ink", dash: true }, { pts: [[40, netRes(q, 40)], [100, netRes(q, 100)]], tone: "c1" }],
            dots: b <= 100 ? [{ x: b, y: 0, label: `Breaks even at ${num(b, 0)}%`, left: b > 80 }] : [] }) +
            stats([["Kept by the carrier", pct(100 - v.q)], ["Net break-even", b > 100 ? "over 100%" : pct(b), b > 100 ? "good" : ""], ["Net result at 100%", money(netRes(q, 100)), netRes(q, 100) < 0 ? "bad" : "good"]]); },
        live: (v) => `The carrier keeps **${pct(100 - v.q)}** of the underwriting result, and earns **${money(v.q * 0.05)}** whatever the losses: the 5% margin on the premium it cedes.`,
        goal: { say: "Find the smallest share ceded at which the carrier still breaks even if the loss ratio reaches 100%.", test: (v) => beL(v.q / 100) >= 100 && beL((v.q - 5) / 100) < 100,
          done: "90%. Ceding nine-tenths at a commission five points above its costs, the carrier earns £4.5m whatever happens and keeps a tenth of the underwriting result. It has become a fronting carrier: its profit comes from the commission, while the reinsurer carries the risk. Behind much MGA capacity, the reinsurers’ appetite is the one that really counts." } },
      { h: "What fronted capacity depends on", say: "When a carrier fronts for reinsurers, your capacity rests on more than the carrier. Pick what goes wrong to see what happens, what you would notice first, and what to ask.",
        ctl: [{ k: "fr", label: "What goes wrong", opts: FRONT.map((f) => f[0]) }],
        scene: (v) => { const f = FRONT[v.fr]; return `<div class="k-card"><p class="eyebrow">${esc(f[0])}</p><dl class="k-moves"><div><dt>What happens</dt><dd>${fmt(f[1])}</dd></div><div><dt>What you would notice first</dt><dd>${fmt(f[2])}</dd></div><div><dt>What to ask</dt><dd>${fmt(f[3])}</dd></div></dl></div>`; },
        ask: { q: "Your fronting carrier keeps 10% of your book and cedes 90% to one reinsurer. The reinsurer decides not to renew. What happens to your capacity?", opts: [
          ["Nothing: the carrier still provides it", "The carrier wrote your book because the reinsurer took nine-tenths of it. It rarely wants ten times its share."],
          "It depends on whether the carrier can replace the reinsurance on similar terms",
          ["The binding authority becomes void", "The binder runs to its end. The question is whether it is renewed, and on what terms."]], a: 1,
          why: "The carrier’s appetite for your book was set by its reinsurance. Without a replacement on similar terms, it will cut the capacity or end it at renewal. Ask how many reinsurers stand behind each carrier, and when their cover renews compared with your binder." } }
    ],
    numbers: [
      ["Net premium and net loss ratio", "What a carrier keeps after its reinsurance. Carriers judge your book net as well as gross."],
      ["Ceding commission", "Paid by the reinsurer to the carrier. It funds your commission and the carrier’s costs, and often slides with the loss ratio."],
      ["Reinsurance recoveries", "Reduce a carrier’s large and catastrophe losses. Your large-loss record drives what that protection costs."],
      ["Reinstatement premiums", "An extra cost after a catastrophe, charged in the carrier’s result for the year."]
    ],
    links: [
      ["CAP", "Each carrier’s reinsurance sets how much of your book it wants to keep, and on what terms."],
      ["EM", "Your exposure data and modelled losses go to the carriers’ reinsurers when they price their cover."],
      ["C&R", "Reserves and capital are held net of reinsurance, so the reinsurers’ ability to pay matters."],
      ["FP&A", "Ceding commissions and fronting fees set the carrier’s margin on your book, and so its appetite."]
    ],
    qs: [
      { t: "cap", q: "How much of our book do you keep net, and what reinsurance sits behind it?", good: "The share kept, the main treaties by type, and when each renews compared with our binder.", next: "Which of those treaties would be at risk if our loss ratio rose by five points?" },
      { t: "cap", q: "Do your reinsurers look at our book on its own, or as part of a wider treaty?", good: "A clear answer, with how our losses affected the price at the last renewal.", next: "What could we change to make our book cheaper for you to reinsure?" },
      { t: "em", q: "What data do the carriers’ reinsurers ask for about our book?", good: "Exposure data, modelled losses and large-loss lists, supplied to a set timetable.", next: "Has a reinsurer ever priced up, or declined, because of the quality of our data?" },
      { t: "cr", q: "How are reinsurance recoveries allowed for in the reserves for our book?", good: "Gross and net reserves, with recoveries worked out layer by layer and an allowance for any doubtful reinsurer.", next: "Which recoveries are disputed or slow, and how much is held against them?" }
    ],
    flags: [
      "Capacity resting on one reinsurer whose cover renews on a different date from the binder.",
      "Large losses reported late, so the carrier’s recoveries are late too.",
      "A sliding-scale ceding commission already at its minimum.",
      "A fronting carrier relying on reinsurers with weakening ratings or uncollateralised promises."
    ],
    example: { when: "1988", title: "One loss, paid many times over",
      text: "On 6 July 1988 the Piper Alpha platform in the North Sea exploded and burned, and 167 people died. The insured loss was about $1.4bn, more than half of it at Lloyd’s. But excess of loss reinsurers in London had been reinsuring one another in a loop, the LMX spiral, so the same loss passed round the market again and again. Claims processed through the spiral were later put at $15bn or more, concentrated on a few syndicates that had, in effect, insured the platform many times over.",
      src: "Lloyd’s, Piper Alpha history; Gard, 2018" },
    checks: [chk("reinsurance", 0), chk("reinsurance", 1)],
    local: ["Which of our carriers front for reinsurers, and what share each keeps.", "When the reinsurance behind each carrier renews."],
    work: ["Ask one carrier what its reinsurers said about our book at their last renewal.", "Work out the net loss ratio of our largest class after its carrier’s quota share."]
  });

  /* ---- 4.2: the portfolio dashboard ---- */
  const SEG = [
    ["Property treaty", 60, 5, 3, 104, 52],
    ["Retro", 25, 0, 2, 101, 45],
    ["D&F", 40, 12, -4, 96, 50],
    ["Energy", 35, 3, 1, 100, 61],
    ["Marine", 30, 2, 0, 98, 68],
    ["Aviation", 20, -5, 6, 103, 74],
    ["Political risk", 25, 4, 2, 102, 30],
    ["Cyber", 30, 25, -6, 88, 48]
  ];
  const LENS = [
    ["Growth without rate", (s) => s[2] - s[3] > 5, "Premium growing more than 5 points faster than rate: more risk, not a better price."],
    ["Below technical price", (s) => s[4] < 100, "Charging less than the technical price: the earliest sign of a future loss."],
    ["High loss ratio", (s) => s[5] > 65, "Loss ratio above 65%: the problem is already in the numbers, and may already be being fixed."]
  ];
  SL.chapter({
    id: "portfolio", part: "4", num: "4.2", teams: ["UW", "FP&A", "CAP", "EM"],
    title: "Reading and steering the portfolio",
    blurb: "Segments, mix and price adequacy: how the MGA reads its whole book, the leading indicators to watch, and the levers it can pull.",
    lead: "Only the MGA sees the whole book: every risk, every carrier’s share. This chapter shows how to read it by segment, which measures warn early and which only confirm, and the levers an MGA has to steer it.",
    gist: [
      "A sound book is more than sound risks: the mix of segments decides the result, and the mix can drift while every segment stays the same.",
      "Premium growth means nothing until it is split into rate, exposure and new business.",
      "The loss ratio is a lagging measure. Rate change and price against technical are leading ones: they show next year’s problem while this year’s numbers still look fine.",
      "An MGA steers with appetite, price, line size, referral rules and its choice of brokers. It cannot buy its carriers’ reinsurance or change their capital."
    ],
    aims: [
      "Analyse a book by segment, and explain how mix alone moves the loss ratio.",
      "Split premium growth into rate and exposure.",
      "Use price adequacy to spot a problem before the losses arrive.",
      "Read a portfolio dashboard and say which segment to raise first."
    ],
    init: { ln: 0 },
    steps: [
      use("mgabook", "The MGA’s view of the portfolio"),
      use("mgabook", "Analysis by segment"),
      use("planning", "Growth distinguished from rate"),
      use("mgabook", "Price adequacy by segment"),
      use("mgabook", "Steering the mix"),
      use("mgabook", "The MGA’s means of control"),
      { h: "The portfolio dashboard", say: "A quarterly dashboard puts the leading and lagging measures side by side, segment by segment. Read it through each lens in turn. A segment that shows up under more than one lens is the one to raise first.",
        ctl: [{ k: "ln", label: "Look for", opts: LENS.map((l) => l[0]) }],
        scene: (v) => { const L = LENS[v.ln];
          return `<p class="k-note">${fmt(L[2])}</p>` + table(["Segment", "GWP", "Growth", "Rate", "Price ÷ technical", "Loss ratio"],
            SEG.map((s) => { const hit = L[1](s); return { hot: hit, cells: [s[0], money(s[1]), [signed(s[2]) + "%", v.ln === 0 && hit ? "bad" : ""], [signed(s[3]) + "%", v.ln === 0 && hit ? "bad" : ""], [s[4] + "%", v.ln === 1 && hit ? "bad" : ""], [s[5] + "%", v.ln === 2 && hit ? "bad" : ""]] }; }), { cls: "dash compact" }); },
        ask: { q: "Which segment should finance raise first at the portfolio review?", opts: [
          ["Aviation: the highest loss ratio", "Aviation’s losses are already known, and rates are up 6%: the fix is under way."],
          "Cyber: fast growth, falling rate, below technical price",
          ["Marine: a high loss ratio and below technical price", "Worth a question, but it is not growing, and is only 2% below technical."],
          ["Retro: no growth at all", "Flat premium at adequate prices is not a problem in itself."]], a: 1,
          why: "Cyber’s 48% loss ratio looks good only because its claims have not yet arrived: a quarter of the book is new this year, at falling rates and 12% below technical price. The leading measures (growth, rate and price adequacy) show where next year’s problem is; the loss ratio shows where last year’s was." } }
    ],
    numbers: [
      ["Mix", "Each segment’s share of premium. A shift towards a weaker segment raises the loss ratio with no change in any segment."],
      ["Rate change and price against technical", "Leading measures: they move first, and they are the ones to report each quarter."],
      ["Loss ratio by segment", "The lagging measure: it confirms what the leading ones suggested, a year or more later."],
      ["Growth split", "Rate, exposure, retention and new business: the same premium total can mean very different things."]
    ],
    links: [
      ["UW", "Owns each segment’s rate change and technical price, and the decisions to grow or shrink."],
      ["FP&A", "Builds the dashboard and the plan, segment by segment."],
      ["CAP", "Carriers watch the same measures; they would rather hear about a weak segment from you first."],
      ["EM", "Growth in a segment also changes the accumulations it brings."]
    ],
    qs: [
      { t: "uw", q: "Where is premium growing faster than rate, and why?", good: "Growth split into rate, exposure and new business for each segment, with a reason for each.", next: "How is the new business priced against technical, compared with the renewals?" },
      { t: "uw", q: "Which segments are below technical price, and what is the plan for each?", good: "A list with the gap, the reason (a strategic account, a market price, a model under review) and a date to close it.", next: "Who agreed the exceptions, and how much premium do they cover?" },
      { t: "fpa", q: "How much did mix, rather than performance, move the loss ratio this year?", good: "A walk from last year’s loss ratio to this year’s, with mix and each segment’s own change shown separately.", next: "Is the shift in mix one we planned, or one that happened to us?" }
    ],
    flags: [
      "Premium growth reported without a split into rate and exposure.",
      "A segment below technical price for several quarters with no date to fix it.",
      "The fastest-growing segment is also the newest, with the least claims history.",
      "Loss ratios reported for the whole book only, never by segment."
    ],
    example: { when: "2018", title: "The worst tenth",
      text: "After two loss-making years, Lloyd’s told every syndicate in 2018 to find the worst-performing tenth of its business, the “decile 10”, and to fix it or leave it. Business without an acceptable plan faced run-off. Lloyd’s later said syndicates had remediated nearly £7bn of premium, about a fifth of the market. The market-wide loss ratio would never have shown where the problems were: the review worked class by class and segment by segment.",
      src: "Insurance Insider and trade press, 2018–2021" },
    checks: [chk("mgabook", 0),
      K("Portfolio review", "Your cyber premium grew 25% this year to £30m. Rates fell 6%, and the book is at 88% of technical price. Its loss ratio to date is 48%, the best of any class, and underwriting asks for a higher premium limit next year.", "What would you say at the review?",
        "The 48% is not yet evidence of profit. Cyber claims take time to be reported, and a quarter of the book is new business that has had little time to produce any.\n\nThe leading measures point the other way: rates are down 6%, and the book is 12% below technical price. Ask for the growth split into rate, exposure and new business; the gap to technical price by segment; and the loss ratio by underwriting year at the same age as last year’s. A sensible condition for more limit is that it is used only for business at or above technical price.",
        [["Growth", "+25%"], ["Rate change", "−6%"], ["Price ÷ technical", "88%"], ["Loss ratio to date", "48%"]])],
    local: ["The segments our dashboard uses, and who owns each.", "How technical price is set for each class, and how often it is reviewed."],
    work: ["Split last year’s premium growth into rate, exposure and new business for one class.", "Find the segment furthest below technical price, and ask why."]
  });
})();
