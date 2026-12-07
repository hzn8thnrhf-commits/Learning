/* Reference: one card per team you partner with. "local" lists what to check at your own MGA. */
(() => {
  window.SLIP_REF = window.SLIP_REF || {};
  window.SLIP_REF.teams = [
    {
      id: "uw", name: "Underwriting", short: "Underwriters",
      line: "Decide which risks to write, on what terms and at what price, within the authority the binders give.",
      owns: "Risk selection, price, terms and line size; the relationship with brokers; the class plan.",
      numbers: "Gross written premium; rate change; actual against technical price; line sizes; quote-to-bind ratio; retention of renewals.",
      year: "Peaks before the big renewal dates (1 January for treaty and retro; others spread through the year); plan inputs from about April.",
      need: [
        "Early warning of capacity running short with any carrier, before they promise a broker a line.",
        "Premium and loss ratio figures that match their own, by class and segment, with the differences explained.",
        "Plan targets they helped build and can see a route to."
      ],
      give: [
        "The reasons behind the numbers: rate against exposure, new business against renewals, one-off deals.",
        "A forward view of the pipeline: what is coming up for renewal and what new business is in view.",
        "Early notice of large or unusual risks that will move premium, exposure or a carrier’s limit."
      ],
      questions: [
        { q: "How much of this year’s premium growth is rate, how much exposure and how much new business?", good: "A split such as “+4% rate, +6% exposure, +5% new business, −3% lost”, with risk-adjusted rate defined the same way as last year.", next: "On renewals alone, like for like, what did rate do?" },
        { q: "Where are we writing below technical price, and why?", good: "Named segments with actual-to-technical ratios, and a reason for each: strategic account, broker relationship, better data than the model.", next: "What would have to happen for us to walk away from those risks?" },
        { q: "Which renewals in the next quarter worry you, and what would losing them do to the plan?", good: "A short list with premium at stake and the likely outcome, already reflected in the forecast.", next: "What replaces that premium if we lose it, and at what price?" }
      ],
      flags: [
        "Growth explained only as “new business”, with no rate or exposure split.",
        "Rate change quoted without saying whether exposure or terms changed.",
        "A segment that is always “about to turn”."
      ],
      local: ["Which underwriter leads each class, and which carriers they write for.", "How rate change is measured here, and who signs it off."]
    },
    {
      id: "em", name: "Exposure management", short: "Exposure",
      line: "Work out how much one event could cost each carrier and the whole book, and keep it inside every limit.",
      owns: "Catastrophe modelling, accumulation control, aggregate monitoring against each carrier’s limits, and exposure data quality.",
      numbers: "Average annual loss; 1-in-100 and 1-in-250 losses (occurrence and aggregate); realistic disaster scenarios; aggregates by zone and country; data quality scores.",
      year: "Quarterly returns for the syndicates; a busy run-up to 1 January for treaty and retro; model version changes; event response after a catastrophe.",
      need: [
        "Advance notice of large risks or growth plans in peak zones.",
        "Plans with exposure built in, not just premium.",
        "Support when data from underwriters or coverholders is late or poor."
      ],
      give: [
        "Each carrier’s headroom against its limits, and when it is likely to run out on plan.",
        "Modelled loss figures for plans, pricing and carrier reporting, with the model version named.",
        "Early estimates after an event, by carrier."
      ],
      questions: [
        { q: "Which carrier limit binds first on current plan, and when?", good: "A named limit (carrier, zone or country) with usage now and a projected date it fills, on plan growth.", next: "What happens to the plan if we stop writing in that zone from that date?" },
        { q: "How much did the last model change move our numbers, and why?", good: "The percentage change by peril and zone, with how much came from the model and how much from the book.", next: "Have the carriers adopted the same version, and do our numbers match theirs?" },
        { q: "What share of our exposure data is good enough to model?", good: "A data quality measure (such as share of locations with coordinates and construction) by class, with a trend.", next: "What load do we apply for the rest, and who decided it?" }
      ],
      flags: [
        "Modelled losses that never change from quarter to quarter.",
        "Carriers’ numbers and ours that differ with no reconciliation.",
        "Classes described as “non-modelled” with no scenario in their place."
      ],
      local: ["Which models and versions we use, and which our carriers use.", "How often each carrier receives exposure reports, and in what format."]
    },
    {
      id: "cr", name: "Capital and reserving", short: "Reserving",
      line: "Estimate what the business will finally cost, and how much of each carrier’s capital it ties up.",
      owns: "Ultimate loss ratios by underwriting year, reserves for unreported claims (IBNR), reserve movements, and capital estimates.",
      numbers: "Ultimate loss ratio by underwriting year and class; IBNR; actual against expected claims; prior-year movements; capital used and return on it.",
      year: "Quarterly reserving cycle; year-end reserving and audit; Lloyd’s capital submissions in the autumn for the syndicates; reviews after large events.",
      need: [
        "Premium and earning patterns from FP&A that match the underwriting data.",
        "Early warning of large claims, changes in claims handling, or changes in mix.",
        "Context on rate change and terms, so the loss ratio picks for new years reflect them."
      ],
      give: [
        "Ultimate loss ratios that drive profit commission accruals.",
        "Explanations of every reserve movement: which year, which class, why.",
        "A view of which segments earn their capital."
      ],
      questions: [
        { q: "What moved the ultimate loss ratios this quarter, year by year?", good: "A walk from last quarter’s ultimates to this quarter’s, by underwriting year and class, with the reason for each move (claims experience, method change, large loss).", next: "How much of the movement was claims coming in different from expected, and how much changed assumptions?" },
        { q: "How do actual claims compare with what you expected for this quarter?", good: "An actual-versus-expected table by class, with the expectation set in advance.", next: "Where actual has run above expected for more than two quarters, why has the ultimate not moved?" },
        { q: "What loss ratio have you picked for the newest year, and how much of it rests on the plan?", good: "A pick built from prior years on-levelled for rate and trend, with how much weight the plan loss ratio still carries.", next: "When will actual experience take over from the plan figure?" }
      ],
      flags: [
        "Newest years held at plan loss ratio regardless of rate change.",
        "Releases on old years funding strengthening on recent ones every quarter.",
        "Different ultimates for the same year in reserving, FP&A and carrier reports."
      ],
      local: ["How profit commission accruals use reserving’s ultimates, and who signs them off.", "Whether our carriers’ reserving views differ from ours, and by how much."]
    },
    {
      id: "fpa", name: "FP&A", short: "FP&A",
      line: "Turn everyone else’s numbers into the MGA’s own plan, forecast and results.",
      owns: "The MGA’s budget, forecasts and management accounts: commission income, profit commission, costs, EBITDA and cash.",
      numbers: "Commission income by carrier and class; profit commission accrued and received; costs; EBITDA; cash; variance to plan.",
      year: "Monthly close and reporting; quarterly reforecasts; budget season in the autumn; year-end with audit.",
      need: [
        "Premium forecasts from underwriting that tie to the bordereaux.",
        "Ultimate loss ratios from reserving for profit commission.",
        "Carrier terms (commission, profit commission, sliding scales) kept current."
      ],
      give: [
        "The P&L effect of business decisions: a lost carrier, a new class, a change in commission.",
        "Reconciled numbers that every team and the owners can use.",
        "Early sight of cash timing, especially profit commission."
      ],
      questions: [
        { q: "What drives the variance to plan this month: volume, mix, commission rate or timing?", good: "A bridge from plan to actual with each effect sized, and timing items separated from real changes.", next: "Which of those effects carries into the full-year forecast?" },
        { q: "How much profit commission have we accrued, on which years, and when does it become cash?", good: "Accruals by carrier and year, the loss ratio each uses, and the expected payment dates in the agreements.", next: "How much would the accrual move if each year’s ultimate loss ratio rose by five points?" },
        { q: "If our largest carrier cut its line by a third, what would happen to next year’s EBITDA?", good: "A figure, with how much of the cost base is fixed and what could be cut.", next: "How long would it take to replace that capacity, and at what commission?" }
      ],
      flags: [
        "Profit commission accrued on immature years at plan loss ratios.",
        "Commission income growing faster than premium with no change in terms.",
        "Timing differences that never reverse."
      ],
      local: ["Our month-end timetable and who supplies each input.", "How carrier settlement statements are reconciled to our income."]
    },
    {
      id: "gov", name: "Underwriting governance", short: "Governance",
      line: "Make sure every risk is written within authority, recorded correctly and fair to customers, and that the carriers can see it.",
      owns: "Underwriting authorities, referrals, peer review, breach management, audits, data quality and conduct.",
      numbers: "Referrals; breaches and how quickly they are fixed; audit findings and their age; data quality scores; peer review coverage.",
      year: "Carrier and Lloyd’s audits; quarterly oversight committees; annual authority reviews; binder renewals.",
      need: [
        "Business plans that respect binder limits from the start.",
        "Financial data that ties to bordereaux, so breaches are found early.",
        "Support in explaining a breach’s financial effect to carriers."
      ],
      give: [
        "Early sight of authority problems that could cost a carrier relationship.",
        "Audit findings that affect data quality, and so every number downstream.",
        "The control picture carriers look at when deciding to renew."
      ],
      questions: [
        { q: "What breaches did we have this quarter, and what did they cost?", good: "Each breach with its cause, whether the carrier ratified it, the premium or exposure involved, and the fix.", next: "Are any repeats of earlier breaches, and why did the earlier fix not hold?" },
        { q: "Which audit findings are still open, and how old are they?", good: "A list by carrier with severity and age, and a named owner and date for each.", next: "Which of them would a carrier raise at renewal?" },
        { q: "How many risks were referred to carriers this year, and how many declined?", good: "Numbers by class and carrier with reasons for declines.", next: "Do the declines show we are writing near the edge of our authority?" }
      ],
      flags: [
        "No breaches reported at all: either perfect or not being found.",
        "Audit findings closed by re-dating them.",
        "Referrals rising in one class with no change to authority."
      ],
      local: ["Our authority matrix: who may bind what, by class and carrier.", "How breaches are logged and reported to carriers."]
    },
    {
      id: "clm", name: "Claims", short: "Claims",
      line: "Handle claims within the authority carriers give, often through third-party administrators.",
      owns: "Claims notification, handling, reserving of individual claims, settlement, and oversight of TPAs and adjusters.",
      numbers: "Paid and outstanding claims; large losses; time to acknowledge and settle; claims handling costs; leakage.",
      year: "Steady, with spikes after catastrophes or systemic events; claims audits by carriers.",
      need: [
        "Clear wordings and complete risk data so coverage is easy to confirm.",
        "Quick confirmation of carrier shares at inception.",
        "Recognition that early large-claim reserves are estimates."
      ],
      give: [
        "Early warning of large or unusual claims, before they hit the bordereaux.",
        "Context on case reserves: how settled each one is, and what could move it.",
        "Patterns from claims that should change pricing or wordings."
      ],
      questions: [
        { q: "What large claims are open, and how confident are the reserves?", good: "A list with case reserve, how it was set (adjuster’s estimate, legal advice), and the range of outcomes.", next: "Which could move by more than 50%, and in which direction?" },
        { q: "How quickly are claims reported to us, and has it changed?", good: "Average time from loss to notification by class, with a trend.", next: "If it has slowed, does reserving know?" },
        { q: "Where are claims costing more than the wording intended?", good: "Specific examples of coverage disputes, ex gratia payments or wording gaps, with costs.", next: "Has underwriting changed the wording since?" }
      ],
      flags: [
        "Case reserves that move only at settlement.",
        "A sudden fall in claims notified (could be a reporting delay).",
        "TPA reports late or inconsistent with our data."
      ],
      local: ["Which claims we handle, and which TPAs handle the rest.", "The claims authority each carrier gives us, and the threshold for referring."]
    },
    {
      id: "cap", name: "Capacity providers", short: "Carriers",
      line: "The company market and Lloyd’s syndicates whose capital carries the risk you write.",
      owns: "Their capital, appetite and terms. They grant the binders and decide each year whether to renew.",
      numbers: "Return on the capital the book uses; loss ratio by underwriting year; exposure against limits; quality and timeliness of data; audit results.",
      year: "Binder renewals; Lloyd’s business planning (spring to autumn); quarterly reviews; reinsurance renewals that change their own appetite.",
      need: [
        "Timely, accurate bordereaux and MI that match their own systems.",
        "Exposure data good enough for their models, capital and Lloyd’s returns.",
        "Evidence of underwriting discipline: price adequacy, authority kept, breaches fixed."
      ],
      give: [
        "Capacity, and the terms on which it is given.",
        "Their view of the book: ultimates, capital use, appetite changes.",
        "Early notice of changes in their strategy or reinsurance that will affect appetite."
      ],
      questions: [
        { q: "What does our book earn on the capital it uses, on your measures?", good: "A return figure by year and class, with how they allocate capital.", next: "What return would make you grow your line?" },
        { q: "Where do your numbers for our book differ from ours?", good: "Specific differences (premium, ultimates, exposure), with causes.", next: "Can we reconcile them before the next review?" },
        { q: "What is changing in your appetite or reinsurance for next year?", good: "Named changes in class appetite, limits or reinsurance, with timing.", next: "How will that change the share you take of our risks?" }
      ],
      flags: [
        "A carrier asking for more data or more audits without saying why.",
        "Appetite changes announced late in the renewal cycle.",
        "Profit commission disputes."
      ],
      local: ["Each carrier’s renewal date, line and main terms.", "Who owns each carrier relationship at the MGA."]
    },
    {
      id: "inv", name: "Investors and owners", short: "Investors",
      line: "The people who own or fund the MGA, and judge it on its own profit, growth and risk.",
      owns: "The MGA’s equity, its strategy, and decisions on acquisitions, new classes and management.",
      numbers: "Revenue and EBITDA; margin; growth in premium and commission; dependence on any one carrier; profit commission quality; cash conversion.",
      year: "Board meetings; budget approval; annual results; refinancing or sale processes.",
      need: [
        "A clear story linking premium, commission and profit commission to EBITDA.",
        "Honest risks: carrier concentration, class exposure, profit commission volatility.",
        "Forecasts that hold, or early warning when they will not."
      ],
      give: [
        "Strategic direction and appetite for growth.",
        "Capital for new classes or acquisitions.",
        "Scrutiny that sharpens the plan."
      ],
      questions: [
        { q: "How much of our EBITDA depends on profit commission, and how predictable is it?", good: "The share of EBITDA from profit commission, by carrier and year, with the range in a bad year.", next: "What would EBITDA look like with profit commission at zero?" },
        { q: "How concentrated is our income on one carrier or class?", good: "Shares by carrier and class, with the largest named and the contract terms.", next: "What is our plan if that carrier leaves?" },
        { q: "What growth is in the plan, and how much is rate?", good: "Premium growth split into rate, exposure and new business, with rate assumptions matching the market.", next: "What happens to the plan if the market softens another 10%?" }
      ],
      flags: [
        "Valuations built on premium growth in a softening market.",
        "Profit commission treated as recurring income.",
        "One carrier providing most of the capacity."
      ],
      local: ["Who sits on the board and what they focus on.", "How the owners measure the MGA: EBITDA, growth, cash, or something else."]
    }
  ];
})();
