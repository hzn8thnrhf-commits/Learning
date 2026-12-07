/* Part 2. Underwriting: talking to underwriters. */
(() => {
  const SL = window.SLIP;
  const { use, chk } = SL;
  const { esc, fmt, plot, bars, stats, wfall, num, pct, signed } = SL.kit;
  const CLASSES = () => ((window.SLIP_REF || {}).classes || []);

  SL.part({ id: "2", label: "Part 2", title: "Underwriting", sub: "Talking to underwriters: the classes, how a risk is decided and priced, and the cycle that moves the price." });

  /* ---- 2.1: the seven families ---- */
  const FAM = [
    { n: "Property", f: "Property", drives: "Natural catastrophe, plus large fires and explosions.", control: "Catastrophe models by peril and zone; disaster scenarios.", tail: "Mostly short, but catastrophe claims creep for years.", watch: "Most of it renews on 1 January; treaty premium is a deposit adjusted later; retro can be hit by one event several times over." },
    { n: "Engineering and energy", f: "Engineering and energy", drives: "Large single losses; windstorm for offshore energy.", control: "Limits per risk; catastrophe models offshore.", tail: "Medium.", watch: "Construction policies run for the whole build, so premium is earned over years; a few losses decide the year." },
    { n: "Marine", f: "Marine", drives: "Accumulations in ports and warehouses, collisions, large single losses.", control: "Port and zone accumulations; scenarios.", tail: "Short for cargo, long for liability.", watch: "What sits in one port at one time is hard to see from bordereaux." },
    { n: "Aerospace", f: "Aerospace", drives: "Rare, very large losses; war; for space, launch and in-orbit failure.", control: "Limits per risk and per event; war aggregates.", tail: "Hull short; liability long.", watch: "Few risks and big lines: one loss can take a year’s premium." },
    { n: "Political, violence and credit", f: "Political, violence and credit", drives: "Wars, sanctions, government action, insolvencies, the credit cycle.", control: "Limits by country and by obligor, not catastrophe models.", tail: "Long, with waiting periods and recoveries after payment.", watch: "Losses cluster when the economy turns; reserves net of recoveries need challenge." },
    { n: "Specialty", f: "Specialty", drives: "Cancelled events, contamination, cyber attacks and outages.", control: "Event scenarios; aggregate limits; war and infrastructure exclusions.", tail: "Short to medium.", watch: "A pandemic or a cyber event can hit many insureds at once, breaking the usual assumption that risks are independent." },
    { n: "Alternative risk transfer", f: "Alternative risk transfer", drives: "A client’s own losses running above plan, old reserves deteriorating, or a measured trigger such as wind speed being reached.", control: "An aggregate limit and loss caps on each deal; collateral from counterparties; parametric triggers checked against the catastrophe book.", tail: "Depends on the structure: weeks for parametric, many years for covers on past years’ reserves.", watch: "Whether each deal transfers enough risk to count as insurance; premium handed back through experience accounts; results judged over the whole term." }
  ];
  const famClasses = (f) => CLASSES().filter((k) => k.family === f);
  /* share of the ultimate cost paid by the end of each year: illustrative shapes only */
  const TAIL = [[45, 80, 92, 97, 99, 100, 100, 100], [25, 55, 75, 88, 95, 98, 99, 100], [35, 65, 82, 91, 96, 98, 99, 100], [30, 55, 70, 80, 88, 93, 96, 98], [15, 45, 70, 85, 93, 97, 99, 100], [55, 85, 94, 98, 100, 100, 100, 100], [10, 35, 55, 70, 80, 88, 94, 97]];
  /* how each family’s loss ratio is typically made up: illustrative */
  const MIX = [[25, 15, 20], [15, 30, 10], [30, 20, 5], [10, 45, 0], [5, 35, 20], [20, 20, 15], [30, 15, 25]];

  SL.chapter({
    id: "class-families", part: "2", num: "2.1", teams: ["UW", "EM", "C&R"],
    title: "Classes of business",
    blurb: "Your fifteen classes in seven families: what drives their losses, how long claims take, and what premium is charged on.",
    lead: "Your MGA writes fifteen classes. They fall into seven families, and the family explains most of what a finance partner sees: how volatile the class is, how long its claims take and how its exposure is controlled.",
    gist: [
      "The market still speaks of marine, aviation and non-marine. Your fifteen classes are easier to understand in seven families: property, engineering and energy, marine, aerospace, political risk and credit, specialty, and alternative risk transfer.",
      "Families differ in what drives their losses: everyday claims, a few large losses, or one event hitting many risks at once.",
      "They differ in how long claims take. The longer the tail, the more of the result is still an estimate, and the more it can move.",
      "Each class charges premium on its own base: values, limits, turnover or contract price. Rate change is measured per unit of that base."
    ],
    aims: [
      "Place each of your classes in its family, and say what drives its losses.",
      "Explain why long-tail classes carry more uncertain reserves.",
      "Split a class’s loss ratio into everyday, large and catastrophe losses.",
      "Say what premium is charged on in each class, and why that matters for rate change."
    ],
    init: { fam: 0, tf: 4, mf: 3, pf: 0 },
    steps: [
      { h: "Three markets, seven families", $key: "class-families/three-markets-six-families", say: "London still divides its business into **marine**, **aviation** and **non-marine**, a split that reflects the market’s history more than how risks behave.\n\nFor a finance partner the seven families below are more useful: classes in the same family lose money in the same way, are controlled the same way, and take about as long to settle. Pick a family. The names link to each class card.",
        ctl: [{ k: "fam", label: "Family", opts: FAM.map((f) => f.n) }],
        scene: (v) => { const f = FAM[v.fam], cs = famClasses(f.f);
          return `<div class="k-card"><p class="eyebrow">${esc(f.n)}</p>${cs.length ? `<p class="k-links">${cs.map((k) => `<a href="#ref/class/${k.id}">${esc(k.name)}</a>`).join("")}</p>` : ""}<dl class="k-moves"><div><dt>Losses come from</dt><dd>${fmt(f.drives)}</dd></div><div><dt>Exposure is controlled by</dt><dd>${fmt(f.control)}</dd></div><div><dt>Claims take</dt><dd>${fmt(f.tail)}</dd></div><div><dt>Finance watch-point</dt><dd>${fmt(f.watch)}</dd></div></dl></div>`; },
        ask: { q: "In which family do losses cluster when the economy turns?", opts: ["Property", "Marine", "Political, violence and credit", "Specialty"], a: 2,
          why: "Insolvencies, defaults and government action rise together in a downturn, so credit, surety and political risk losses arrive together rather than independently." } },
      use("classes", "First party, third party"),
      { h: "How long claims take", say: "The chart shows how much of a year’s final claims cost has been **paid** by the end of each year after it was written. The shapes are illustrative, not market data.\n\nWhere claims are paid quickly, the result is known early. Where they take years, most of the reported loss ratio is an estimate, and so is any profit commission paid on it.",
        ctl: [{ k: "tf", label: "Family", opts: FAM.map((f) => f.n) }],
        scene: (v) => plot({ title: "Share of final cost paid, by year", h: 210, x: { min: 1, max: 8, ticks: [1, 2, 3, 4, 5, 6, 7, 8], title: "Years after the business was written" }, y: { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], fmt: (x) => x + "%" },
          series: TAIL.map((t, j) => ({ pts: t.map((y, i) => [i + 1, y]), tone: j === v.tf ? "c1" : "ink", dash: j !== v.tf })), refs: [{ y: 50, label: "Half paid", left: true }],
          dots: [{ x: 2, y: TAIL[v.tf][1], label: `${TAIL[v.tf][1]}% after two years` }] }),
        live: (v) => `**${FAM[v.tf].n}:** ${TAIL[v.tf][1]}% of the final cost is paid after two years; ${100 - TAIL[v.tf][1]}% is still reserve.`,
        goal: { say: "Find a family where less than half the final cost is paid after two years.", test: (v) => TAIL[v.tf][1] < 50, done: "Two families qualify. In political risk and credit, waiting periods delay payment and recoveries come back years later. In alternative risk transfer, aggregate retentions and covers on past years’ reserves pay late. In both, the early figures say little about the final result." } },
      { h: "What drives the losses", say: "A loss ratio is made of three kinds of loss, and plans and reserves treat each separately. **Attritional** losses are the steady flow of ordinary claims. **Large** losses are individual claims above a threshold. **Catastrophe** losses come from one event hitting many risks: a hurricane, or in political and specialty classes a war, a recession, a pandemic or a cyber outage.\n\nThe mix decides how predictable a class is. Attritional losses are stable; large and catastrophe losses are not. Figures are illustrative.",
        ctl: [{ k: "mf", label: "Family", opts: FAM.map((f) => f.n) }],
        scene: (v) => bars(FAM.map((f, j) => ({ label: f.n, right: `${MIX[j][0] + MIX[j][1] + MIX[j][2]}%`, segs: [[MIX[j][0], j === v.mf ? "c1" : "soft1"], [MIX[j][1], j === v.mf ? "c2" : "soft2"], [MIX[j][2], j === v.mf ? "bad" : "idle"]] })), { max: 74, legend: [["c1", "Attritional"], ["c2", "Large"], ["bad", "Catastrophe or systemic"]] }),
        live: (v) => { const m = MIX[v.mf], t = m[0] + m[1] + m[2]; return `**${FAM[v.mf].n}:** ${pct((m[1] + m[2]) / t * 100)} of the expected loss ratio comes from large and catastrophe losses, which do not arrive evenly.`; },
        ask: { q: "In which family will one year’s result depend most on a few large losses?", opts: ["Property", "Marine", "Aerospace", "Specialty"], a: 2,
          why: "Few risks and large lines: a single aircraft or satellite loss can take a year’s premium, so the attritional part tells you little." } },
      { h: "What premium is charged on", say: "Every class charges a **rate** on a **premium base**: insured values in property, the contract price in construction, the limit or turnover in credit, revenue in cyber. Pick a family to see each class’s basis.\n\nThe base matters to finance for two reasons. Rate change is measured per unit of it, so premium can rise with no rate rise at all. And if the base is wrong, so is the premium, and so is the exposure the models see.",
        ctl: [{ k: "pf", label: "Family", opts: FAM.map((f) => f.n) }],
        scene: (v) => `<dl class="k-moves">${famClasses(FAM[v.pf].f).map((k) => `<div><dt><a href="#ref/class/${k.id}">${esc(k.name)}</a></dt><dd>${fmt(k.priced)}</dd></div>`).join("")}</dl>`,
        ask: { q: "A D&F client’s insured values rise 10% at renewal, and its premium rises 10%. What was the rate change?", opts: ["+10%", "+5%", "Nil", "It cannot be known"], a: 2,
          why: "The premium per unit of value is unchanged: the whole increase is exposure. Reporting it as rate would overstate price improvement by ten points." } }
    ],
    numbers: [
      ["Loss ratio by class", "Swings most where a few large losses or one event decide the year: aerospace, energy, political risk."],
      ["Reserves (IBNR)", "Largest against premium in the long-tail families, where most of the final cost is still an estimate."],
      ["Catastrophe load", "Property and marine carry natural catastrophe; political, credit and specialty carry systemic events such as war, recession, pandemic or a cyber outage."],
      ["Premium timing", "Treaty premium is a deposit adjusted later; construction premium is earned over the build; structured deals may hand part of the premium back through an experience account."]
    ],
    links: [
      ["UW", "Each underwriter thinks in their class’s premium base and loss drivers."],
      ["EM", "The family decides whether a catastrophe model or a scenario controls the exposure."],
      ["C&R", "Tail length decides how much of each class’s result is still an estimate."]
    ],
    qs: [
      { t: "uw", q: "What would a bad year look like in your class, and how often do you expect one?", good: "A specific event or pattern, such as a hurricane, a large single loss or a recession, with a rough frequency and cost, tied to the plan’s allowance for large and catastrophe losses.", next: "How much of the plan loss ratio is set aside for that kind of year?" },
      { t: "cr", q: "Which classes carry the most uncertainty in their reserves, and why?", good: "The long-tail and few-risk classes, with the size of the uncertainty and what would move it.", next: "How has the ultimate for those classes moved over the last four quarters?" },
      { t: "em", q: "Which of our classes are not in a catastrophe model, and how are they controlled?", good: "Political risk, credit, contingency and parts of specialty, controlled by country, obligor or event limits and scenarios.", next: "Which of those limits is closest to full?" }
    ],
    flags: [
      "Classes reported together that behave differently, hiding a deteriorating one.",
      "A long-tail class judged on its paid or early reported loss ratio.",
      "Exposure counted in one class but not in another that shares the same event, such as cargo in warehouses.",
      "Growth in a class that nobody on the team can price or model."
    ],
    example: { when: "2022–2025", title: "One event, several families",
      text: "Russia’s invasion of Ukraine in February 2022 hit several families at once. Leasing companies lost hundreds of aircraft stranded in Russia; in June 2025 the English High Court held that their war risks insurers must pay, with AerCap entitled to about $1bn. Political risk and trade credit books faced confiscation and non-payment claims, and marine war insurers had ships trapped in Ukrainian ports.",
      src: "Russian Aircraft Lessor Policy Claims [2025] EWHC 1430 (Comm); market reports, 2022–2025" },
    checks: [chk("classes", 0), chk("classes", 1)],
    local: ["Which classes sit on which binders and carriers.", "How we report classes that overlap, such as cargo stored in warehouses."],
    work: ["Pick one class and find its three largest exposures. Are any counted in another class’s aggregates too?", "Read the class card for the class you support most, and check its market note against what your underwriters say."]
  });

  SL.chapter({
    id: "decide", part: "2", num: "2.2", teams: ["UW", "GOV"],
    title: "How an underwriter decides",
    blurb: "Line size and authority, rate and premium base, probable maximum loss, layers, and the wordings that decide what is paid.",
    lead: "Every risk your MGA binds is the result of a few decisions by an underwriter working within an authority. This chapter follows those decisions and the numbers behind them.",
    gist: [
      "For every risk an underwriter decides four things: whether to accept it, on what terms, at what price, and how big a share to take.",
      "The share, or line, is limited by capacity, appetite and the plan, and by the underwriter’s written authority. Bigger or unusual risks need peer review or referral.",
      "Premium is a rate applied to a premium base. The probable maximum loss, not the sum insured, usually decides how much of a risk the book can carry.",
      "Where a risk sits in a layered programme decides how often it is hit. The wording decides what is covered: a deleted exclusion can cost more than any rate cut."
    ],
    aims: [
      "List the four decisions an underwriter makes on every risk.",
      "Explain what limits a line: capacity, appetite, plan and authority.",
      "Use rate, premium base and probable maximum loss to size a risk.",
      "Say why layer position and wording change the expected loss."
    ],
    steps: [
      use("broking", "The underwriter’s four decisions"),
      use("underwriting", "The size of the line"),
      use("distribution", "Underwriting authority and peer review"),
      use("underwriting", "Rate and premium base"),
      use("underwriting", "Probable maximum loss"),
      use("distribution", "Position in a layered programme"),
      use("wording", "Wordings and their amendment"),
      use("conduct", "Coming on risk; contract certainty")
    ],
    numbers: [
      ["Premium", "Rate × premium base. A change in either moves premium; only a change in rate moves the margin."],
      ["Line size", "Bigger lines raise premium, and the chance that one loss decides the year."],
      ["Expected loss", "Higher in low layers and broad wordings; lower in high layers and tight ones."],
      ["Contract certainty", "Policies without a final wording at inception lead to disputes and unpredictable claims."]
    ],
    links: [
      ["GOV", "Authorities, referrals and peer review records show whether decisions stayed within limits."],
      ["EM", "Line sizes and probable maximum losses feed accumulations and scenario usage."],
      ["CAP", "Carriers set the line limits and wordings their capacity allows."]
    ],
    qs: [
      { t: "uw", q: "What line do you take on a typical risk, and what makes you go bigger or smaller?", good: "A usual line and a maximum, with the reasons: price, probable maximum loss, the leader, the layer and the room left in aggregates.", next: "How many risks this year needed referral, and what happened to them?" },
      { t: "uw", q: "Which wording changes have you agreed this year, and which widened the cover?", good: "A short list, each approved and recorded, with the reason and any extra premium.", next: "Has anyone checked those changes against the exclusions the carriers require?" },
      { t: "gov", q: "How do we know underwriters stayed within their authority?", good: "Authorities are written down, systems flag risks outside them, and referrals and peer reviews are logged and tested.", next: "What did the last test find, and are its actions closed?" }
    ],
    flags: [
      "Lines growing faster than premium, with no change in pricing.",
      "Peer review recorded after the risk was bound.",
      "Wordings changed risk by risk, with no record of who agreed.",
      "Policies bound with the wording still to be agreed."
    ],
    example: { when: "2020–2021", title: "The wording, not the price",
      text: "When Covid-19 closed businesses in 2020, thousands of small firms claimed under business interruption policies that mentioned disease or denial of access. The FCA brought a test case on 21 sample wordings from eight insurers. In January 2021 the Supreme Court found largely for the policyholders, in a case the FCA said could affect some 370,000 of them. What was paid turned on the words in the policies.",
      src: "FCA v Arch Insurance (UK) Ltd [2021] UKSC 1; FCA" },
    checks: [chk("risk", 1), chk("distribution", 0), chk("wording", 0), chk("conduct", 1)],
    local: ["Which classes use peer review, and at what thresholds.", "Who approves changes to model wordings, and how they are recorded."],
    work: ["Ask an underwriter how they decide which layer to write.", "Ask governance for contract certainty figures for the last six months."]
  });

  /* ---- 2.3: risk-adjusted rate change ---- */
  const rarc = (v) => { const te = v.ded ? 0.05 : 0; return 1.12 / ((1 + v.expo / 100) * (1 - te)) - 1; };
  SL.chapter({
    id: "price", part: "2", num: "2.3", teams: ["UW", "C&R", "CAP"],
    title: "Pricing and rate adequacy",
    blurb: "Technical price, actual against technical, risk-adjusted rate change, experience and exposure rating, and how rate compounds.",
    lead: "Price adequacy is the earliest warning a finance partner gets. Loss ratios take years to show; whether a risk was written above or below its technical price is known the day it is bound.",
    gist: [
      "A premium must pay for expected claims, expenses and a margin for the capital at risk. The **technical price** is what the pricing basis says the risk needs; the market decides what can be charged.",
      "Expected claims come from frequency and severity, from the risk’s own record (experience rating) or from similar risks (exposure rating). A short record without losses proves little.",
      "**Risk-adjusted rate change** strips out changes in exposure and in cover, so it measures the price of the same risk. Headline premium change does not.",
      "Rate changes and claims inflation both compound. A few small rate cuts against steady inflation can leave a book well below technical price."
    ],
    aims: [
      "Build a premium from expected claims, expenses and margin.",
      "Explain experience and exposure rating, and how much a claims record proves.",
      "Separate rate from exposure and changes in cover in a renewal.",
      "Compound rate change and claims inflation to judge price adequacy."
    ],
    init: { expo: 8, ded: 0 },
    steps: [
      use("pricing", "The components of a premium"),
      use("pricing", "Rate, exposure and rating factors"),
      use("statistics", "Frequency and severity"),
      use("pricing", "Experience and exposure rating"),
      use("pricing", "Burning cost"),
      use("statistics", "The evidential value of a claims record"),
      use("pricing", "Technical price"),
      { h: "Risk-adjusted rate change", say: "Premium at renewal changes for three reasons: the price of the same risk (**rate**), the amount of risk (**exposure**), and the **cover** itself: limits, deductibles, exclusions. **Risk-adjusted rate change** is the price change for an unchanged risk and unchanged cover. Carriers and Lloyd’s ask for it; the headline premium change is what is easiest to quote.\n\nA D&F risk renews with premium up 12%. Set how much the insured values grew, and whether the client accepted a higher deductible, which takes about 5% of the expected loss away from the insurer.",
        ctl: [{ k: "expo", label: "Growth in insured values", min: 0, max: 15, step: 1, fmt: (x) => `+${x}%` }, { k: "ded", label: "Deductible", opts: ["Unchanged", "Doubled"] }],
        scene: (v) => { const r = rarc(v), te = v.ded ? 0.05 : 0, e = 100 * (v.expo / 100), t = -100 * (1 + v.expo / 100) * te;
          return stats([["Premium change", "+12%"], ["Risk-adjusted rate", `${signed(r * 100, (x) => num(x, 1))}%`, r < 0 ? "bad" : "c1"]]) +
            wfall([{ label: "Expiring premium", v: 100, total: true }, { label: "More exposure", v: e }, { label: "Less cover", v: t }, { label: "Rate", v: 112 - 100 - e - t }, { label: "Renewal premium", total: true }], { fmt: (x) => num(x, 1) }); },
        live: (v) => { const r = rarc(v) * 100; return Math.abs(r) < 0.5 ? "The whole 12% is exposure: the price of the risk has not moved." : r > 0 ? `Of the 12%, **${num(r, 1)}%** is a real price rise for the same risk and cover.${v.ded ? " The higher deductible makes the rise larger: the client pays more for less cover." : ""}` : `The price of the risk has **fallen ${num(-r, 1)}%**, although premium rose.`; },
        goal: { say: "With the deductible unchanged, find the growth in values at which the 12% increase is no rate rise at all.", test: (v) => !v.ded && Math.abs(rarc(v)) < 0.005, done: "At 12% growth in values the price per unit of value is flat. Reported as a 12% increase, it would mislead everyone who reads the plan." } },
      use("pricing", "Cumulative rate change"),
      use("pricing", "Oversight of pricing")
    ],
    numbers: [
      ["Actual to technical", "Premium charged ÷ technical price. Below 100% means the risk was written for less than the basis says it needs."],
      ["Risk-adjusted rate change", "The price change for the same risk and cover. It feeds the plan loss ratio and carriers’ views of the book."],
      ["Plan loss ratio", "Restated each year for rate change and claims inflation; compounding decides where it lands."],
      ["Profit commission", "Falls years later if rate adequacy erodes now."]
    ],
    links: [
      ["C&R", "Rate change and inflation assumptions roll the loss ratio forward for plans and reserves."],
      ["CAP", "Carriers track rate adequacy by class to decide where to give capacity."],
      ["FP&A", "Premium growth must be split into rate, exposure and new business before it is called good news."]
    ],
    qs: [
      { t: "uw", q: "Where is each segment against technical price, and how has it moved this year?", good: "Actual-to-technical by segment, with the trend and the reasons for anything below 100%.", next: "Which segments are growing while below technical price?" },
      { t: "uw", q: "How much of this year’s premium growth is rate, how much exposure and how much new business?", good: "A split, with rate measured on renewed business on a like-for-like basis and changes in cover adjusted for.", next: "How is the rate change on new business judged, when there is no expiring price?" },
      { t: "cr", q: "What claims inflation do you assume by class, and what is it based on?", good: "A figure per class, sourced from claims data and external indices, and reviewed at least yearly.", next: "If inflation ran two points higher, what would that do to the plan loss ratio?" }
    ],
    flags: [
      "Premium growth reported without a split into rate, exposure and new business.",
      "Actual-to-technical falling for several quarters while growth continues.",
      "Technical pricing models not updated for claims inflation.",
      "Rate change measured on a few renewals and applied to the whole book."
    ],
    example: { when: "2020–2023", title: "Repricing a class",
      text: "Ransomware claims rose sharply in 2020 and 2021. Cyber prices rose steeply through 2021 and 2022, and insurers began to require controls such as multi-factor authentication and offline backups before they would quote. Once results recovered, prices began falling from the third quarter of 2023, and price adequacy became the question again.",
      src: "Marsh Global Insurance Market Index, 2021–2023; market reports" },
    checks: [chk("pricing", 0), chk("pricing", 1), chk("statistics", 0)],
    local: ["Who owns the pricing models, and when they were last updated.", "How rate change is measured and reported."],
    work: ["Ask for actual-to-technical by class for this year.", "Build the cumulative rate index for one class since 2022."]
  });

  /* ---- 2.4: the cycle, seen from an MGA ---- */
  const PHASE = [
    ["Soft", [["Rates", "Falling"], ["Capacity", "Plentiful: carriers want to grow, including through MGAs."], ["MGA income", "Held up by volume, on thinning margins."], ["Profit commission", "Poor prospects for these years."], ["Watch", "Price adequacy, and growth in underpriced classes."]]],
    ["Shock", [["Rates", "Jump after a large loss."], ["Capacity", "Scarce: hurt carriers cut lines or withdraw."], ["MGA income", "Can fall even as rates rise, if capacity shrinks."], ["Profit commission", "Earlier years hit by the losses."], ["Watch", "Capacity at renewal, notice periods, carriers’ own results."]]],
    ["Hard", [["Rates", "High and still rising."], ["Capacity", "Returns, aimed at classes now priced well."], ["MGA income", "Grows with rate."], ["Profit commission", "Best prospects: years written at high prices."], ["Watch", "Exposure growth reported as rate."]]],
    ["Softening", [["Rates", "Falling from a high base; new capital competes."], ["Capacity", "Carriers press for volume."], ["MGA income", "Steady."], ["Profit commission", "Still sound while prices stay above technical."], ["Watch", "The point where rates cross below technical price."]]]
  ];
  SL.chapter({
    id: "rate-cycle", part: "2", num: "2.4", teams: ["UW", "FP&A", "CAP"],
    title: "The market cycle",
    blurb: "Why prices rise and fall, and what the cycle does to plans, capacity and investors.",
    lead: "Insurance prices move in long cycles. For an MGA the cycle moves more than price: it decides how much capacity carriers offer, on what terms, and how good the profit commission on each year will be.",
    gist: [
      "Most insurance is bought whatever its price, so price follows the supply of capital more than demand.",
      "Profits attract capital, competition pushes prices down (a soft market), until losses or a shock destroy capital and prices jump (a hard market).",
      "Large catastrophes, reserve shortfalls and investment losses turn markets; new capital softens them again.",
      "For an MGA, carriers give capacity freely in soft markets and pull it when they are hurt. The best years for profit commission are written in hard markets."
    ],
    aims: [
      "Explain why insurance prices move in cycles.",
      "Say what tends to turn a soft market hard, and back.",
      "Describe what each phase does to an MGA’s capacity, income and profit commission.",
      "Challenge a plan’s rate assumption against the cycle."
    ],
    init: { ph: 0 },
    steps: [
      use("cycle", "Supply and demand"),
      use("cycle", "The phases of the cycle"),
      use("cycle", "A model of the cycle"),
      use("cycle", "What turns a market"),
      { h: "What the cycle does to an MGA", say: "For a carrier the cycle is mainly about price. For an MGA it is also about **capacity**: whether carriers want to write through it at all, and on what terms. Pick a phase.",
        ctl: [{ k: "ph", label: "Phase", opts: PHASE.map((p) => p[0]) }],
        scene: (v) => `<dl class="k-moves">${PHASE[v.ph][1].map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${fmt(x)}</dd></div>`).join("")}</dl>`,
        ask: { q: "Rates are falling but still above technical price, and a carrier asks the MGA to grow 20%. What should finance look at first?", opts: [
          ["The extra commission the growth would earn", "That is the MGA’s gain; it says nothing about whether the growth is worth writing."],
          "How far price adequacy can fall before the new business stops paying",
          ["The carrier’s rating", "Relevant to security, but not to whether this growth is sound."],
          ["Last year’s loss ratio", "Last year was written at higher prices; it flatters this year’s business."]], a: 1,
          why: "In a softening market growth is easy to find. The question is how much headroom remains above technical price, and how fast it is closing." } }
    ],
    numbers: [
      ["Rate change", "Positive in a hard market, negative in a soft one. Compounding decides price adequacy."],
      ["Capacity", "Expands in soft markets and contracts after shocks; the MGA’s binder limits follow."],
      ["Commission income", "Rises with rate in a hard market; in a soft one it needs volume."],
      ["Profit commission", "Best on years written in a hard market, worst on years written late in a soft one."]
    ],
    links: [
      ["UW", "Underwriters’ rate assumptions drive the plan."],
      ["FP&A", "Premium and commission in the plan depend on the rate assumption."],
      ["CAP", "Carriers’ appetite for MGA capacity moves with the cycle and with their own results."]
    ],
    qs: [
      { t: "uw", q: "Where is your class in the cycle, and what rate are you assuming for next year?", good: "A rate assumption by class, tied to recent renewals and broker reports, with the reason for any difference from the market.", next: "At what rate would the class fall below technical price?" },
      { t: "cap", q: "How would your appetite for our capacity change if rates fell another 10%?", good: "A candid view: perhaps that they would keep capacity but tighten commission or limits in the classes they think are underpriced.", next: "Which of our classes would you cut first?" },
      { t: "fpa", q: "How much of next year’s premium growth is rate, and how much volume?", good: "A split, with the rate assumption sourced and exposure growth shown separately.", next: "What happens to the plan if the rate assumption is five points out?" }
    ],
    flags: [
      "A plan that assumes flat rates when the market is softening.",
      "Growth targets set in a soft market without a view of price adequacy.",
      "Exposure growth reported as rate.",
      "Capacity renewed on easy terms late in a soft market, without conditions that protect either side."
    ],
    example: { when: "2001–2004", title: "A shock, then new capital",
      text: "The attacks of 11 September 2001 cost insurers about $40bn and ended a long soft market. Prices rose across most commercial classes, and investors set up a wave of new Bermuda insurers and reinsurers, the ‘class of 2001’, to take advantage. Within a few years that new capital was pushing prices down again.",
      src: "Insurance Information Institute; market histories" },
    checks: [chk("cycle", 0), chk("cycle", 1)],
    local: ["What rate assumptions our plan uses for each class, and where they come from.", "Which classes our carriers think are underpriced."],
    work: ["Compare your plan’s rate assumptions with the market notes on the class cards. Where do they differ most?", "Chart five years of rate change and loss ratio for one class and look for the cycle."]
  });
})();
