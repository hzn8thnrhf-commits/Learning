/* Part 1. Foundations: what everyone in the room assumes you know. */
(() => {
  const SL = window.SLIP;
  const { use, chk, K } = SL;
  const { table, esc } = SL.kit;

  SL.part({ id: "1", label: "Part 1", title: "Foundations", sub: "What everyone in the room assumes you know: how insurance works, where London and the MGA fit, and how the MGA makes money." });

  SL.chapter({
    id: "policy", part: "1", num: "1.1", teams: ["ALL"],
    title: "Risk, insurance and the policy",
    blurb: "Pooling, indemnity, fair presentation and the terms that decide whether a claim is paid.",
    lead: "Every conversation in an MGA rests on a few ideas about how insurance works: pooling makes losses predictable, indemnity limits what a claim pays, and the policy’s terms decide whether it pays at all.",
    gist: [
      "Pooling makes the total of many independent losses predictable, though no single one is. Fewer, larger or connected risks give a more volatile result and need more capital.",
      "Indemnity puts the insured back where they were, no better. Average cuts a claim when values were under-declared; subrogation lets the insurer recover from whoever caused the loss.",
      "A business must make a fair presentation of the risk. If it does not, the Insurance Act 2015 gives the insurer a remedy matched to what it would have done, not automatic avoidance.",
      "Terms differ by what breach does: a breached warranty now suspends cover only while the breach lasts, and conditions and exclusions work differently again."
    ],
    aims: [
      "Explain why a pool of many independent risks needs less capital per policy than a few large ones.",
      "Work out a claim under average, and say when subrogation reduces a loss.",
      "Say what remedy an insurer has for an unfair presentation, and why it matters for claims and reserves.",
      "Tell a warranty from a condition and an exclusion, and say what breach of each does."
    ],
    steps: [
      use("risk", "Pooling"),
      use("principles", "Indemnity"),
      use("principles", "Under-insurance and average"),
      use("principles", "Subrogation"),
      use("principles", "Good faith"),
      use("conduct", "Remedies for an unfair presentation"),
      use("conduct", "The classification of terms"),
      use("conduct", "Breach of warranty")
    ],
    numbers: [
      ["Loss ratio volatility", "Falls as the number of independent risks rises. A book of 40 satellites swings far more than one of 2,000 buildings."],
      ["Claims paid", "Cut by average where values were under-declared, and by deductibles, limits and breached terms."],
      ["Recoveries", "Subrogation and salvage reduce the net loss, but only once they are likely; reserving holds them separately."],
      ["Premium and exposure", "Premium charged on under-declared values is too low, and the catastrophe model understates the exposure by the same error."]
    ],
    links: [
      ["UW", "What the client disclosed, and the terms agreed, are set at placement. Their records decide later disputes."],
      ["C&R", "Disputed claims and expected recoveries move the reserve and the ultimate loss ratio."],
      ["EM", "Declared values feed the catastrophe model: under-declared values understate the modelled loss."],
      ["GOV", "Audits test that disclosures and wordings were recorded at inception."]
    ],
    qs: [
      { t: "clm", q: "How many claims this year were reduced by average or by a breached term, and by how much?", good: "A count and an amount by class, with the main causes, such as under-declared values in D&F or a breached condition in cargo.", next: "Which of those point to an underwriting problem to fix at renewal rather than a one-off?" },
      { t: "uw", q: "How do you check declared values on property risks?", good: "Values are tested against valuations or rebuilding-cost indices at placement and renewal, and the largest sites are surveyed.", next: "What share of the book has had its values checked in the last three years?" },
      { t: "cr", q: "How are recoveries treated in the reserves?", good: "Claims are reserved gross, with recoveries estimated separately and booked only when they are likely and can be measured.", next: "How much of the current ultimate depends on recoveries not yet received?" }
    ],
    flags: [
      "Claims often reduced by average: values across the book may be too low, so premium and modelled exposure are understated too.",
      "Disputes about what was disclosed at placement, with no record of what the client was asked or told.",
      "Recoveries counted before they are agreed, flattering the loss ratio and profit commission.",
      "A small class’s loss ratio read year by year as if it were a large one."
    ],
    example: { when: "2023–2025", title: "Space: what a small pool does",
      text: "Space insurers write a few dozen large risks a year. In 2023 they paid about $995m of claims against roughly $557m of premium, mostly for satellites failing in orbit. In 2025 the loss of a single satellite, SpainSat NG-2, insured for over $400m, moved the year’s loss ratio from about 15% to about 75%.",
      src: "Trade press and broker space market reports, 2024–2026" },
    checks: [chk("risk", 0), chk("principles", 0), chk("conduct", 0)],
    local: ["Whether our D&F wordings carry an average clause, and how insured values are checked.", "Which classes our carriers judge over several years rather than one."],
    work: ["Find one large claim with a recovery in progress and trace how it shows in reserving’s numbers.", "Ask claims for a recent case where non-disclosure or a breached term reduced a claim."]
  });

  SL.chapter({
    id: "london", part: "1", num: "1.2", teams: ["ALL"],
    title: "The London Market and where an MGA sits",
    blurb: "Lloyd’s and the company market, brokers and the chain of agents, binders and consortia, and how the money moves.",
    lead: "Your MGA sits between brokers, who act for clients, and carriers, who carry the risk. This chapter shows who those parties are, whose agent each is, and how premium and claims money move between them.",
    gist: [
      "London shares large risks: each insurer takes a percentage, its line, and is liable for that share only.",
      "Lloyd’s is a market, not an insurer. Each syndicate is run by a managing agent, backed by its members’ capital and accounted for one year of account at a time. The company market is insurers owned by shareholders.",
      "A broker is the client’s agent. An MGA is the carriers’ agent: it binds risks for them under a binding authority, and is paid by commission.",
      "Premium flows from client to broker to MGA to carrier, each taking its commission on the way; claims money flows back the same way. While money is in transit, someone bears the risk of losing it."
    ],
    aims: [
      "Explain how a subscription market shares a large risk.",
      "Describe a Lloyd’s syndicate, the year of account and the company market.",
      "Say whose agent the broker and the MGA are, and why it matters when money goes missing.",
      "Trace premium and claims through the chain, with the deductions at each step."
    ],
    steps: [
      use("market", "The problem of the large risk"),
      use("market", "The subscription market"),
      use("market", "The structure of Lloyd’s"),
      use("market", "The annual venture"),
      use("market", "The company market"),
      use("market", "MGAs and brokers"),
      use("intermediaries", "The chain of intermediaries"),
      use("delegated", "The forms of delegation"),
      use("delegated", "Distinguishing the forms"),
      use("market", "The flow of premium")
    ],
    numbers: [
      ["Gross written premium", "The MGA records the whole risk it binds; each carrier books only its share of it."],
      ["Commission and brokerage", "Taken at each step of the chain before premium reaches the carrier."],
      ["Premium receivables", "Premium the client has paid but the carrier has not received is a receivable, and a credit risk for whoever bears it."],
      ["Year of account", "A syndicate reports each year’s business separately until it closes, normally at the end of its third year."]
    ],
    links: [
      ["CAP", "Each carrier sees only its own line, and depends on the MGA for the whole picture."],
      ["FP&A", "Settlement terms with brokers and carriers decide when commission becomes cash."],
      ["GOV", "The binding authority defines what the MGA may bind as the carriers’ agent."]
    ],
    qs: [
      { t: "fpa", q: "How long does premium take to reach each carrier after inception, and where is it held meanwhile?", good: "Days by broker and region, the accounts it passes through, and whether risk transfer applies at each step.", next: "Which balances are older than the settlement terms allow, and who is chasing them?" },
      { t: "uw", q: "In which classes do we lead, and in which do we follow?", good: "A clear split by class, with the leaders we follow and why we trust their judgement.", next: "On the risks we follow, who agrees the claims, and how quickly?" },
      { t: "gov", q: "Which risks do we bind under authority, and which do we write risk by risk?", good: "Binder business is bound by us within the binder’s limits; anything else is written or referred individually and recorded separately.", next: "What stops a risk being bound under a binder when it should have been referred?" }
    ],
    flags: [
      "Premium the client has paid that has not reached the carrier, with no clear record of who holds it.",
      "Risks bound under a binder that fall outside its classes, territories or limits.",
      "A broker chain so long that nobody can name every intermediary and its commission.",
      "Confusion about which year of account, or which carrier, a risk belongs to."
    ],
    example: { when: "1988–1996", title: "Who bears a syndicate’s loss",
      text: "Between 1988 and 1992 Lloyd’s lost about £8bn, much of it on asbestos and pollution claims and on the excess of loss spiral. Its individual members, the Names, had unlimited liability, and many were ruined. The market admitted corporate members with limited liability from 1994, and in 1996 reinsured all of its 1992 and earlier non-life liabilities into a new company, Equitas.",
      src: "Lloyd’s history; HMRC Lloyd’s Manual LLM1020; Equitas" },
    checks: [chk("market", 0), chk("intermediaries", 0), chk("intermediaries", 1)],
    local: ["Our settlement terms with the main brokers, and how long premium usually takes to arrive.", "In which classes we lead, and in which we follow."],
    work: ["Ask FP&A for the oldest premium balances, by broker.", "Trace every intermediary on one overseas risk, with what each one takes."]
  });

  /* ---- 1.3: the ways an MGA and its carriers are aligned ---- */
  const ALIGN = [
    ["Profit commission", "A share of the carrier’s profit on each year’s business, paid when the year is developed enough to judge.", "Rewards a good year more than volume does.", "It is paid on estimates that can reverse. A **deficit carried forward** stops a bad year being forgotten."],
    ["Sliding scale", "The ordinary commission itself moves with the loss ratio, within a floor and a cap.", "Ties the MGA’s main income to the result, not only a bonus.", "Paid provisionally, then adjusted as the year develops, so cash can flow back to the carrier."],
    ["A share of the risk", "The MGA, or its owners, take part of the risk themselves, for example through a quota share or a captive.", "The MGA loses money in a bad year, as the carriers do.", "It needs capital, and that share is regulated as insurance."],
    ["Carrier equity", "A carrier owns part of the MGA.", "The carrier gains from the MGA’s growth and sees inside it.", "Other carriers may doubt that risks are allocated fairly."],
    ["Multi-year capacity", "Capacity agreed for several years, often with conditions that allow either side to leave.", "Stability, so the MGA can invest and plan.", "The conditions matter more than the term: a loss-ratio trigger can end it early."]
  ];

  SL.chapter({
    id: "mga-model", part: "1", num: "1.3", teams: ["FP&A", "CAP"],
    title: "The MGA business model",
    blurb: "Underwriting without a balance sheet: commission and fixed costs, why the MGA’s interests and the carriers’ differ, and how they are aligned.",
    lead: "An MGA underwrites with other people’s capital. Its income follows premium; its carriers’ results follow the loss ratio. This chapter shows where the two diverge, and the tools that bring them back together.",
    gist: [
      "An MGA binds risks for its carriers without bearing the risk. It brings underwriting skill, broker relationships and administration; the carriers bring capital and pay the claims.",
      "Its income is commission on premium; its costs are mostly fixed. So premium drives its profit, with operating leverage either way.",
      "The carrier’s result turns on the loss ratio. Volume that is badly priced pays the MGA and costs the carrier.",
      "Profit commission, sliding scales, a share of the risk and multi-year terms bring the two back into line. Each has a catch."
    ],
    aims: [
      "Explain why delegation suits small risks and specialist classes.",
      "Show how an MGA’s profit depends on premium, and the carrier’s on the loss ratio.",
      "Compare flat commission with commission plus profit share.",
      "Name the main ways of aligning an MGA with its carriers, and the catch in each."
    ],
    init: { al: 0 },
    steps: [
      use("delegated", "The economics of delegation"),
      use("mga", "The MGA model"),
      use("mga", "The economics of the MGA"),
      use("mga", "The carrier’s position"),
      use("mga", "Profit commission"),
      { h: "Five ways to align", say: "Profit commission is the commonest tool, not the only one. Pick each to see what it does, what it fixes and its catch.\n\nAll five try to make the MGA feel the loss ratio as the carriers do. None works if the numbers it is paid on are unreliable, which is why carriers care so much about the MGA’s data.",
        ctl: [{ k: "al", label: "Tool", opts: ALIGN.map((a) => a[0]) }],
        scene: (v) => { const a = ALIGN[v.al]; return `<div class="k-card"><p class="eyebrow">${esc(a[0])}</p><dl class="k-moves"><div><dt>How it works</dt><dd>${SL.kit.fmt(a[1])}</dd></div><div><dt>What it fixes</dt><dd>${SL.kit.fmt(a[2])}</dd></div><div><dt>The catch</dt><dd>${SL.kit.fmt(a[3])}</dd></div></dl></div>`; },
        ask: { q: "A carrier is worried an MGA is growing too fast in a class it thinks is underpriced. Which tool gives the MGA the most direct reason to slow down?", opts: [
          ["A sliding scale on its commission", "Better than flat commission, but the sliding scale only bites once the losses show, often years later."],
          "Taking a share of the risk itself",
          ["Multi-year capacity", "That gives stability, not restraint."],
          ["Carrier equity in the MGA", "Equity rewards growth in the MGA’s value, which can make the problem worse."]], a: 1,
          why: "With its own money on the line, every badly priced risk costs the MGA directly and at once, not just through a smaller bonus later." } }
    ],
    numbers: [
      ["Commission income", "Moves with premium: rate, exposure and new business all feed it."],
      ["MGA profit", "Fixed costs make it more volatile than premium: a 10% fall in premium can take a much bigger share of profit."],
      ["Profit commission", "Moves with the carriers’ loss ratio, years after the business was written."],
      ["Carrier’s result", "Premium less commission, claims and its own costs: the loss ratio decides it."]
    ],
    links: [
      ["CAP", "Carriers judge whether the MGA’s incentives point the same way as theirs."],
      ["FP&A", "The MGA’s budget rests on premium; its upside rests on the loss ratio."],
      ["UW", "Underwriters feel both pulls: growth for the MGA, margin for the carriers."]
    ],
    qs: [
      { t: "fpa", q: "If premium fell 10% next year, what would happen to our profit?", good: "A figure, showing that profit falls by much more than 10% because most costs are fixed, and which costs could flex.", next: "How much of next year’s profit depends on profit commission, and how certain is it?" },
      { t: "cap", q: "Which of our terms do you think best align us with you, and which least?", good: "A clear view, usually that profit commission with a deficit carried forward works and that flat commission on fast growth does not.", next: "What would you want to change at the next renewal?" },
      { t: "inv", q: "How much of the MGA’s value depends on one carrier’s capacity?", good: "A share of commission income by carrier, and what would replace the largest if it left.", next: "What notice would we get, and what would the business look like in the meantime?" }
    ],
    flags: [
      "Growth in a class while its price adequacy falls.",
      "Profit commission accrued on optimistic loss ratios, then reversed.",
      "Commission terms that pay the same however the book performs.",
      "One carrier providing most of the capacity, and so most of the income."
    ],
    example: { when: "2024", title: "How much of the market runs through delegation",
      text: "Lloyd’s says delegated underwriting, through coverholders such as MGAs, brings in around two-fifths of its premium: 39% of gross written premium, by the figure a Lloyd’s executive gave in 2024. In the same year Lloyd’s named the oversight of delegated authority as one of the main risks to the market.",
      src: "Insurance Journal, October 2024; Lloyd’s delegated authorities pages" },
    checks: [
      K("Growth", "An underwriter proposes doubling premium in a class next year by cutting rates 10% to win business from a competitor. The MGA earns 15% net commission; the class runs at a 60% loss ratio.", "What does this do for the MGA, and for the carriers?",
        "For the MGA, commission roughly doubles on fixed costs that barely move, so its profit rises sharply.\n\nFor the carriers, a 10% rate cut on the same risks lifts the loss ratio to about 60 ÷ 0.9 = 67%, before any worsening from the new business, which is often weaker than the old. Their margin shrinks on twice the exposure.\n\nAsk what the new risks look like against technical price, and whether profit commission would still pay. If it would not, the MGA is being paid for volume the carriers would not choose.",
        [["Net commission", "15%"], ["Loss ratio now", "60%"], ["Rate cut", "10%"]]),
      K("Capacity talks", "A carrier offers two deals for a £30m book: flat commission of 27%, or 22% plus 20% of its profit after a deficit carried forward. Your plan loss ratio is 58%; the carrier’s own costs are 5%.", "Which would you take, and what would you check first?",
        "At 58%, the carrier’s profit is 100 − 22 − 5 − 58 = 15% of premium. A 20% share is 3 points, so the second deal pays 22 + 3 = 25%, below the flat 27%. It pays more only if the loss ratio falls below about 48%.\n\nSo take the flat deal unless you are confident of a much better loss ratio. Check how reliable the 58% is, what the deficit position would be after a bad year, and when profit commission would actually be paid: often three years later.",
        [["Book", "£30m"], ["Plan loss ratio", "58%"], ["Carrier costs", "5%"]])
    ],
    local: ["Each binder’s commission, profit commission and deficit terms.", "How much of our profit commission is accrued, and on what loss ratio."],
    work: ["Work out what a 10% fall in premium would do to the MGA’s profit, using this year’s budget.", "Sketch what happens to income if the largest carrier leaves."]
  });
})();
