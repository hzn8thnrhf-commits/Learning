/* Part 7. Planning and performance: the plan, the accounts, the money in a binder, and monitoring against plan. */
(() => {
  const SL = window.SLIP;
  const { use, chk, K } = SL;
  const { esc, fmt, plot, bars, stats, wfall, money, num, pct, signed, table, ladder } = SL.kit;

  SL.part({ id: "7", label: "Part 7", title: "Planning and performance", sub: "Where FP&A lives: building the plan, reading the numbers, the money in a binder, and explaining the variances." });

  /* ---- 7.1: the MGA’s budget ---- */
  const BUD = [["Company market", 75, 25], ["Syndicate A", 60, 26], ["Syndicate B", 55, 24], ["Consortium", 60, 25]];
  const SCEN = [["Plan", 1, true], ["Rates −5%", 0.95, true], ["Lose Syndicate B", 1, false]];
  const bud = (s) => {
    const [, f, keepB] = SCEN[s];
    const rows = BUD.map(([n, g, c]) => [n, n === "Syndicate B" && !keepB ? 0 : g * f, c]);
    const gwp = rows.reduce((a, r) => a + r[1], 0), com = rows.reduce((a, r) => a + (r[1] * r[2]) / 100, 0), brk = 0.12 * gwp, cost = 18 + 0.024 * gwp;
    return { rows, gwp, com, brk, cost, prof: com - brk + 1.5 - cost };
  };
  const BASE = bud(0).prof;
  SL.chapter({
    id: "plan", part: "7", num: "7.1", teams: ["FP&A", "UW", "CAP"],
    title: "Building the plan",
    blurb: "The planning cycle, the premium plan, the plan loss ratio, from gross to net, approval at Lloyd’s, and the MGA’s own budget built on top.",
    lead: "Every number finance reports is judged against the plan. This chapter builds one: premium from the expiring book up, a loss ratio from on-levelled history, the net result after reinsurance, and the MGA’s own budget on top.",
    gist: [
      "A credible premium plan is built from the expiring book: retention, rate change, exposure change and new business. A target is not a plan.",
      "The plan loss ratio starts from history, on-levelled for rate and claims inflation, and is built from attritional, large and catastrophe losses separately.",
      "From gross to net, reinsurance costs money in an average year and pays in a bad one. At Lloyd’s each syndicate’s plan needs Lloyd’s approval.",
      "The MGA’s budget follows the premium plan, carrier by carrier. Most of its costs are fixed, so the budget should work without profit commission."
    ],
    aims: [
      "Build a premium plan from the expiring book.",
      "On-level a historical loss ratio, and split it into its components.",
      "Explain the net cost of reinsurance, and how Lloyd’s approves plans.",
      "Build the MGA’s budget from the premium plan, and test it."
    ],
    init: { sc: 0 },
    steps: [
      use("planning", "The planning cycle"),
      use("planning", "The premium plan"),
      use("planning", "Planning the loss ratio"),
      use("planning", "The components of the loss ratio"),
      use("planning", "From gross to net"),
      use("planning", "Approval at Lloyd’s"),
      { h: "The MGA’s budget, built from the premium plan", say: "The MGA’s own budget starts from the premium plan, carrier by carrier, because each carrier pays a different commission. From its commission the MGA pays the producing brokers their share (here 12% of premium), adds its fees, and meets its costs, most of which are fixed.\n\nA prudent budget includes **no profit commission** until a year is mature enough to measure it. Compare the plan with two things that could go wrong.",
        ctl: [{ k: "sc", label: "Case", opts: SCEN.map((s) => s[0]) }],
        scene: (v) => { const b = bud(v.sc);
          return table(["Carrier", "Premium", "Rate", "Commission"], b.rows.map(([n, g, c]) => ({ hot: g === 0, cells: [n, g ? money(g) : ["Gone", "bad"], pct(c), g ? money((g * c) / 100) : "–"] }))) +
            wfall([{ label: "Commission", v: b.com, total: true }, { label: "Brokerage paid on", v: -b.brk }, { label: "Fees", v: 1.5 }, { label: "Staff, systems, premises", v: -b.cost }, { label: "Profit", total: true }], { fmt: (x) => money(x) }); },
        live: (v) => { const p = bud(v.sc).prof; return v.sc === 0 ? `On £250m of premium the MGA plans a profit of **${money(p)}** before any profit commission.` : `Profit falls to **${money(p)}**: down **${money(BASE - p)}**, or ${pct(((BASE - p) / BASE) * 100)} of the plan.`; },
        ask: { q: "Losing Syndicate B removes 22% of the premium. Why does it cost more than half of the MGA’s profit?", opts: [
          ["Syndicate B paid the highest commission", "It paid the lowest of the four, 24%."],
          "Most of the MGA’s costs are fixed",
          ["Brokerage rises when premium falls", "Brokerage falls with premium; it is a share of it."]], a: 1,
          why: "Syndicate B’s premium brought £6.6m of commission after brokerage, but only £1.3m of costs that fall away with it. The £18m of fixed costs stays. When premium falls, profit falls much faster: operating leverage. So test the budget against losing each carrier, not only against lower rates." } }
    ],
    numbers: [
      ["Premium plan", "Built from the expiring book: retention, rate, exposure and new business, class by class and carrier by carrier."],
      ["Plan loss ratio", "Attritional, large and catastrophe, each on-levelled for rate and claims inflation."],
      ["The MGA’s budget", "Commission by carrier, less brokerage, plus fees, less costs, with profit commission kept out until it can be measured."],
      ["Syndicate business forecasts", "At Lloyd’s, each carrier’s own plan for your book, approved by Lloyd’s."]
    ],
    links: [
      ["UW", "Supplies the retention, rate and new business assumptions, class by class."],
      ["CAP", "Each carrier fits your plan into its own; at Lloyd’s, into its approved business forecast."],
      ["C&R", "Provides the loss ratio assumptions and the catastrophe load."],
      ["EM", "Checks that the plan fits within aggregates and scenario limits."]
    ],
    qs: [
      { t: "uw", q: "What retention, rate and new business is the plan built on, class by class?", good: "Each assumption with its evidence: last year’s actuals, the renewal pipeline and market rate indices.", next: "Which assumption, if five points wrong, moves the plan most?" },
      { t: "cap", q: "How does our plan fit into your own plan for the class?", good: "The premium and loss ratio they have assumed for our book, compared with ours.", next: "Where do the two differ, and which version does Lloyd’s see?" },
      { t: "fpa", q: "Does the MGA’s budget depend on profit commission?", good: "No: profit before profit commission covers the costs, with profit commission shown separately.", next: "How much profit commission is assumed, and on which years?" }
    ],
    flags: [
      "A premium plan set as a target rather than built up from the expiring book.",
      "A plan loss ratio not adjusted for rate and claims inflation.",
      "An MGA budget that needs profit commission to break even.",
      "Plans for the same book that differ between the MGA and its carriers."
    ],
    example: { when: "2022", title: "A plan rebuilt in December",
      text: "Hurricane Ian struck Florida in September 2022, one of the costliest hurricanes on record. At the 1 January 2023 renewals, US property catastrophe reinsurance prices rose by about 30%, to a record high, and reinsurers insisted that insurers keep more of each loss before their cover began. The market had been hardening before Ian; the storm tightened it further. Plans written in the autumn had to be rebuilt in December: higher reinsurance costs, more risk retained, and higher rates sought from clients.",
      src: "Guy Carpenter rate-on-line index, January 2023" },
    checks: [chk("planning", 0), chk("framework", 0)],
    local: ["When our planning cycle starts, and when carriers need our numbers.", "How our budget treats profit commission."],
    work: ["Rebuild one class’s premium plan from retention, rate, exposure and new business.", "Test the budget against losing each carrier in turn."]
  });

  /* ---- 7.2: four loss ratios ---- */
  const AGES = [["12 months", 8, 12, 40, 4], ["24 months", 24, 20, 16, 4], ["36 months", 40, 14, 6, 3], ["60 months", 56, 3, 1, 1]];
  SL.chapter({
    id: "numbers", part: "7", num: "7.2", teams: ["FP&A", "C&R", "CAP"],
    title: "Reading the numbers",
    blurb: "Financial and management accounts, the balance sheet, profit and cash, the meanings of premium, written and earned, the combined ratio, and four different loss ratios.",
    lead: "Insurance accounts look familiar, and are not. This chapter covers what sits on an insurer’s balance sheet, why profit and cash diverge, the many meanings of premium, and the four loss ratios people quote for the same year.",
    gist: [
      "An insurer’s largest liability is an estimate of the claims on business already written. Its equity moves whenever that estimate does.",
      "Premium is written when bound and earned over the period of cover; the unearned part is a liability. Gross, net, written, signed and earned premium are all different numbers.",
      "The combined ratio, claims plus expenses over earned premium, measures underwriting; investment income comes on top.",
      "Paid, incurred, ultimate and booked loss ratios differ, most of all for young years. Always ask which one, and at what age."
    ],
    aims: [
      "Read an insurer’s balance sheet, and explain why profit and cash diverge.",
      "Distinguish the meanings of premium, and written from earned.",
      "Calculate and interpret a combined ratio.",
      "Tell paid, incurred, ultimate and booked loss ratios apart."
    ],
    init: { ag: 0 },
    steps: [
      use("accounts", "Financial and management accounts"),
      use("accounts", "The balance sheet"),
      use("accounts", "Profit and cash flow"),
      use("pricing", "The meanings of “premium”"),
      use("accounts", "Written and earned premium"),
      use("accounts", "The combined ratio"),
      { h: "Paid, incurred, ultimate and booked", say: "Four loss ratios are quoted for the same underwriting year, and they can be far apart. **Paid** counts claims paid. **Incurred** adds the case reserves on reported claims. **Ultimate** adds IBNR: the best estimate of the final cost. **Booked** is what the carrier holds, which may include a margin.\n\nThis year’s ultimate is 60% throughout. Move it through time.",
        ctl: [{ k: "ag", label: "Age of the year", opts: AGES.map((a) => a[0]) }],
        scene: (v) => { const [, p, o, i, m] = AGES[v.ag];
          return bars([
            { label: "Paid", right: pct(p), segs: [[p, "c1"]] },
            { label: "Incurred", right: pct(p + o), segs: [[p, "c1"], [o, "c3"]] },
            { label: "Ultimate", right: pct(p + o + i), segs: [[p, "c1"], [o, "c3"], [i, "c2"]] },
            { label: "Booked", right: pct(p + o + i + m), segs: [[p, "c1"], [o, "c3"], [i, "c2"], [m, "soft2"]] }
          ], { max: 70, legend: [["c1", "Paid"], ["c3", "Case reserves"], ["c2", "IBNR"], ["soft2", "Margin"]] }); },
        live: (v) => { const [a, p, o, i] = AGES[v.ag]; return `At ${a}, **${pct(((i) / 60) * 100)}** of the final cost is still IBNR: an estimate. The incurred loss ratio, ${pct(p + o)}, is ${v.ag < 2 ? "far below" : "close to"} the ultimate.`; },
        ask: { q: "At 12 months an underwriter quotes the year at a 20% loss ratio. Which loss ratio is that?", opts: [
          "Incurred: paid claims plus case reserves",
          ["Ultimate", "The ultimate includes IBNR, and is 60% here."],
          ["Booked", "Booked includes IBNR and any margin: 64% here."]], a: 0,
          why: "Twenty per cent is paid plus case reserves at 12 months. Two-thirds of this year’s claims are still unreported, so the ultimate is 60%. Before comparing two loss ratios, ask which kind each is, and at what age." } },
      use("accounts", "Profitability, liquidity and solvency")
    ],
    numbers: [
      ["Written, earned and unearned premium", "Written when bound, earned over the cover; the unearned part is a liability."],
      ["Combined ratio", "Loss ratio plus expense ratio. Below 100% is an underwriting profit."],
      ["Paid, incurred, ultimate and booked loss ratios", "Four numbers for the same year: always ask which, and at what age."],
      ["Liquidity and solvency", "Separate from profit: a profitable insurer can still run short of cash or of capital."]
    ],
    links: [
      ["FP&A", "Reports the MGA’s own accounts and the book it manages, each on the right basis."],
      ["C&R", "Supplies the IBNR and ultimates inside every loss ratio."],
      ["CAP", "Each carrier reports your book on its own accounting basis."]
    ],
    qs: [
      { t: "fpa", q: "Which loss ratio does each of our reports show: paid, incurred, ultimate or booked?", good: "A list by report, with the age of each year and where the IBNR comes from.", next: "Where do we put two different kinds side by side?" },
      { t: "cap", q: "On what accounting basis do you report our binder, and is the premium written or earned?", good: "The basis, such as IFRS 17 or UK GAAP, and a reconciliation to our bordereaux.", next: "What were the main differences between your figures and ours last quarter?" },
      { t: "cr", q: "How much of each year’s ultimate is still IBNR?", good: "By year and class, compared with the same age last year.", next: "Which class’s IBNR has moved most since the plan?" }
    ],
    flags: [
      "Loss ratios quoted without saying which kind, or at what age.",
      "One carrier’s written premium compared with another’s earned premium.",
      "Profit growing while cash falls, with no explanation.",
      "Combined ratios that leave out costs someone really bears."
    ],
    example: { when: "2023", title: "Same business, new numbers",
      text: "IFRS 17, the international accounting standard for insurance contracts, took effect for periods from 1 January 2023. Insurers reporting under it stopped presenting gross written premium as revenue, and instead report insurance revenue as cover is provided; claims reserves are discounted and carry an explicit risk adjustment. Lloyd’s syndicates continued to report under UK GAAP. The business did not change, but its headline numbers did, so a company carrier and a syndicate can describe the same binder differently.",
      src: "IFRS Foundation; Lloyd’s" },
    checks: [chk("underwriting", 0),
      K("Year end", "A company carrier’s accounts show insurance revenue of £48m for your binder this year. Your bordereaux show £60m of gross written premium.", "Why might the two differ?",
        "Under IFRS 17, insurance revenue is recognised as cover is provided, so it is close to earned premium, not written. Policies written late in the year are mostly still unearned at the year end.\n\nAsk for a reconciliation from written to earned premium, including cancellations and adjustments. The cash, the risk and your commission are unchanged; only the measurement differs.",
        [["Insurance revenue", "£48m"], ["Gross written premium", "£60m"]])],
    local: ["The accounting basis each carrier uses for our book.", "How our management accounts are cut: class, year, broker and carrier."],
    work: ["Restate one year’s loss ratio as paid, incurred, ultimate and booked.", "Reconcile one carrier’s premium figure to our bordereaux."]
  });

  /* ---- 7.3: the money in a binder ---- */
  const PCR = [[12, 40, 80], [24, 48, 68], [36, 52, 60], [48, 54, 57]];
  const pcOn = (lr) => Math.max(0, 10 * (0.7 - lr / 100));
  const FLOWS = [
    ["Premium", [["The client pays the broker", "£100, plus IPT on UK risks", "At inception, or on the broker’s credit terms"], ["The brokers keep brokerage", "£12.50", "Deducted before paying on"], ["The MGA keeps its commission", "£12.50", "Deducted before remitting"], ["The carriers receive the rest", "£75, plus any IPT to account for", "Monthly, with the premium bordereau"]]],
    ["Claims", [["The carriers fund a claims account", "In advance", "Topped up monthly against the claims bordereau"], ["The MGA or TPA pays the claim", "Within its authority", "Once the claim is agreed"], ["The broker passes it to the client", "Held as the client’s money", "Promptly"], ["Recoveries come back", "Salvage, subrogation", "Credited to the carriers, often years later"]]]
  ];
  SL.chapter({
    id: "binder-economics", part: "7", num: "7.3", teams: ["FP&A", "CAP", "GOV"],
    title: "The economics of a binder",
    blurb: "Brokerage and commission, sliding scales and profit commission, when profit commission can be recognised, how the money flows, client money and premium tax.",
    lead: "A binder is a contract about money as much as about risk. This chapter follows the premium from client to carrier, shows how variable commission is calculated and when it can be recognised, and covers the tax and client money rules that come with it.",
    gist: [
      "Premium is shared between brokers, the MGA and the carriers. Brokerage and commission are agreed percentages; sliding scales and profit commission move with the loss ratio.",
      "Profit commission is usually worked out by underwriting year, with deficits carried forward. It can be recognised only when it is highly probable it will not reverse.",
      "Money held for carriers or clients is not the MGA’s. It sits in trust or client money accounts, and risk transfer decides who bears a broker’s failure.",
      "Insurance premium tax is paid by the insured and accounted for by the insurer. London’s exemptions cover much of what it writes."
    ],
    aims: [
      "Follow a premium from client to carrier, and a claim back.",
      "Calculate sliding scale and profit commission, with a deficit carried forward.",
      "Explain when profit commission can be recognised, and why.",
      "Explain client money, risk transfer and insurance premium tax."
    ],
    init: { pa: 0, fl: 0 },
    steps: [
      use("intermediaries", "Remuneration"),
      use("mga", "Deficit carried forward"),
      use("mgacarriers", "Sliding scale commission"),
      { h: "When profit commission is recognised", say: "Your binder pays profit commission of **20%** of the carrier’s profit on the year, after your 25% commission and its own 5% of costs. On £50m of premium, at the best estimate loss ratio of 55%, that is **£1.5m**.\n\nBut the estimate is a range, and young years’ ranges are wide. Accounting standards allow variable income like this to be recognised only when it is **highly probable** that it will not have to be reversed (the IFRS 15 test). A prudent accrual uses the top of the range. Move the year forward.",
        ctl: [{ k: "pa", label: "Age of the year", opts: PCR.map((r) => `${r[0]} months`) }],
        scene: (v) => { const [age, , hi] = PCR[v.pa];
          return plot({ title: "Range of the loss ratio as the year matures", h: 200, x: { min: 12, max: 48, ticks: [12, 24, 36, 48], fmt: (x) => `${x}m` }, y: { min: 30, max: 90, ticks: [30, 45, 60, 75, 90], fmt: (x) => x + "%" },
            series: [{ pts: PCR.map((r) => [r[0], r[2]]), tone: "bad", dash: true }, { pts: PCR.map((r) => [r[0], 55]), tone: "ink" }, { pts: PCR.map((r) => [r[0], r[1]]), tone: "c1", dash: true }],
            dots: [{ x: age, y: hi, tone: "bad", label: `Accrue on ${hi}%`, left: age > 30 }], refs: [{ y: 55, label: "Best estimate 55%", left: true }] }) +
            stats([["At best estimate", "£1.5m"], ["Prudent accrual", money(pcOn(hi)), pcOn(hi) < 1 ? "c2" : "good"], ["Cash", age >= 36 ? "First calculation due" : "Not yet due"]]); },
        live: (v) => `At ${PCR[v.pa][0]} months the loss ratio could still be anywhere from ${PCR[v.pa][1]}% to ${PCR[v.pa][2]}%. Accruing on the top of that range gives **${money(pcOn(PCR[v.pa][2]))}**.`,
        goal: { say: "Find the first age at which the prudent accrual reaches two-thirds of the best-estimate profit commission.", test: (v) => v.pa === 2,
          done: "36 months, when the top of the range has narrowed to 60%. Before then most of the profit commission is uncertain, and accruing it early risks reversing it after a late large loss or a catastrophe. Many binders first calculate profit commission at around 36 months for the same reason, then adjust it each year, with deficits carried forward." } },
      { h: "How the money moves", say: "Premium flows from the client through the brokers and the MGA to the carriers, each deducting its share on the way. Claims flow back, usually through a claims account the carriers fund. At every stage the money belongs to someone else: the MGA holds premium for its carriers in a trust account, and must not use it for its own costs.\n\nThe figures are for £100 of premium.",
        ctl: [{ k: "fl", label: "Follow the", opts: FLOWS.map((f) => f[0]) }],
        scene: (v) => ladder(FLOWS[v.fl][1]),
        ask: { q: "On the last day of the month your MGA holds £15m of premium collected for its carriers. Payroll is due tomorrow and a large commission receipt arrives next week. Can it use the premium for payroll and replace it next week?", opts: [
          ["Yes, if it is replaced before the bordereau is due", "Timing does not change whose money it is."],
          "No: the money belongs to the carriers",
          ["Yes, if the carriers are told afterwards", "Telling them afterwards does not make it the MGA’s money."]], a: 1,
          why: "Premium held under the binder belongs to the carriers, or to clients, and sits in a trust or client money account. Using it for the MGA’s costs, even for a day, is a serious breach of the binder and of the rules. The MGA’s own cash must cover its costs, which is why its budget and cash forecast matter." } },
      use("intermediaries", "Terms of business and risk transfer"),
      use("intermediaries", "Client money"),
      use("law", "Insurance premium tax"),
      use("law", "The exemptions")
    ],
    numbers: [
      ["Commission and brokerage", "The acquisition cost: how the premium is shared between brokers, the MGA and the carriers."],
      ["Profit commission", "Accrued prudently, often first paid at about 36 months, adjusted later, with deficits carried forward."],
      ["Sliding scale adjustments", "Provisional commission trued up to the loss ratio: cash in or out years after the business was written."],
      ["Premium in transit", "Money held for carriers or clients: not the MGA’s, and never for its costs."]
    ],
    links: [
      ["FP&A", "Accrues commission, profit commission and sliding scales, and forecasts the cash."],
      ["CAP", "Agrees the commission terms, and pays profit commission on its own figures."],
      ["GOV", "Client money, trust accounts and tax are compliance matters as well as finance ones."],
      ["C&R", "The loss ratio behind every variable commission comes from reserving."]
    ],
    qs: [
      { t: "fpa", q: "How much profit commission have we accrued, on which years, and on what loss ratio?", good: "By year and carrier, with the loss ratio used, how far it sits above the best estimate, and when cash is due.", next: "How much would reverse if each year’s loss ratio rose five points?" },
      { t: "cap", q: "When and how will profit commission be calculated and paid on each year?", good: "The dates, the figures used (paid, incurred or ultimate), deficits carried forward, and how later adjustments are settled.", next: "Do the figures need our agreement, or are we only told?" },
      { t: "gov", q: "Where is premium held between receipt and remittance, and who reconciles it?", good: "Named trust or client money accounts, reconciled daily or at least monthly, with differences escalated.", next: "What was the largest unreconciled difference last quarter, and why?" }
    ],
    flags: [
      "Profit commission accrued at the best estimate on a year still exposed to catastrophes.",
      "Premium remitted late to carriers because brokers pay late.",
      "MGA costs paid from accounts holding carriers’ or clients’ money.",
      "Premium tax rates or exemptions keyed by hand into rating systems."
    ],
    example: { when: "2015–2017", title: "Three tax rises in two years",
      text: "The standard rate of UK insurance premium tax was 6% until November 2015. It then rose to 9.5% on 1 November 2015, 10% on 1 October 2016 and 12% on 1 June 2017. IPT is paid by the insured on top of the premium, but the insurer must account for it, and an MGA that collects premium must charge the right rate from the right date. Each change had to reach every rating system, quote, invoice and bordereau. An error becomes the carrier’s liability to HMRC, and the MGA’s audit finding.",
      src: "HMRC, Insurance Premium Tax manual" },
    checks: [chk("mga", 0), chk("mgacarriers", 0), chk("accounts", 0), chk("law", 0)],
    local: ["Our profit commission accrual policy, and who approves it.", "The settlement terms in our binders and in our brokers’ terms of business."],
    work: ["Recalculate one year’s profit commission from the binder’s terms.", "Trace one premium from client to carrier, with the date of each step."]
  });

  /* ---- 7.4: variance commentary ---- */
  const VAR = [
    ["Premium", [{ label: "Plan", v: 100, total: true }, { label: "Lost renewals", v: -6 }, { label: "Rate below plan", v: -2 }, { label: "Exposure growth", v: 3 }, { label: "New business", v: 1 }, { label: "Actual", total: true }], (x) => money(x)],
    ["Loss ratio", [{ label: "Plan", v: 60, total: true }, { label: "Attritional", v: 1 }, { label: "Large losses", v: 4 }, { label: "Catastrophe", v: -2 }, { label: "Earlier years", v: 1 }, { label: "Actual", total: true }], (x) => pct(x)]
  ];
  SL.chapter({
    id: "monitor", part: "7", num: "7.4", teams: ["FP&A", "UW", "CAP"],
    title: "Monitoring against plan",
    blurb: "Variances and what they mean, projecting the premium limit, reforecasting, remediation, reporting to carriers, and writing variance commentary.",
    lead: "Once the year starts, finance compares what is happening with the plan and explains the difference. This chapter covers what to monitor, how to project limits before they bind, when to reforecast, how to remediate a weak class, and how to write a variance comment worth reading.",
    gist: [
      "Every variance needs explaining: the same number can mean success or the start of a problem.",
      "Limits must be projected, not just measured. A premium limit is breached by the rate of writing, not by the total to date.",
      "A reforecast revises the expectation; the original plan stays as the yardstick. Remediation has a cost, because many expenses are fixed.",
      "Each carrier judges you on its own years and its own figures. Good commentary splits each variance into its drivers, with numbers, and says what is being done."
    ],
    aims: [
      "Explain a premium or loss ratio variance by its drivers.",
      "Project a premium limit to the year end.",
      "Distinguish a reforecast from a change of plan, and weigh the cost of remediation.",
      "Write a variance comment a carrier would trust."
    ],
    init: { vv: 0 },
    steps: [
      use("planning", "Monitoring against plan"),
      use("mgabook", "Projecting the premium limit"),
      use("planning", "Reforecasting"),
      use("planning", "Remediation"),
      use("mgacarriers", "Reporting to carriers"),
      use("mgacarriers", "The carrier’s experience"),
      { h: "Variance commentary", say: "A variance comment walks from plan to actual, one driver at a time. For premium the drivers are retention, rate, exposure and new business; for the loss ratio, attritional, large and catastrophe losses, and development on earlier years.\n\nSwitch between the two walks for the same class at the half year.",
        ctl: [{ k: "vv", label: "Walk", opts: VAR.map((x) => x[0]) }],
        scene: (v) => wfall(VAR[v.vv][1], { fmt: VAR[v.vv][2] }),
        ask: { q: "Which is the better variance comment on premium?", opts: [
          ["Premium is 4% behind plan due to market conditions.", "“Market conditions” explains nothing, and gives no driver anyone can act on."],
          "Premium is £4m behind plan: a £6m account was lost on price at renewal and rates are 2% below plan, partly offset by £3m of exposure growth and £1m of new business.",
          ["Premium is behind plan, but the loss ratio is better, so the result is in line.", "Netting one against the other hides two separate stories."]], a: 1,
          why: "A good comment puts a number on each driver, says whether it is a one-off or a trend, and says what is being done. Here the lost account is a one-off but the rate shortfall may not be, and the loss ratio walk shows large losses, not attritional ones, driving the overrun." } }
    ],
    numbers: [
      ["Premium against plan", "Split into retention, rate, exposure and new business."],
      ["Loss ratio against plan", "Split into attritional, large, catastrophe and earlier years."],
      ["Projected premium limit usage", "The year-end projection at the current rate of writing, against each binder’s limit."],
      ["Reforecast against plan", "The latest expectation, shown beside the original plan, never replacing it."]
    ],
    links: [
      ["FP&A", "Owns the monthly comparison with plan and the reforecast."],
      ["UW", "Explains the drivers: lost accounts, rate, new business, large losses."],
      ["CAP", "Each carrier reads your reports against its own plan for your book."],
      ["GOV", "Premium limits and their projections are authority matters."]
    ],
    qs: [
      { t: "uw", q: "Which accounts did we lose at renewal, and why?", good: "A list with premium, reason (price, cover, broker, client) and whether the loss was chosen.", next: "Which of those would we have kept at a price we would still write?" },
      { t: "fpa", q: "At the current rate of writing, when does each binder reach its premium limit?", good: "A projected date for each binder, with the assumption behind it and the seasonality.", next: "Which carrier needs to hear about an increase, and by when?" },
      { t: "cap", q: "What would you like to see in our monthly reporting that is not there now?", good: "Specific measures, such as rate change by segment or large losses with commentary, and the format.", next: "Which of our reports do you actually use?" }
    ],
    flags: [
      "Variances explained by “timing” month after month.",
      "Premium limits monitored on premium to date, not projected.",
      "The plan quietly replaced by the reforecast.",
      "Carriers learning about variances from bordereaux before hearing from the MGA."
    ],
    example: { when: "2017", title: "A problem hidden behind the hurricanes",
      text: "Lloyd’s lost £2bn in 2017, a combined ratio of 114%, after the year’s hurricanes. The catastrophes hid a slower problem: the attritional loss ratio, the everyday claims, rose from 53.3% to 58.9% in a year, as prices drifted down across the book. Even without the major losses, the market would have made an underwriting loss. Lloyd’s said business as usual was not sustainable, and began the closer scrutiny of syndicates’ plans and results that led to the decile 10 review.",
      src: "Lloyd’s 2017 annual results; Insurance Journal, March 2018" },
    checks: [chk("planning", 1), chk("mgabook", 1), chk("broking", 0)],
    local: ["Our monthly reporting pack for carriers, and who signs it off.", "How and when we reforecast."],
    work: ["Write a variance comment for one class using the four premium drivers.", "Project each binder’s premium limit to the year end."]
  });
})();
