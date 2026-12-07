/* Part 8. Governance and the carrier relationship: running the panel, the controls around the pen, regulation, financial crime, renewal and run-off. */
(() => {
  const SL = window.SLIP;
  const { use, chk, K } = SL;
  const { esc, fmt, stats, money, num, pct, table } = SL.kit;

  SL.part({ id: "8", label: "Part 8", title: "Governance and the carriers", sub: "Keeping the capacity: running a panel, the controls around the pen, regulation and financial crime, and renewal and run-off." });

  /* ---- 8.1: settling with each carrier ---- */
  const PANEL = [["Company market", 30], ["Syndicate A", 25], ["Syndicate B", 25], ["Consortium", 20]];
  const acct = (big) => PANEL.map(([n, s]) => { const p = 0.4 * s, c = p * 0.25, cl = ((12 + (big ? 20 : 0)) * s) / 100; return [n, s, p, c, cl, p - c - cl]; });
  SL.chapter({
    id: "run-panel", part: "8", num: "8.1", teams: ["CAP", "FP&A", "GOV"],
    title: "Running a panel of carriers",
    blurb: "Capacity structures, recording shares, allocating risks between facilities, settling with each carrier, and resilience to losing one.",
    lead: "With several carriers, every policy, premium and claim must be split correctly and settled carrier by carrier. This chapter covers how capacity can be structured, how shares are recorded and settled, how risks are allocated fairly, and how resilient a panel is.",
    gist: [
      "Carriers can be combined in several ways: separate binders, a panel sharing every risk, a lead with followers, or a consortium. Each shares risks and results differently.",
      "Shares are fixed for each policy at inception, and apply to every premium, claim and recovery on it, whatever changes later.",
      "Each carrier’s account is settled separately, and each is liable only for its own share. One carrier’s money never covers another’s.",
      "Where a risk could go to more than one facility, the MGA needs a fair, written allocation policy. A panel’s strength is what remains if its largest member leaves."
    ],
    aims: [
      "Compare the main capacity structures.",
      "Split a premium or claim between carriers by the shares at inception.",
      "Settle an account with each carrier, including a cash call.",
      "Test a panel’s resilience to losing a carrier."
    ],
    init: { lc: 0 },
    steps: [
      use("mga", "Capacity structures"),
      use("mgacarriers", "Recording carrier shares"),
      use("mgabook", "Allocation between carriers"),
      { h: "Settling with each carrier", say: "Each quarter the MGA settles an account with each carrier: its share of the premium, less commission, less its share of the claims paid. Here the quarter’s premium is **£40m**, commission 25%, and claims paid £12m, split by each policy’s shares.\n\nSee what one large claim does to the accounts.",
        ctl: [{ k: "lc", label: "This quarter", opts: ["Normal quarter", "A £20m claim"] }],
        scene: (v) => table(["Carrier (share)", "Premium less commission", "Claims", "Balance"], acct(v.lc).map(([n, s, p, c, cl, net]) => [`${n} (${s}%)`, money(p - c), money(-cl), [money(net), net < 0 ? "bad" : "good"]]), { cls: "compact" }),
        live: (v) => (v.lc ? "Every carrier now owes money: the MGA must make a **cash call** on each for its share of the claim, before or as it is paid." : "Every carrier is owed money: the MGA remits each one’s net premium with the bordereau."),
        ask: { q: "With the £20m claim, the consortium is slow to pay its share of the cash call. Can the MGA use the company market’s premium to pay the claim in full meanwhile?", opts: [
          ["Yes, and settle up when the consortium pays", "That makes the company market lend money to the consortium, which it never agreed to."],
          "No: each carrier pays only its own share",
          ["Yes, if the claim is urgent", "Urgency does not change whose money it is."]], a: 1,
          why: "Each carrier is liable only for its own share, so its money can only pay its own share. The client is paid as each carrier’s share arrives, unless the agreements provide a claims fund or advance arrangement for exactly this case. Chasing a slow carrier is the MGA’s job, and a slow payer is a sign to note at renewal." } },
      use("mga", "Resilience to the loss of a carrier"),
      use("distribution", "Bases of participation")
    ],
    numbers: [
      ["Shares by carrier", "Recorded for every policy at inception, and used for every premium, claim and recovery on it."],
      ["Carrier accounts", "Premium less commission less claims, settled with each carrier separately."],
      ["Capacity concentration", "The largest carrier’s share, and what would be left without it."],
      ["Commission by carrier", "Terms differ across a panel, so a change of shares changes the MGA’s income."]
    ],
    links: [
      ["CAP", "Each carrier sees only its share; only the MGA sees the whole picture."],
      ["FP&A", "Accounts for, reconciles and settles with each carrier."],
      ["GOV", "Allocation between facilities must be fair and documented."],
      ["EM", "A change of shares changes how fast each carrier’s limits fill."]
    ],
    qs: [
      { t: "fpa", q: "How do we reconcile premium, claims and cash with each carrier, and how often?", good: "A monthly reconciliation for each carrier, from bordereaux to the ledger to the bank, with differences listed and aged.", next: "What is the oldest unreconciled item with any carrier, and why?" },
      { t: "cap", q: "How would you react if another carrier on the panel left?", good: "Their appetite to take a bigger share, the limits that would bind, and the notice they would need.", next: "On what terms would you take a bigger share?" },
      { t: "gov", q: "How do we decide which facility a risk goes to when it could fit more than one?", good: "A written allocation policy, applied consistently and reviewed, with exceptions logged.", next: "When was the policy last checked against what actually happened?" }
    ],
    flags: [
      "Shares changed in the system on a different date from the agreement.",
      "Claims split on today’s shares instead of the shares at inception.",
      "One carrier’s money used to cover another’s share.",
      "No plan for losing the largest carrier."
    ],
    example: { when: "2023", title: "Capacity that was not there",
      text: "In 2023 it emerged that Vesttoo, an insurance technology company that arranged reinsurance backed by investors’ collateral, had supported its deals with fraudulent letters of credit. It filed for bankruptcy in August 2023. Insurers that had ceded risk to it, many of them fronting for MGA programmes, found that the collateral behind their reinsurance did not exist, and programmes built on it had to find new backing. An MGA should know who ultimately stands behind its capacity, and how that is checked.",
      src: "Bloomberg, August 2023" },
    checks: [chk("mga", 1),
      K("Panel change", "Syndicate B wants to cut its share of your panel from 25% to 15% when its binder renews mid-year. The company market will take the extra 10 points, but its Gulf of Mexico limits are nearly full.", "What do you need to check and change?",
        "Shares apply by inception date, so policies already written keep their old split; only risks starting after the change use the new one. Systems, bordereaux and reports must switch on the right date.\n\nCheck every limit the new shares touch: the company market’s Gulf scenario and country limits will fill faster with a bigger share, so the panel may hit its tightest limit sooner. Check the income effect, since carriers pay different commission. And make sure documents issued after the date show the right carriers and shares, and tell brokers if the security changes.",
        [["Syndicate B", "25% → 15%"], ["Company market", "+10 points"]])],
    local: ["The share each carrier holds in each binder, and when each changes.", "How and when each carrier’s account is settled."],
    work: ["Reconcile one carrier’s premium for last month from bordereau to bank.", "Work out what the panel could write if its largest carrier left tomorrow."]
  });

  /* ---- 8.2: referrals, breaches and audit findings ---- */
  const RB = [
    ["£8m line on a US warehouse", "Within authority", "Bind, and report it on the bordereau.", "good"],
    ["£12m line on the same warehouse", "Refer", "Above the £10m line limit. Bind only after the carrier agrees in writing.", "c2"],
    ["£5m line, excluded territory", "Outside authority", "Excluded by the binder, and possibly by sanctions. Decline; if it has been bound, it is a breach to report at once.", "bad"],
    ["£5m line, a class not in the binder", "Outside authority", "A new class needs an amended or new binder, not a referral.", "bad"],
    ["£5m line at 85% of technical price", "Refer", "Within the limits, but below the pricing basis the binder sets. Refer it, or price it up.", "c2"]
  ];
  const AF = [
    ["Twelve policies bound in an excluded territory", "High", "A breach of authority: the carrier is on risk it never agreed to.", "Report at once, stop, and agree with the carrier what happens to the policies."],
    ["Sanctions screening not repeated before claim payments", "High", "A possible criminal breach, not only a contractual one.", "Fix at once, re-screen recent payments, and report as the rules require."],
    ["Bordereaux 45 days late on average", "Medium", "The carrier cannot see its exposure or reconcile its cash on time.", "A dated plan, tracked monthly until fixed."],
    ["Rating workings missing for a tenth of policies", "Medium", "The price cannot be evidenced, so the carrier cannot check it against technical.", "Fix the process, and rebuild the workings where possible."],
    ["Two complaints missing from the log", "Low", "A record-keeping gap, but complaints are a conduct matter.", "Correct the log and check the process."]
  ];
  SL.chapter({
    id: "da-governance", part: "8", num: "8.2", teams: ["GOV", "CAP", "UW"],
    title: "Governance of delegated authority",
    blurb: "Becoming a coverholder, the scope of the authority, referrals and breaches, bordereaux and audits, and how findings are graded.",
    lead: "Carriers trust an MGA with their capital because of the controls around the pen. This chapter covers how authority is granted and limited, the difference between a referral and a breach, how carriers monitor and audit, and how audit findings are graded and closed.",
    gist: [
      "A Lloyd’s coverholder must be approved, sponsored by a Lloyd’s broker and supported by a managing agent, which stays responsible for what the coverholder does.",
      "The binding authority agreement sets the classes, territories, limits, rates and wordings. Inside it, the MGA binds; beyond its limits, a referral needs prior agreement; binding without it is a breach.",
      "Carriers know the book through bordereaux and test it by audit. Late or poor bordereaux damage trust as fast as poor results.",
      "Audit findings are graded, and must be closed on time. Repeated findings count for more than their grade."
    ],
    aims: [
      "Explain how a coverholder is approved, and who remains responsible.",
      "Tell a risk within authority from a referral and a breach.",
      "Explain how carriers monitor and audit an MGA.",
      "Respond to audit findings the way carriers expect."
    ],
    init: { rb: 0, af: 0 },
    steps: [
      use("delegated", "Approval as a coverholder"),
      use("delegated", "The scope of the authority"),
      { h: "Referrals and breaches", say: "Every risk falls into one of three places. **Within authority**, the MGA binds. **Referable**: the binder allows the carrier to approve it case by case, before binding. **Outside authority**: the MGA cannot bind it at all, and if it does, that is a **breach**.\n\nThis binder allows lines up to £10m on US property, at or above technical price. Try each risk.",
        ctl: [{ k: "rb", label: "Risk", opts: ["£8m line", "£12m line", "Excluded territory", "Class not covered", "Below technical"] }],
        scene: (v) => { const r = RB[v.rb]; return stats([["Decision", r[1], r[3]]]) + `<div class="k-card"><p class="eyebrow">${esc(r[0])}</p><p class="k-lead">${fmt(r[2])}</p></div>`; },
        ask: { q: "An underwriter binds a £12m line, above the £10m limit, meaning to ask the carrier the next day. The carrier agrees. Was there a breach?", opts: [
          ["No: the carrier agreed", "It agreed afterwards. Authority has to exist when the risk is bound."],
          "Yes, and it must be recorded and reported",
          ["Only if a claim arises before the carrier agrees", "The breach is in binding without authority, whatever happens next."]], a: 1,
          why: "Authority must be obtained before binding. The carrier’s later agreement puts the risk on a proper footing, but the breach still has to be logged and reported. Breaches found by the carrier’s auditors, instead of reported by the MGA, do far more damage to trust." } },
      use("delegated", "Monitoring the coverholder"),
      use("distribution", "Selection and oversight of a coverholder"),
      use("mgacarriers", "Reviews and audits"),
      { h: "Audit findings and their grading", say: "Auditors grade each finding by how much harm it could do: high, medium or low. The grade sets how fast it must be fixed and how closely the carrier follows it. Pick a finding.",
        ctl: [{ k: "af", label: "Finding", opts: ["Excluded territory", "Sanctions screening", "Late bordereaux", "Rating workings", "Complaints log"] }],
        scene: (v) => { const f = AF[v.af]; return stats([["Grade", f[1], f[1] === "High" ? "bad" : f[1] === "Medium" ? "c2" : ""]]) + `<div class="k-card"><p class="eyebrow">${esc(f[0])}</p><dl class="k-moves"><div><dt>Why it matters</dt><dd>${fmt(f[2])}</dd></div><div><dt>What the carrier expects</dt><dd>${fmt(f[3])}</dd></div></dl></div>`; },
        ask: { q: "An audit finds bordereaux late again: the same finding as last year, graded medium both times. How will the carrier see it?", opts: [
          ["As a medium finding, like last year", "The grade is the same; the meaning is not."],
          "As a control failure: the MGA did not fix what it said it would",
          ["As closed, if the bordereaux are now on time", "On time now does not answer why the fix took a year."]], a: 1,
          why: "A repeated finding says the MGA’s promises cannot be relied on, which matters more to a carrier than the finding itself. Close findings on time, with evidence, and say so before the next audit." } }
    ],
    numbers: [
      ["Breaches of authority", "Each logged, reported and closed. Repeats count most."],
      ["Audit findings", "Graded by severity, with dates to close, tracked to closure."],
      ["Bordereau timeliness and accuracy", "The basis of everything a carrier knows about your book."],
      ["Referrals", "How many, how quickly answered, and how many were outside what may be referred."]
    ],
    links: [
      ["GOV", "Owns the authority framework, referrals, breaches and audit responses."],
      ["CAP", "Approves the coverholder, sets its authority and audits it."],
      ["UW", "Works inside the authority every day, and refers what falls outside it."],
      ["FP&A", "Bordereaux and the data behind them are finance outputs too."]
    ],
    qs: [
      { t: "gov", q: "What did our last audits find, and how many findings repeated earlier ones?", good: "Findings by grade and carrier, with closure dates, and repeats picked out.", next: "What changed in the process for each repeat?" },
      { t: "gov", q: "How do underwriters know, as they bind, whether a risk is within authority?", good: "Limits built into the system: hard stops for exclusions, referral prompts for limits.", next: "How many risks were bound outside authority last year, despite the system?" },
      { t: "cap", q: "How does your oversight of us compare with your other coverholders?", good: "Where we sit on their risk-based scale, and why.", next: "What would earn us lighter oversight?" }
    ],
    flags: [
      "Breaches found by the carrier, not reported by the MGA.",
      "Audit findings that repeat year after year.",
      "Referrals agreed by phone with no written record.",
      "Bordereaux corrected after submission without telling the carrier."
    ],
    example: { when: "2019", title: "Oversight that follows the risk",
      text: "In 2019 Lloyd’s changed how coverholders are overseen. Instead of the same cycle of checks for every coverholder, managing agents were to direct their oversight according to risk: lighter for coverholders with strong controls and good data, closer for the rest. The change rewards evidence. An MGA’s data quality, audit record and speed in closing findings decide how closely it is watched, and how much its carriers spend doing it.",
      src: "Lloyd’s, a new approach to third-party oversight" },
    checks: [chk("delegated", 0), chk("delegated", 1), chk("distribution", 1)],
    local: ["Our binding authority agreements: limits, territories, classes and referral rules.", "Our breach log and audit tracker."],
    work: ["Read one binder’s scope of authority, and compare it with last month’s bordereau.", "List open audit findings and the date each is due to close."]
  });

  /* ---- 8.3 ---- */
  SL.chapter({
    id: "regulation-mga", part: "8", num: "8.3", teams: ["GOV", "ALL"],
    title: "Regulation and the MGA",
    blurb: "Why insurance is regulated, the PRA and the FCA, the FCA’s Principles, authorisation, Lloyd’s own supervision, EU business, the Senior Managers regime and fair value.",
    lead: "An MGA is regulated twice over: by the FCA as an authorised firm, and through its carriers, who answer to the PRA, the FCA and, at Lloyd’s, the Corporation. This chapter covers who regulates what, the principles behind the rules, personal accountability, and the fair value test that applies to every product.",
    gist: [
      "The PRA supervises the safety of firms that carry insurance risk. The FCA supervises conduct, and everything about firms that only arrange insurance, including most MGAs.",
      "The FCA’s Principles, including the Consumer Duty for retail business, apply alongside the detailed rules. The conditions for authorisation apply continuously.",
      "Lloyd’s also supervises its own market, through byelaws and its Principles for doing business. Since the UK left the EU, EU risks are written through Lloyd’s Europe and EU insurers.",
      "Under the Senior Managers regime, named people are accountable. Under product governance, carrier and MGA must both show that each product gives customers fair value."
    ],
    aims: [
      "Say which regulator oversees what, for carriers and for the MGA.",
      "Explain the FCA’s Principles and continuing authorisation.",
      "Describe Lloyd’s role as a supervisor, and how EU business is written.",
      "Explain personal accountability and the fair value test."
    ],
    steps: [
      use("regulation", "Why insurance is regulated"),
      use("regulation", "Dual regulation"),
      use("regulation", "The Principles for Businesses"),
      use("regulation", "Authorisation and supervision"),
      use("regulation", "The governance of Lloyd’s"),
      use("framework", "Lloyd’s as supervisor"),
      use("framework", "Regulation since withdrawal from the EU"),
      use("framework", "The Senior Managers and Certification Regime"),
      use("mgacarriers", "Fair value")
    ],
    numbers: [
      ["Fair value measures", "Claims paid as a share of premium, total commission in the chain, cancellations and complaints, product by product."],
      ["The MGA’s own resources", "As an FCA-authorised firm, enough capital and liquidity for its business, tested continuously."],
      ["Complaints and breaches", "Reported to the FCA and to carriers as the rules and the binders require."],
      ["Certification", "Annual fitness and propriety checks for everyone in a certified role."]
    ],
    links: [
      ["GOV", "Owns the regulatory framework, the responsibilities map and regulatory reporting."],
      ["CAP", "Carriers are manufacturers of each product; they check the MGA’s conduct as well as its results."],
      ["ALL", "The conduct rules apply to almost everyone, finance included."]
    ],
    qs: [
      { t: "gov", q: "Which senior manager is responsible for our delegated authority business, and which for finance?", good: "Named people, with statements of responsibilities that match what they actually do.", next: "When were those statements last checked against the organisation chart?" },
      { t: "gov", q: "How do we show that each product offers fair value?", good: "A yearly review of each product: claims ratio, total pay in the chain, cancellations, complaints and customer outcomes.", next: "Which product came closest to failing, and what did we change?" },
      { t: "cap", q: "What do you need from us to meet your own obligations as manufacturer?", good: "Specific data and confirmations on fair value, conduct and complaints, on a timetable.", next: "Where have other MGAs fallen short?" }
    ],
    flags: [
      "A product with a very low loss ratio and high commissions along the chain.",
      "Senior managers’ responsibilities that no longer match the organisation chart.",
      "Regulatory change that nobody in particular is tracking.",
      "Certified staff whose yearly fitness assessment is overdue."
    ],
    example: { when: "2024", title: "A loss ratio that was too good",
      text: "Guaranteed asset protection (GAP) insurance pays the difference between a car’s value and what is owed on it if it is written off. The FCA found that only 6% of GAP premium was paid out in claims, against 65% for motor insurance, and saw firms paying as much as 70% of the premium in commission to those selling it. In February 2024 GAP insurers agreed to pause sales. Several resumed from May 2024 with much lower commission. A superb loss ratio was the problem, not the comfort: every firm in the chain, an MGA included, must be able to show a product is worth what the customer pays.",
      src: "FCA press releases, February and May 2024" },
    checks: [chk("regulation", 0), chk("regulation", 1), chk("framework", 1), chk("law", 1)],
    local: ["Our FCA permissions, and the regulated activities we carry on.", "Our Senior Managers responsibilities map."],
    work: ["Read the fair value assessment for one product.", "Find who holds the senior manager function for finance."]
  });

  /* ---- 8.4 ---- */
  SL.chapter({
    id: "fin-crime", part: "8", num: "8.4", teams: ["GOV", "ALL"],
    title: "Sanctions, data and financial crime",
    blurb: "Sanctions and their overlapping regimes, data protection and breaches, money laundering and bribery: the controls where a breach can be a crime.",
    lead: "Some controls have nothing to do with underwriting judgement, and breaking them can be a crime for the firm and for individuals. This chapter covers sanctions, data protection, money laundering and bribery, and where each one bites in an MGA’s daily work.",
    gist: [
      "Sanctions prohibit dealing with designated countries, entities and people, including paying their claims. The UK, EU, US and UN regimes overlap, and US rules reach furthest.",
      "Personal data must be handled lawfully, kept no longer than needed, and breaches reported promptly, often within 72 hours.",
      "Insurance can launder money: a premium paid, then refunded to someone else. Suspicions must be reported, without tipping off the client.",
      "Bribery includes failing to prevent it: a firm is liable for its agents’ bribes unless it had adequate procedures."
    ],
    aims: [
      "Say when, and whom, to screen for sanctions.",
      "Explain the duties for personal data and data breaches.",
      "Spot a money laundering red flag, and say what to do.",
      "Explain the offence of failing to prevent bribery."
    ],
    steps: [
      use("controls", "Sanctions"),
      use("controls", "The sanctions regimes"),
      use("controls", "Data protection"),
      use("controls", "Data subjects’ rights and breaches"),
      use("controls", "Money laundering"),
      use("controls", "Bribery")
    ],
    numbers: [
      ["Screening results", "Matches found, false positives cleared, true matches escalated."],
      ["Data breaches", "Number, severity and time to notify; the regulator must often be told within 72 hours."],
      ["Suspicious activity reports", "Raised internally, and to the National Crime Agency where needed."],
      ["Training completion", "Everyone, every year: a regulator’s first question after a failure."]
    ],
    links: [
      ["GOV", "Owns the policies, the screening and the reporting."],
      ["CAP", "Carriers want evidence of the MGA’s controls, and are liable for breaches too."],
      ["ALL", "Everyone who handles a policy, a claim or a payment applies these controls."]
    ],
    qs: [
      { t: "gov", q: "When are clients, beneficiaries and payees screened against sanctions lists?", good: "At quote, binding, renewal and changes in cover, and again before every claim payment and refund.", next: "How quickly does a new designation reach our screening?" },
      { t: "gov", q: "What happens when a refund is asked for to a different account from the one that paid?", good: "It is stopped and checked as a possible money laundering red flag, and escalated to the reporting officer.", next: "How many of these did we see last year?" },
      { t: "clm", q: "Who checks sanctions before a claim is paid, and is the check repeated if payment is delayed?", good: "The claims team screens the payee and every intermediary at the point of payment, every time.", next: "What happens if a match appears after the claim was agreed?" }
    ],
    flags: [
      "Screening at inception only, not before claim payments and refunds.",
      "Refunds paid to third parties without checks.",
      "Personal data kept long after it is needed.",
      "Gifts and hospitality not recorded, especially with overseas partners."
    ],
    example: { when: "2022", title: "Sanctions enforced through insurance",
      text: "From 5 December 2022 the G7 countries, the EU and Australia allowed their insurers to cover seaborne Russian crude oil only if it had been sold at or below a price cap of $60 a barrel. London provides much of the world’s marine insurance, so the cap was enforced partly through insurers: cover required evidence, usually a signed attestation, that the oil was bought at or below the cap. Sanctions became a question for every policy, claim and payment, not only for the client’s name.",
      src: "UK Office of Financial Sanctions Implementation guidance, December 2022" },
    checks: [chk("controls", 0), chk("controls", 1)],
    local: ["Our sanctions screening points, and the tools we use.", "Who our money laundering reporting officer is."],
    work: ["Follow one claim payment and check each screening point.", "Read our retention schedule for claims files."]
  });

  /* ---- 8.5: run-off ---- */
  const RO = { cost: [0.5, 0.3, 0.2, 0.1], fee: [0.4, 0.25, 0.15, 0.1] };
  const roRows = (v) => {
    const fee = RO.fee.map((x) => (v.rt ? x : 0)), pc = [0, 0, v.dv ? 0.4 : 0.6, 0];
    const net = [0, 1, 2, 3].map((i) => fee[i] + pc[i] - RO.cost[i]);
    return { fee, pc, net, total: net.reduce((a, b) => a + b, 0) };
  };
  const yrs = (xs) => xs.map((x) => (Math.abs(x) < 0.0005 ? "–" : money(x)));
  SL.chapter({
    id: "renewal", part: "8", num: "8.5", teams: ["CAP", "FP&A", "ALL"],
    title: "Renewing capacity, and running off",
    blurb: "How capacity is renewed and grown, what happens when a binder ends, the economics of run-off, and the attributes of a sound MGA.",
    lead: "Every year the MGA has to earn its capacity again. This chapter covers what carriers weigh at renewal, what happens to policies and money when a binder ends, why run-off terms belong in the agreement from the start, and what makes an MGA worth backing.",
    gist: [
      "At renewal both sides review results, data, controls and whether their appetites still fit. Everything is open: commission, limits, classes and term.",
      "Capacity grows most securely by deepening a few committed relationships, on longer agreements, before adding carriers.",
      "Ending a binder stops new business, not the old: policies run off, and claims are handled and reported for years, without new commission.",
      "Run-off terms are easiest to agree at the start. An MGA is worth backing for its results by year and segment, its data, pay that moves with results, resilient capacity, and a record of turning business away."
    ],
    aims: [
      "Say what carriers weigh at renewal, and how to prepare.",
      "Explain what continues after a binder ends.",
      "Work out the cost of running off a binder, with and without a fee.",
      "Name the attributes that make an MGA worth backing."
    ],
    init: { rt: 0, dv: 0 },
    steps: [
      use("mgacarriers", "Renewing and growing capacity"),
      use("mgacarriers", "Termination and run-off"),
      { h: "Run-off economics", say: "When a binder ends, its policies **run off**: they stay on risk until they expire, and their claims are handled, reported and settled for years. The MGA earns no new commission on them, but the work goes on.\n\nOne of Syndicate B’s binders, writing £20m a year, ends on 31 December 2026. Compare the MGA’s income and costs from it over the next four years, with and without a run-off fee, and if the last year turns out worse than expected.",
        ctl: [{ k: "rt", label: "Run-off terms", opts: ["No fee", "Fee agreed"] }, { k: "dv", label: "The last year develops", opts: ["As expected", "5 points worse"] }],
        scene: (v) => { const r = roRows(v);
          return table(["£", "2027", "2028", "2029", "2030"], [
            ["Handling costs", ...yrs(RO.cost.map((x) => -x))],
            ["Run-off fee", ...yrs(r.fee)],
            ["Profit commission", ...yrs(r.pc)],
            { hot: true, cells: [["Net", "ink"], ...r.net.map((x) => [Math.abs(x) < 0.0005 ? "–" : money(x), x < -0.0005 ? "bad" : "good"])] }
          ], { cls: "compact" }) + stats([["Over four years", money(r.total), r.total < 0 ? "bad" : "good"]]); },
        live: (v) => { const r = roRows(v); return r.total < 0 ? `Running off the binder **costs** the MGA ${money(-r.total)} over four years: work with no income except the profit commission still due.` : `With a fee, run-off pays its way: **${money(r.total)}** over four years.`; },
        ask: { q: "When is the best time to agree who pays for run-off?", opts: [
          ["When notice is given", "By then the carrier has decided to leave, and the MGA has little to bargain with."],
          "When the binder is first signed",
          ["When the last claim is settled", "By then the costs have been incurred."]], a: 1,
          why: "At the start both sides want the deal and run-off is a distant possibility, so terms are easiest to agree: who handles the claims, for how long, for what fee, and how profit commission is settled on the remaining years. Put them in the binder, not in the exit negotiation." } },
      use("mgacarriers", "The attributes of a sound MGA", { say: "Everything in this course comes down to a few attributes that a carrier can test. The value of an MGA does not lie in the volume of premium it writes." })
    ],
    numbers: [
      ["Capacity renewed and requested", "By carrier and class, with the terms that changed."],
      ["Results on each carrier’s own years", "Each carrier judges you on the years it was on."],
      ["Run-off costs and fees", "What it costs to service policies after a binder ends, and who pays."],
      ["Profit commission still to come", "On years written under ended binders, with deficits carried forward."]
    ],
    links: [
      ["CAP", "Decides on renewal, terms and run-off arrangements."],
      ["FP&A", "Builds the numbers in the renewal pack, and the run-off forecast."],
      ["ALL", "Every team’s record, from data to audits, ends up in the renewal pack."]
    ],
    qs: [
      { t: "cap", q: "What would you need to see to renew on the same terms, and what would earn better ones?", good: "Specific results, data and controls, with the numbers they will use.", next: "When does your own renewal review start, and who decides?" },
      { t: "fpa", q: "What would it cost us to run off each binder if it ended this year?", good: "An estimate for each binder, with any agreed fees and the profit commission still due.", next: "Which binder has no run-off terms at all?" },
      { t: "cap", q: "How long would you commit to, and with what break clauses?", good: "A term, with breaks tied to defined events such as results below a threshold or a change of control.", next: "What would you want in return for a longer term?" }
    ],
    flags: [
      "Renewal talks starting a few weeks before expiry.",
      "A binder with no run-off terms.",
      "Results shown for the whole book, not for each carrier’s own years.",
      "Capacity renewed with no review of what the carrier now needs."
    ],
    example: { when: "2001", title: "Capacity that ended overnight",
      text: "In June 2001 Independent Insurance, a UK insurer that wrote much of its business through brokers, went into provisional liquidation. The provisional liquidators found £62m of claims that had never been entered in its accounting systems, and the shortfall was estimated at £110m–250m. Brokers and agents writing on its paper had to re-place their clients’ cover at short notice. Three of its executives were later jailed for conspiracy to defraud. Capacity can end overnight, for reasons the producer cannot see: a plan for replacing a carrier and running off its policies is part of the business, not an afterthought.",
      src: "PwC (provisional liquidators); Insurance Journal, October 2007" },
    checks: [chk("mgacarriers", 1),
      K("Renewal pack", "Your largest carrier’s binder renews in three months. Its years have run at 58%, 71% and 62% against a plan of 60%, and bordereaux were late twice this year.", "What would you put in the renewal pack?",
        "Results by underwriting year and segment for this carrier’s own years, with the 71% year explained: what drove it, whether it was a one-off such as a large loss or a catastrophe, and what was done about it. Rate change and price adequacy by segment, to show where the book is heading.\n\nThe late bordereaux, owned plainly, with the fix and evidence that it has worked; audit findings closed. Next year’s plan built from the expiring book, with the capacity requested and why. Carriers renew on trust as much as on results.",
        [["Its three years", "58%, 71%, 62%"], ["Plan", "60%"], ["Late bordereaux", "2"]])],
    local: ["When each binder renews, and its notice periods.", "The run-off terms in each binder."],
    work: ["Outline next year’s renewal pack for one carrier.", "Estimate the cost of running off one binder."]
  });
})();
