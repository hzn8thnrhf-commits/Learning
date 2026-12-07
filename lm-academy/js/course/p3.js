/* Part 3. Exposure management: talking to the exposure team. */
(() => {
  const SL = window.SLIP;
  const { use, chk, K } = SL;
  const { esc, fmt, plot, bars, cols, stats, money, num, pct, table } = SL.kit;

  SL.part({ id: "3", label: "Part 3", title: "Exposure management", sub: "Talking to the exposure team: how one event can hit many risks, what the catastrophe models say, and the limits that follow." });

  /* ---- 3.1 ---- */
  const HIDE = [
    ["Property", "Many risks in one hurricane or earthquake zone, and the same zones again through treaty and retro."],
    ["Engineering and energy", "Platforms in one stretch of the Gulf of Mexico; several plants on one industrial site."],
    ["Marine", "Cargo sitting in one port or warehouse at the same time; ships in one war zone."],
    ["Aerospace", "Aircraft at one airport or in one country; a defect common to one aircraft type or one component."],
    ["Political, violence and credit", "One government’s actions, one buyer or borrower on many policies, one sector in a recession."],
    ["Specialty", "One pandemic cancelling many events; one software or cloud provider failing for many cyber clients; one supplier in many recalls."],
    ["Alternative risk transfer", "A parametric hurricane cover paying in the same storm as the property book; covers on several clients’ past reserves hit by the same claims inflation; several deals relying on one counterparty’s collateral."]
  ];
  SL.chapter({
    id: "accumulate", part: "3", num: "3.1", teams: ["EM", "UW", "GOV"],
    title: "Accumulation and aggregates",
    blurb: "How one event can hit many risks, where accumulation hides in each class, and the limits that control it.",
    lead: "Pricing asks whether a risk is worth writing. Exposure management asks what the whole book would lose if one event hit many risks at once. This chapter shows where those accumulations hide and how they are limited.",
    gist: [
      "Accumulation is what the book could lose from one event. Pricing each risk well does nothing to control it.",
      "It hides in different places in each family: zones for property, ports for cargo, countries for political risk and credit, common technology for cyber.",
      "The simplest control is an aggregate limit: total exposure in a zone or country against a maximum. Limits are derived from the appetite, not picked.",
      "A clash is one event hitting several classes. Each class can be inside its own limit while the total is not."
    ],
    aims: [
      "Explain why accumulation is a separate question from pricing.",
      "Say where accumulation arises in each family of classes.",
      "Track an aggregate against its limit, and explain where the limit comes from.",
      "Spot a clash between classes."
    ],
    init: { hf: 0 },
    steps: [
      use("exposure", "Accumulation"),
      { h: "Where accumulation hides", say: "Natural catastrophe is the obvious source, but every family has its own way of putting many risks in front of one event. Pick a family.\n\nThe less obvious ones matter most to finance, because they are the least likely to be in a model.",
        ctl: [{ k: "hf", label: "Family", opts: HIDE.map((h) => h[0]) }],
        scene: (v) => `<div class="k-card"><p class="eyebrow">${esc(HIDE[v.hf][0])}</p><p class="k-lead">${fmt(HIDE[v.hf][1])}</p></div>`,
        ask: { q: "A cyber book has 2,000 clients in thirty countries and many sectors. What could still make many of them claim at once?", opts: [
          ["A recession in one country", "That would hit a credit book, but rarely causes cyber claims across thirty countries."],
          "A failure at a software or cloud provider they all use",
          ["A hurricane", "Physical damage is not the main cyber accumulation."],
          ["Nothing: they are spread across countries and sectors", "Spread by country and sector does not help if they share the same technology."]], a: 1,
          why: "Cyber risks are connected through shared technology. One provider’s outage or one widely used piece of software can produce claims everywhere at once." } },
      use("exposure", "Aggregate limits"),
      use("appetite", "Where a limit comes from"),
      use("exposure", "Clash and non-modelled perils"),
      use("exposure", "The means of control")
    ],
    numbers: [
      ["Aggregate utilisation", "Exposure in a zone or country ÷ its limit. The closer to 100%, the less room for new business there."],
      ["Modelled and scenario losses", "Rise with accumulation, even when premium does not."],
      ["Reinsurance cost", "Carriers buy catastrophe cover for their accumulations; more accumulation, more cost."],
      ["Capital", "Catastrophe and systemic accumulations drive much of the capital a book uses."]
    ],
    links: [
      ["EM", "Owns the measurement of accumulations and the scenarios."],
      ["UW", "Must check the aggregate before binding in a full zone."],
      ["GOV", "Breaching an aggregate limit is a breach of authority."],
      ["CAP", "Each carrier has its own limits; on a panel the tightest one binds."]
    ],
    qs: [
      { t: "em", q: "Which zones or countries are closest to their limits, and when will they be full?", good: "A ranked list with utilisation today and projected at the next renewal peak.", next: "What happens to new business in those zones once they are full?" },
      { t: "em", q: "Where could one event hit several of our classes at once?", good: "Named clashes, such as a Gulf windstorm across property, energy and marine, or a port explosion across cargo and property, with a combined figure.", next: "Is that combined figure reported to the carriers, and against which limit?" },
      { t: "uw", q: "How do you know the aggregate before you bind?", good: "The system shows the zone’s current utilisation at quote, and refers or blocks risks that would breach it.", next: "How often is that figure out of date because bordereaux arrive late?" }
    ],
    flags: [
      "Aggregates calculated from bordereaux that are months old.",
      "Each class inside its own limit, with no combined view.",
      "Exposure data with locations missing or given only to town level.",
      "Limits raised to fit new business rather than derived from the appetite."
    ],
    example: { when: "2015", title: "A port full of cargo",
      text: "On 12 August 2015 explosions at a chemical warehouse in the port of Tianjin destroyed thousands of new cars and containers awaiting shipment, and damaged buildings nearby. Swiss Re estimated the insured loss at $2.5bn–3.5bn, with cars the largest part. Months later the value of the goods in some containers was still unknown.",
      src: "Swiss Re estimate, reported by Artemis, March 2016" },
    checks: [chk("statistics", 1), chk("exposure", 1)],
    local: ["Our aggregate limits by zone and country, and who sets them.", "How non-modelled classes are controlled."],
    work: ["Find the largest non-modelled accumulation in the book.", "Ask exposure management which scenario links the most classes."]
  });

  /* ---- 3.2: model outputs ---- */
  const ELT = [["Gulf hurricane, category 3", 0.1, 8], ["Gulf hurricane, category 4", 0.04, 25], ["Gulf hurricane, category 5", 0.01, 70], ["Florida hurricane", 0.06, 15], ["California earthquake", 0.008, 60], ["European windstorm", 0.05, 6]];
  const elt = (v) => ELT.map(([n, r, l], j) => [n, j === 2 ? v.c5 / 1000 : r, l]);
  const aal = (v) => elt(v).reduce((a, [, r, l]) => a + r * l, 0);
  /* ten simulated years: the losses from each event in the year */
  const YRS = [[3], [12, 4], [], [5, 5, 6], [30], [2], [8, 7, 9, 4], [], [15], [4, 3]];
  const oep = YRS.map((y) => (y.length ? Math.max(...y) : 0)), aep = YRS.map((y) => y.reduce((a, b) => a + b, 0));
  const second = (xs) => [...xs].sort((a, b) => b - a)[1];
  /* the panel’s 1-in-200 Gulf windstorm loss on the old and new model versions (£m), and each carrier’s share and limit */
  const PANEL = [90, 108];
  const MV = [["Company market", 0.3, 60], ["Syndicate A", 0.7 / 3, 30], ["Syndicate B", 0.7 / 3, 26], ["Consortium", 0.7 / 3, 35]];
  SL.chapter({
    id: "cat-models", part: "3", num: "3.2", teams: ["EM", "C&R", "CAP"],
    title: "Catastrophe models and what their outputs mean",
    blurb: "Event loss tables, average annual loss, occurrence and aggregate return periods, tail measures, model change and data quality.",
    lead: "Exposure management speaks in model outputs: AAL, OEP, AEP, the 1-in-200 and TVaR. This chapter shows what each one is, where it comes from, and which decision it drives.",
    gist: [
      "A catastrophe model simulates many thousands of possible years of events against the book’s actual exposure, and reports the losses.",
      "The **average annual loss** (AAL) is the expected cost of catastrophes in a year: it belongs in the price. The **exceedance probability curve** gives the loss at each return period: it drives limits, reinsurance and capital.",
      "**Occurrence** figures (OEP) look at the largest single event in a year; **aggregate** figures (AEP) at the year’s total. Per-event reinsurance follows the first; annual limits and capital the second.",
      "Beyond the 1-in-200, **tail value at risk** averages the losses past that point. A new model version, or poor exposure data, can move every figure with no change in the book."
    ],
    aims: [
      "Read an event loss table and work out the average annual loss.",
      "Read a return-period loss, on an occurrence and an aggregate basis.",
      "Explain value at risk and tail value at risk at 1-in-200.",
      "Ask the right questions when a model change moves the numbers."
    ],
    init: { c5: 10, ov: 0, tail: 0, mv: 0 },
    steps: [
      use("exposure", "The catastrophe model"),
      { h: "The event loss table", say: "Underneath every model output is an **event loss table**: each possible event, how often it is expected (its annual rate), and what it would cost this book. A real table has thousands of rows; this one has six.\n\nThe **average annual loss** is the sum of rate × loss across every event: the cost of catastrophes in an average year. It is the catastrophe load the technical price must carry. Change how often the worst hurricane is expected.",
        ctl: [{ k: "c5", label: "Category 5 hurricanes: one every…", min: 5, max: 30, step: 1, fmt: (x) => `${Math.round(1000 / x)} years` }],
        scene: (v) => { const rows = elt(v), a = aal(v);
          return bars(rows.map(([n, r, l], j) => ({ label: n, right: `${money(r * l)} a year`, segs: [[r * l, j === 2 ? "c2" : "c1"]] })), { max: 2.2 }) + stats([["Average annual loss", money(a)], ["Category 5 share", pct((rows[2][1] * rows[2][2]) / a * 100)]]); },
        live: (v) => `A category 5 storm once every **${Math.round(1000 / v.c5)} years** costs £70m when it comes, but only **${money(v.c5 / 1000 * 70)}** a year on average. Rare events move the average little; they move the tail a great deal.`,
        goal: { say: "Find how often the category 5 storm must come for it to add more to the average than the frequent category 3.", test: (v) => (v.c5 / 1000) * 70 > 0.8, done: "About once in 87 years or more often. A rare, severe event can matter more than a frequent, modest one, even in the average." } },
      use("exposure", "The exceedance probability curve"),
      { h: "One event or the whole year", say: "The curve can be read two ways. The **occurrence** curve (OEP) ranks each simulated year by its **largest single event**. The **aggregate** curve (AEP) ranks it by the **total** of all its events. The aggregate figure is never smaller.\n\nThe chart shows ten simulated years for one book. Switch between the two views and watch year 7: four storms, none of them large.",
        ctl: [{ k: "ov", label: "Rank years by", opts: ["Largest event (OEP)", "Year’s total (AEP)"] }],
        scene: (v) => cols({ title: "Ten simulated years", max: 32, bars: YRS.map((y, i) => ({ label: `Y${i + 1}`, hot: i === 6, top: money(v.ov ? aep[i] : oep[i]), segs: v.ov ? [[oep[i], "c1"], [aep[i] - oep[i], "c2"]] : [[oep[i], "c1"]] })), legend: v.ov ? [["c1", "Largest event"], ["c2", "Other events"]] : [["c1", "Largest event"]] }),
        live: (v) => `Second-worst year, about **1-in-5** in this sample: ${v.ov ? `**${money(second(aep))}**, from year 7’s four storms` : `**${money(second(oep))}**, from year 9’s single storm`}.`,
        ask: { q: "A carrier buys catastrophe reinsurance that pays each event’s loss above £10m. In which year does it keep the most loss itself?", opts: ["Year 5: one £30m storm", "Year 7: four storms of £4m–9m", "Year 9: one £15m storm"], a: 1,
          why: "Each of year 7’s storms is below the £10m retention, so the carrier keeps all £28m. In year 5 it keeps £10m and recovers £20m. Per-event cover protects against the occurrence curve, not the aggregate one." } },
      use("capital", "Reading a return period"),
      { h: "Beyond the 1-in-200", say: "Capital standards at Lloyd’s and under Solvency UK are set at the **1-in-200** one-year loss: the 99.5th percentile, called **value at risk** (VaR). VaR says nothing about how bad things are beyond that point.\n\n**Tail value at risk** (TVaR) is the average of all the losses worse than the 1-in-200. Two books can share a VaR and have very different tails. Switch between them.",
        ctl: [{ k: "tail", label: "Tail", opts: ["Thin", "Fat"] }],
        scene: (v) => { const thin = [[100, 60], [200, 100], [500, 118], [1000, 125]], fat = [[100, 55], [200, 100], [500, 150], [1000, 190]], t = v.tail ? fat : thin;
          return plot({ title: "Loss by return period", h: 200, x: { min: 100, max: 1000, log: true, ticks: [100, 200, 500, 1000], fmt: (x) => `1-in-${x}`, title: "Return period (years)" }, y: { min: 0, max: 200, ticks: [0, 50, 100, 150, 200], fmt: (x) => `£${x}m` },
            series: [{ pts: thin, tone: v.tail ? "ink" : "c1", dash: !!v.tail }, { pts: fat, tone: v.tail ? "c2" : "ink", dash: !v.tail }], refs: [{ x: 200, label: "VaR", left: false }], dots: [{ x: 200, y: 100, label: "£100m" }] }) +
            stats([["VaR, 1-in-200", "£100m"], ["TVaR, 1-in-200", v.tail ? "about £155m" : "about £115m", v.tail ? "bad" : "c1"]]); },
        ask: { q: "Two books have the same 1-in-200 loss. Which needs more capital on a TVaR measure?", opts: ["The one with the thin tail", "The one with the fat tail", "They need the same"], a: 1,
          why: "TVaR averages everything beyond the 1-in-200, so the book whose losses keep growing past that point needs more. Rating agencies and many internal capital views look at the tail for this reason." } },
      { h: "When the model changes", say: "Model vendors release new versions as science and claims data improve. A new version can move the 1-in-200 by double digits overnight, with **no change in the book**. Limits set on the old numbers are suddenly fuller, reinsurance looks thinner and capital rises.\n\nSwitch to the new version and see each carrier’s share of the 1-in-200 Gulf windstorm against its limit.",
        ctl: [{ k: "mv", label: "Model version", opts: ["Old", "New"] }],
        scene: (v) => stats([["Panel’s 1-in-200 loss", money(PANEL[v.mv])], ["Change", v.mv ? "+20%" : "–", v.mv ? "bad" : ""]]) +
          bars(MV.map(([n, sh, lim]) => { const x = PANEL[v.mv] * sh, u = x / lim; return { label: `${n}, ${pct(sh * 100)}`, right: `${money(x)} of ${money(lim)}: ${pct(u * 100)}`, segs: [[x, u >= 0.95 ? "bad" : u >= 0.85 ? "c2" : "c1"], [Math.max(0, lim - x), "idle"]] }; }), { max: 62, legend: [["c1", "Modelled loss"], ["c2", "Over 85% of limit"], ["bad", "Over 95%"], ["idle", "Headroom"]] }),
        live: (v) => (v.mv ? "Nothing was written, yet every carrier is a fifth fuller. Syndicate B, with the smallest limit for its share, is almost full." : "On the old version, the fullest carrier is at 81%: room to grow in the Gulf."),
        goal: { say: "Switch to the new version and find the carrier closest to its limit.", test: (v) => v.mv === 1, done: "Syndicate B, at 97%. The panel has almost no room left in the Gulf, though nothing was written: every carrier takes a share of every risk, so Syndicate B’s limit now stops everyone. Before accepting the new figures, ask what changed in the model, and whether the carriers have adopted the same version." } },
      use("exposure", "Data quality")
    ],
    numbers: [
      ["Average annual loss", "The catastrophe load in the technical price and the plan loss ratio."],
      ["1-in-100, 1-in-200 and 1-in-250 losses", "Drive aggregate limits, scenario usage, reinsurance buying and capital."],
      ["Capital", "Set at 1-in-200 over one year at Lloyd’s and under Solvency UK; TVaR measures look further into the tail."],
      ["Reinsurance cost", "Priced on the reinsurer’s own view of the same curve."]
    ],
    links: [
      ["C&R", "Capital models take the curve as an input; reserving uses the event losses after a catastrophe."],
      ["CAP", "Carriers set limits and buy reinsurance on their own models, which may differ from ours."],
      ["UW", "The AAL is the catastrophe load in the price."]
    ],
    qs: [
      { t: "em", q: "Which model and version do we use for each peril, and what changed in the last update?", good: "Model and version by peril and region, the date of the last change, and a walk of the 1-in-100 and 1-in-250 from old to new.", next: "Do our carriers use the same versions, and how far apart are our numbers and theirs?" },
      { t: "em", q: "What are our 1-in-100 and 1-in-250 for the main perils, on an occurrence and an aggregate basis?", good: "Both bases, gross and net, by carrier, with the date of the exposure data used.", next: "How have they moved in the last four quarters, and why?" },
      { t: "cr", q: "How does the catastrophe load in our plan compare with the modelled AAL?", good: "At or above the AAL, plus an allowance for perils the model does not cover, with any gap explained.", next: "Which classes have no modelled load at all, and what is assumed instead?" }
    ],
    flags: [
      "Modelled losses moving with no explanation of whether exposure, data or the model changed.",
      "Exposure data with missing locations or construction details, so the model has to guess.",
      "A plan catastrophe load below the modelled AAL.",
      "Only occurrence figures reported for a book exposed to many medium-sized events."
    ],
    example: { when: "2017", title: "Three hurricanes in a month",
      text: "Hurricanes Harvey, Irma and Maria struck within about a month in August and September 2017. Swiss Re put their combined insured losses at about $92bn, in a year of record insured catastrophe losses. Carriers protected only per event kept a retention on every storm, so the season’s total, not its largest storm, decided their results. In the collateralised reinsurance market, funds held against the losses stayed locked up for years while the claims developed, which reduced the capital available for the next year’s cover.",
      src: "Swiss Re, sigma 1/2018" },
    checks: [chk("exposure", 0), chk("capital", 1)],
    local: ["Which classes are modelled, and with which model versions.", "Whether our carriers use our modelled numbers or run their own."],
    work: ["Ask for last quarter’s walk of the 1-in-250.", "Ask exposure management for the AAL by class and compare it with the catastrophe load in the plan."]
  });

  /* ---- 3.3: projecting scenario usage ---- */
  const use3 = (g) => 84 * (1 + 0.5 * g / 100);
  SL.chapter({
    id: "scenarios", part: "3", num: "3.3", teams: ["EM", "GOV", "CAP"],
    title: "Disaster scenarios and limits across a panel",
    blurb: "Lloyd’s and carriers’ disaster scenarios, gross and net, the limit that binds a panel, and projecting usage through the year.",
    lead: "A model gives a curve; a disaster scenario gives one number for one named event. Carriers set limits on those numbers, and on a panel the tightest limit decides how much the MGA can write.",
    gist: [
      "A disaster scenario is one defined event, such as a Gulf of Mexico windstorm, costed across every class it would touch. Lloyd’s prescribes a set; carriers add their own.",
      "Each carrier limits its share of each scenario, gross and net of its reinsurance. Boards usually set their tolerance on the net figure.",
      "On a panel every carrier takes a share of every risk, so the carrier whose limit fills first stops the whole panel.",
      "Usage must be projected, not only measured: renewals cluster on a few dates, so today’s figure understates the peak. Amber and red triggers below the limit buy time to act."
    ],
    aims: [
      "Explain how a disaster scenario is built and used.",
      "Work out gross and net scenario losses against a tolerance.",
      "Find which carrier’s limit binds a panel.",
      "Project scenario usage to the next renewal peak and set early warnings."
    ],
    init: { g: 10 },
    steps: [
      use("underwriting", "Realistic disaster scenarios"),
      use("exposure", "Gross and net exposure"),
      use("mgabook", "Carriers’ limits on a panel"),
      use("mgabook", "Accumulation and capacity structure"),
      { h: "Projecting usage", say: "Scenario usage measured today is not the number that matters. Offshore energy and Gulf property renew heavily on 1 June, just before the hurricane season, so usage jumps then.\n\nIt is March. The Gulf windstorm uses **84%** of Syndicate B’s limit. The June renewals are half of the exposure in force. Set how much more exposure underwriting plans to renew in June.",
        ctl: [{ k: "g", label: "Growth in exposure at the June renewals", min: 0, max: 40, step: 1, fmt: (x) => `+${x}%` }],
        scene: (v) => { const u = use3(v.g), pts = [[1, 81], [2, 82.5], [3, 84], [4, 84], [5, 84], [6, u], [7, u], [8, u], [9, u], [10, u], [11, u], [12, u]];
          return plot({ title: "Scenario usage through the year", h: 200, x: { min: 1, max: 12, ticks: [1, 3, 6, 9, 12], labels: ["Jan", "Mar", "Jun", "Sep", "Dec"] }, y: { min: 60, max: 110, ticks: [60, 70, 80, 90, 100, 110], fmt: (x) => x + "%" },
            bands: [{ from: 90, to: 100, tone: "c2", label: "Amber" }, { from: 100, to: 110, tone: "bad", label: "Over the limit" }],
            series: [{ pts: pts.slice(0, 3), tone: "c1" }, { pts: pts.slice(2), tone: u >= 100 ? "bad" : "c1", dash: true }], dots: [{ x: 3, y: 84, label: "Today, 84%" }, { x: 6, y: Math.min(u, 109), label: `${num(u, 1)}%`, left: true }] }); },
        live: (v) => { const u = use3(v.g); return u >= 100 ? `June would take usage to **${num(u, 1)}%**: over Syndicate B’s limit. Binding those renewals would breach the binder, and on a panel that stops every carrier, not just Syndicate B.` : u >= 90 ? `June would take usage to **${num(u, 1)}%**: amber. Someone must own a plan before June, not after.` : `June takes usage to **${num(u, 1)}%**: inside the amber trigger.`; },
        goal: { say: "Find the most growth you can plan for June and stay below the 90% amber trigger.", test: (v) => use3(v.g) < 90 && use3(v.g + 1) >= 90, done: "About 14%. More than that needs a decision before June: a higher limit, reinsurance, or less growth in the Gulf." } },
      use("appetite", "Early warning")
    ],
    numbers: [
      ["Scenario losses", "Gross and net, by carrier, against each carrier’s limit."],
      ["Utilisation", "Scenario loss ÷ limit. The highest carrier’s figure limits the whole panel."],
      ["Premium in exposed zones", "Capped in practice by the tightest scenario limit, whatever the plan says."],
      ["Reinsurance", "Each carrier’s net scenario loss depends on its catastrophe cover."]
    ],
    links: [
      ["EM", "Runs the scenarios on our exposure data, carrier by carrier."],
      ["GOV", "Scenario limits and triggers sit in each binder; breaches must be reported."],
      ["CAP", "Carriers add our scenario losses to the rest of their book for the same event."],
      ["FP&A", "Plans for exposed classes must fit inside the scenario headroom."]
    ],
    qs: [
      { t: "em", q: "What is our share of each carrier’s main scenario losses, and how close is each to its limit?", good: "A table by carrier and scenario, gross and net, with utilisation now and at the projected peak.", next: "Which carrier fills first, and in which month?" },
      { t: "cap", q: "How do you combine our scenario losses with the rest of your book?", good: "They run our exposure data through their own model and add it to their other business for the same scenarios.", next: "If your figure for our book differs from ours, which one sets our limit?" },
      { t: "gov", q: "What happens when a scenario trigger turns amber?", good: "A named owner, a deadline for a plan, and options such as stopping new business in the zone, buying reinsurance or asking for a higher limit.", next: "When did that last happen, and how long did it take to resolve?" }
    ],
    flags: [
      "Scenario usage measured but never projected to the renewal peaks.",
      "Our figure and a carrier’s for the same scenario far apart, with nobody reconciling them.",
      "Amber triggers crossed repeatedly with no action recorded.",
      "The panel’s binding carrier discovered only when its limit is hit."
    ],
    example: { when: "2024", title: "A scenario that happened",
      text: "On 26 March 2024 the container ship Dali lost power and struck the Francis Scott Key Bridge in Baltimore, which collapsed. One event reached hull, cargo, the shipowner’s liabilities, the bridge’s own cover and business interruption around the port. Early estimates of the insured loss ranged from $1.5bn to $4bn, enough to make it the largest marine insurance loss on record. It is the kind of event a marine disaster scenario is built to capture: one ship, many classes.",
      src: "S&P Global Ratings and The Insurer, 2024" },
    checks: [chk("appetite", 0),
      K("Projection", "It is March. The Gulf windstorm scenario uses 80% of Syndicate B’s limit. Underwriting plans to renew the June offshore energy book with 20% more exposure; the June renewals are about half of the exposure in force.", "Will the limit hold, and what would you do now?",
        "Usage after June would be about 80% × (1 + 0.5 × 20%) = 88%. Within the limit, but past most amber triggers, with the whole hurricane season ahead and no room for new business.\n\nAct before June. On a panel the shares are fixed, so you cannot simply move the Gulf risks to another carrier. The options are to ask Syndicate B for a higher limit or for its reinsurance to be extended, to limit growth in the Gulf, or to change the panel’s shares at the next renewal. Check the other carriers’ figures too: whoever is closest to full binds the panel.",
        [["Usage today", "80%"], ["June growth", "+20%"], ["June share of exposure", "50%"]])],
    local: ["Each carrier’s scenario limits for our business, and its early warning levels.", "Who receives the scenario report, and how often."],
    work: ["Find the limit closest to being breached today.", "Project one scenario’s usage to the next renewal peak, carrier by carrier."]
  });
})();
