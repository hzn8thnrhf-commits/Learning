/* Part 5. Claims and reserving: talking to claims, reserving and the carriers about what losses will cost. */
(() => {
  const SL = window.SLIP;
  const { use, chk, K } = SL;
  const { esc, fmt, plot, bars, cols, stats, money, num, pct, signed, table, ladder } = SL.kit;

  SL.part({ id: "5", label: "Part 5", title: "Claims and reserving", sub: "Talking to claims and reserving: how a claim is handled under delegated authority, how unpaid claims are estimated, and which year a loss belongs to." });

  /* ---- 5.1: claims authority ---- */
  const CS = [10, 40, 120, 400, 1500];
  const tier = (k) => (k <= 50 ? 0 : k <= 1000 ? 1 : 2);
  const kmoney = (k) => (k >= 1000 ? `£${num(k / 1000, 1)}m` : `£${k}k`);
  const LADDER = [
    ["Up to £50k", "Agreed by the MGA’s claims team or a TPA, under its claims authority.", "Paid from a claims fund the carriers advance and top up."],
    ["£50k to £1m", "Referred to the carriers’ claims teams; the lead agrees for the others.", "Paid by the carriers, through the broker."],
    ["Over £1m, or complex", "Agreed by the carriers’ senior claims staff, with adjusters and lawyers.", "Paid by the carriers after agreement, and reported to their reinsurers."]
  ];
  SL.chapter({
    id: "da-claims", part: "5", num: "5.1", teams: ["GOV", "C&R", "UW"],
    title: "Claims under delegated authority",
    blurb: "From notification to payment: who decides a claim under a binder, claims authority and TPAs, excesses and limits, the basis of cover, and recoveries.",
    lead: "Claims are where the promise in the policy is kept. Under a binder they may be handled by the MGA, by a third-party administrator or by the carriers themselves. This chapter follows a claim from notification to payment, and shows the numbers finance should watch along the way.",
    gist: [
      "A claim is decided in a fixed order: is there a valid policy, is the loss within its terms, and how much is payable?",
      "Authority to settle claims is separate from authority to bind. Where carriers delegate it, to the MGA or a **third-party administrator** (TPA), it has limits of amount and of kind, and claims within it are paid from a claims fund.",
      "What is payable depends on the excess, the limit and the basis of cover: losses occurring or claims made.",
      "Payment is not the end. Recoveries from other parties and from reinsurers follow, and late recoveries distort the loss ratio."
    ],
    aims: [
      "Follow a claim from notification to payment, and say who decides at each stage.",
      "Explain claims authority, TPAs and claims funds.",
      "Work out what is payable after an excess and a limit, and which policy responds on each basis of cover.",
      "Say how recoveries affect a claim and the loss ratio."
    ],
    init: { cs: 1 },
    steps: [
      use("claims", "The handling of a claim"),
      { h: "Claims authority and TPAs", say: "A binder gives the MGA authority to accept risks. Authority to settle claims is separate. The carriers may give it to the MGA under a claims agreement, give it to a **third-party administrator** (TPA), or keep it. Where it is delegated, it has a limit per claim, and claims within the limit are paid from a **claims fund** the carriers advance.\n\nHere the delegated limit is £50k a claim. Move the claim size.",
        ctl: [{ k: "cs", label: "Size of the claim", min: 0, max: 4, step: 1, fmt: (i) => kmoney(CS[i]) }],
        scene: (v) => { const t = tier(CS[v.cs]);
          return ladder(LADDER, { hot: t }) +
            stats([["This claim", kmoney(CS[v.cs])], ["Reported on", t === 0 ? "The claims bordereau" : t === 1 ? "Referral, then the bordereau" : "Straight away", t === 2 ? "c2" : ""]]); },
        ask: { q: "A TPA can settle claims up to £50k. A £45k claim arrives on a policy the TPA suspects was bound outside the binder’s terms. What should it do?", opts: [
          ["Pay it: the amount is within its authority", "Claims authority limits the kind of decision as well as the amount. A doubt about cover is not the TPA’s to settle."],
          "Refer it to the carriers",
          ["Decline it", "Declining is a decision about cover too, and that belongs to the carriers."]], a: 1,
          why: "Claims authority has limits of kind as well as of amount: doubts about cover, suspected fraud, litigation and payments made without liability usually go to the carriers whatever the size. A risk bound outside the binder is also a governance matter for whoever bound it." } },
      use("claims", "Specialists"),
      use("claims", "Excess and limit"),
      use("claims", "The basis of cover"),
      use("claims", "Regulatory requirements"),
      use("claims", "Payment and recovery")
    ],
    numbers: [
      ["Paid and outstanding claims", "Reported on the claims bordereau, against which the claims fund is reconciled."],
      ["Claims fund balance", "The carriers’ money held to pay claims within authority: reconciled monthly and topped up."],
      ["Claims handling costs", "TPA, adjusters’ and lawyers’ fees: in the loss ratio or in expenses, depending on the agreement."],
      ["Recoveries", "Salvage, subrogation and reinsurance reduce the net claim, often months or years after payment."]
    ],
    links: [
      ["C&R", "Case reserves set by claims handlers are the starting point for reserving."],
      ["GOV", "Claims authority, its limits and its audits sit beside the binder’s underwriting authority."],
      ["UW", "Claims show what the wording really covers. Underwriters should hear about surprises."],
      ["CAP", "Carriers decide claims above authority, and audit the handling of the rest."]
    ],
    qs: [
      { t: "clm", q: "Which claims are handled under delegated authority, and up to what amount?", good: "The claims agreements by carrier and class, with authority limits and who handles each: the MGA or a named TPA.", next: "How many claims went above authority last quarter, and how long did the carriers take to decide them?" },
      { t: "clm", q: "How are case reserves set, and how often are they reviewed?", good: "A reserving guide; reserves set at first notice and reviewed on new information or at least quarterly; large claims reviewed one by one.", next: "How have our case reserves compared with final settlements over the last two years?" },
      { t: "gov", q: "When was claims handling last audited, and what did it find?", good: "Dates, findings graded by severity, and the actions closed.", next: "Which findings repeated the previous audit’s?" }
    ],
    flags: [
      "A claims fund not reconciled to the bordereau for months.",
      "Case reserves that rarely change until a claim is paid.",
      "Claims settled above authority, or questions of cover decided by the TPA.",
      "A growing gap between notification and the first reserve."
    ],
    example: { when: "1980s", title: "Claims that arrived decades late",
      text: "Diseases caused by asbestos can appear decades after exposure. Liability policies written on a losses-occurring basis in the 1950s to 1970s therefore faced claims long after their premium had been earned and spent, and courts often found several years of policies liable for one claim. Insurers moved liability cover towards a claims-made basis: in 1986 the standard US commercial general liability policy was revised and issued with a claims-made version. Old asbestos and pollution claims were a large part of the losses that brought Lloyd’s close to collapse in the early 1990s.",
      src: "US standard liability forms, 1986; US GAO report HRD-87-18BR" },
    checks: [chk("claims", 0), chk("claims", 1), chk("broking", 1)],
    local: ["Who handles our claims under each binder, and their authority limits.", "How the claims fund is reconciled, and how often."],
    work: ["Pull last quarter’s claims above authority and see how long each took to decide.", "Compare case reserves at first notice with final settlements for one class."]
  });

  /* ---- 5.2: the chain ladder and Bornhuetter–Ferguson ---- */
  const TRI = [[2021, [4.0, 7.0, 8.4, 9.0, 9.2]], [2022, [4.4, 7.9, 9.5, 10.1]], [2023, [5.0, 8.5, 10.4]], [2024, [5.5, 10.4]], [2025, [6.0]]];
  const FAC = [0, 1, 2, 3].map((j) => { const ys = TRI.filter(([, r]) => r.length > j + 1); return ys.reduce((a, [, r]) => a + r[j + 1], 0) / ys.reduce((a, [, r]) => a + r[j], 0); });
  const CDF = (age) => FAC.slice(age - 1).reduce((a, f) => a * f, 1);
  const rep25 = (v) => (v.big ? 8 : 6);
  const cl25 = (v) => rep25(v) * CDF(1);
  const UNREP = 1 - 1 / CDF(1);
  const bf25 = (v) => rep25(v) + UNREP * 20 * (v.elr / 100);
  SL.chapter({
    id: "reserving", part: "5", num: "5.2", teams: ["C&R", "FP&A", "CAP"],
    title: "Reserving: estimating what claims will cost",
    blurb: "Paid, outstanding and IBNR; the chain ladder and Bornhuetter–Ferguson by hand; booked reserves against best estimate; prior-year development.",
    lead: "Much of an insurer’s result rests on an estimate: what claims already incurred will finally cost. This chapter works the two standard methods by hand, shows where each one fails, and how the reserve that is booked moves profit between years.",
    gist: [
      "Ultimate claims = paid + outstanding + **IBNR** (incurred but not reported). The newer the year and the longer the tail, the more of it is IBNR, which is an estimate.",
      "The **chain ladder** projects each year using how older years developed. It responds fully to what has been reported, so one early large loss is multiplied up.",
      "**Bornhuetter–Ferguson** uses the plan loss ratio for the part not yet reported. It is steadier for new years, but only as good as the plan.",
      "The **booked** reserve can sit above the actuarial best estimate. The margin moves profit from this year to later ones, and **prior-year development** is where it shows."
    ],
    aims: [
      "Explain paid, outstanding, IBNR and ultimate claims.",
      "Project an ultimate from a triangle with the chain ladder.",
      "Say when Bornhuetter–Ferguson is preferred, and its weakness.",
      "Read a reserve margin and prior-year development in a carrier’s results."
    ],
    init: { big: 0, elr: 70, mg: 0 },
    steps: [
      use("underwriting", "Estimating unpaid claims"),
      use("pricing", "Triangulation"),
      { h: "The chain ladder, by hand", say: "This is an incurred triangle for one class. Each row is an underwriting year; each column, the claims reported by the end of its first, second… fifth year (£m). The bottom row is the average factor by which claims grew from one year to the next, weighted by volume.\n\nThe chain ladder multiplies each year’s latest figure by the factors still to come. 2025 has had one year, so all four apply: × " + num(CDF(1), 2) + ".",
        ctl: [{ k: "big", label: "A £2m loss reported in 2025’s first year", opts: ["No", "Yes"] }],
        scene: (v) => table(["Year", "1", "2", "3", "4", "5", "Ultimate"],
          TRI.map(([y, r]) => { const row = r.map((x, j) => (y === 2025 && v.big ? [num(rep25(v), 1), "bad"] : num(x, 1))); while (row.length < 5) row.push(""); return { hot: y === 2025, cells: [String(y), ...row, [num((y === 2025 ? rep25(v) : r[r.length - 1]) * CDF(r.length), 1), "ink"]] }; })
            .concat([{ cells: [["Factor", "soft2"], ...FAC.map((f) => [num(f, 2), "soft2"]), "", ""] }]), { cls: "tri" }) +
          stats([["2025 reported", money(rep25(v))], ["× factor to ultimate", num(CDF(1), 2)], ["2025 ultimate", money(cl25(v)), v.big ? "bad" : ""]]),
        live: (v) => (v.big ? `With the large loss, 2025 has reported £8m, and the chain ladder projects **${money(cl25(v))}**: up **${money(cl25(v) - 6 * CDF(1))}** for a £2m loss.` : `2025 has reported £6m. The chain ladder projects **${money(cl25(v))}**, so **${money(cl25(v) - 6)}** is still to be reported.`),
        goal: { say: "Add the large loss and see how far the 2025 projection moves.", test: (v) => v.big === 1,
          done: "By about £4.7m, more than twice the loss itself. The chain ladder applies the whole development pattern to whatever has been reported, as if more losses like this one were on the way. For the newest years, reserving teams usually lean on the method in the next step." } },
      { h: "Bornhuetter–Ferguson", say: "**Bornhuetter–Ferguson** (BF) splits the year in two. For the part already reported, it uses the actual figure. For the part still to come, " + pct(UNREP * 100) + " of the ultimate on this pattern, it uses the **plan loss ratio** instead of the claims so far. 2025’s premium is £20m.\n\nCompare the two methods with and without the early large loss, then change the plan loss ratio.",
        ctl: [{ k: "elr", label: "Plan loss ratio for 2025", min: 50, max: 90, step: 5, fmt: (x) => pct(x) }, { k: "big", label: "The £2m early loss", opts: ["No", "Yes"] }],
        scene: (v) => bars([
          { label: "Chain ladder", right: money(cl25(v)), segs: [[rep25(v), "c1"], [cl25(v) - rep25(v), "c2"]] },
          { label: "Bornhuetter–Ferguson", right: money(bf25(v)), segs: [[rep25(v), "c1"], [bf25(v) - rep25(v), "c2"]] }
        ], { max: 20, marks: [[20 * v.elr / 100, `Plan ${money(20 * v.elr / 100)}`]], legend: [["c1", "Reported"], ["c2", "Still to come"]] }),
        live: (v) => `BF: ${money(rep25(v))} reported + ${pct(UNREP * 100)} × ${pct(v.elr)} × £20m still to come = **${money(bf25(v))}**. The chain ladder gives **${money(cl25(v))}**.`,
        goal: { say: "Set the plan loss ratio to an optimistic 55% and see what BF reports.", test: (v) => v.elr <= 55,
          done: "BF falls by about £1.7m from the 70% plan, with no new information about claims. BF is only as good as the plan it starts from: an optimistic plan gives an optimistic reserve until the claims arrive. That is why reserving teams compare methods rather than pick one, and why finance should know which plan loss ratio sits inside the reserve." } },
      use("underwriting", "The consequences of error"),
      { h: "Booked against best estimate", say: "Reserving produces a **best estimate**: the average of the range of outcomes, with no deliberate prudence. Management then decides what to **book**. Booking above the best estimate creates a **margin**: it lowers this year’s profit, and is released in later years if claims come in as expected.\n\nThis carrier’s best estimate of the unpaid claims on your book is **£40m**, and its profit before any margin is **£10m**. Set the margin.",
        ctl: [{ k: "mg", label: "Booked margin over best estimate", min: -5, max: 15, step: 1, fmt: (x) => signed(x) + "%" }],
        scene: (v) => { const m = 0.4 * v.mg;
          return bars([{ label: "Best estimate", right: "£40m", segs: [[40, "c1"]] }, { label: "Booked", right: money(40 + m), segs: [[Math.min(40, 40 + m), "c1"], [Math.max(0, m), "c2"]] }], { max: 46, marks: [[44, "Claims 10% worse"]], legend: [["c1", "Best estimate"], ["c2", "Margin"]] }) +
            stats([["This year’s profit", money(10 - m), m < 0 ? "bad" : ""], ["Released later if claims match", money(Math.max(0, m))], ["Strengthening if 10% worse", money(Math.max(0, 4 - m)), m < 4 ? "bad" : "good"]]); },
        live: (v) => { const m = 0.4 * v.mg; return m < 0 ? `Booking below the best estimate flatters this year’s profit by **${money(-m)}**. That is under-reserving: the shortfall lands on a later year.` : m === 0 ? "Booked at best estimate: no margin, and no cushion if claims run worse." : `A ${v.mg}% margin holds back **${money(m)}** of this year’s profit. If claims match the best estimate it is released later; if they run 10% worse, it ${m >= 4 ? "absorbs all of the deterioration" : `absorbs ${money(m)} of the £4m`}.`; },
        goal: { say: "Find the smallest margin that would absorb claims running 10% worse than the best estimate.", test: (v) => v.mg === 10,
          done: "10%. It costs £4m of this year’s profit, and if claims match the best estimate it returns later as a release, making those years look better than their own business. For an MGA this matters directly: profit commission is calculated on the carrier’s figures for your binder, often including its reserves, so a margin can delay it. Ask for both numbers: the best estimate and what is booked." } },
      use("accounts", "Prior-year development"),
      use("statistics", "Changes in the data")
    ],
    numbers: [
      ["Ultimate loss ratio", "Paid + outstanding + IBNR, over premium: the figure plans and profit commission depend on."],
      ["IBNR", "The estimate inside the estimate: largest for the newest years and the longest-tail classes."],
      ["Prior-year development", "Releases and strengthenings on earlier years, reported in this year’s result."],
      ["Reserve margin", "Booked less best estimate: a choice by management, not an estimate."]
    ],
    links: [
      ["C&R", "Owns the methods, the assumptions and the best estimate."],
      ["FP&A", "Plan loss ratios feed the BF method; reforecasts use the latest ultimates."],
      ["CAP", "Each carrier reserves your book its own way, and profit commission follows its figures."],
      ["UW", "Explains changes in mix, terms or claims handling that the triangles cannot see."]
    ],
    qs: [
      { t: "cr", q: "Which method do you use for each underwriting year of our book, and why?", good: "BF or the plan for the newest years, moving towards the chain ladder as years mature, with the switch points stated.", next: "What plan loss ratio sits inside the BF for the newest year, and who set it?" },
      { t: "cr", q: "How do our booked reserves compare with the best estimate?", good: "Both figures by class and year, with the margin and the reason for it.", next: "How has the margin moved over the last four quarters?" },
      { t: "cap", q: "How do your reserves for our book compare with our own projections?", good: "A year-by-year comparison of ultimates, with the main differences explained.", next: "Which assumption would have to change for the two to agree?" }
    ],
    flags: [
      "Ultimates for the newest year that jump with every reported claim.",
      "A BF plan loss ratio not updated for rate changes since the plan was set.",
      "Repeated releases flattering results while current-year business deteriorates.",
      "Changes in claims handling or case reserving that nobody told the actuaries about."
    ],
    example: { when: "2024", title: "Reserves that were not enough",
      text: "In 2024 US insurers added nearly $10bn to their reserves for earlier years in general liability alone: the largest such increase for any single line since the 2008 financial crisis, and more than double the year before. Across US casualty lines, adverse development reached $15.8bn, the highest on record. Larger jury awards and rising litigation costs, often called social inflation, meant claims on policies written years earlier cost far more than the reserves had assumed. Each strengthening reduced the profit of the year in which it was booked, not of the years in which the business was written.",
      src: "S&P Global Market Intelligence, July 2025; Milliman, 2025" },
    checks: [chk("underwriting", 1), chk("accounts", 1), chk("principles", 1)],
    local: ["The reserving methods used for our classes, and who signs them off.", "Where the profit commission calculation takes its reserve figures from."],
    work: ["Get the incurred triangle for one class and work out the factors yourself.", "Ask for the best estimate and the booked reserve for our newest year."]
  });

  /* ---- 5.3: three ways to date a loss ---- */
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const when = (m) => `${MON[(m - 1) % 12]} ${2025 + Math.floor((m - 1) / 12)}`;
  const yr = (m) => 2025 + Math.floor((m - 1) / 12);
  /* a £100m book with everyday losses of 55%, and a £30m storm on 1 March 2026 (first booked at £20m, then £30m) */
  const VIEWS = [
    ["Underwriting", [25, 5, 0], "By underwriting year the storm falls mostly on **2025**: five-sixths of the policies in force on 1 March were written in 2025. This is the view of a Lloyd’s year of account, and usually of your profit commission."],
    ["Accident", [0, 30, 0], "By accident year all of the storm falls in **2026**, when it happened: the view actuaries use to compare one year’s claims experience with another’s."],
    ["Calendar", [0, 20, 10], "By calendar year the storm is split between **2026**, when the first estimate was booked, and **2027**, when it rose. This is the view of the carrier’s annual accounts."]
  ];
  SL.chapter({
    id: "years", part: "5", num: "5.3", teams: ["FP&A", "C&R", "CAP"],
    title: "Underwriting, accident and calendar years",
    blurb: "Three ways to date a loss, why one book shows three loss ratios, how to reconcile them, and how a Lloyd’s year of account closes.",
    lead: "A loss can be counted in the year its policy was written, the year it happened or the year it was booked. Carriers, auditors and your profit commission each use a different one, so the same book can show three loss ratios at once. This chapter shows how they fit together.",
    gist: [
      "**Underwriting year** groups losses by when the policy incepted; **accident year** by when the loss happened; **calendar year** by when it was booked, including changes to earlier estimates.",
      "Lloyd’s syndicates report by **year of account**, an underwriting year. Company accounts are calendar-year. MGA profit commission usually follows the underwriting year.",
      "The views disagree within a year and agree in total over time: every loss lands once in each, in different years.",
      "A Lloyd’s year normally closes after three years, by **reinsurance to close** into the next year. A year too uncertain to close stays open."
    ],
    aims: [
      "Place a loss in its underwriting, accident and calendar year.",
      "Explain why one book shows a different loss ratio in each view.",
      "Say which view drives profit commission, Lloyd’s results and company accounts.",
      "Explain reinsurance to close, and what an open year means."
    ],
    init: { inc: 7, lm: 2, vw: 0 },
    steps: [
      { h: "Three ways to date a loss", say: "A one-year policy incepts during 2025, so it belongs to **underwriting year 2025**. A loss on it belongs to the **accident year** in which it happens, and is booked in the **calendar year** in which it is reported, with any later change to the estimate booked in later calendar years.\n\nHere the loss is reported two months after it happens and settled a year after that. Set when the policy starts and when the loss happens.",
        ctl: [{ k: "inc", label: "Policy starts", min: 1, max: 12, step: 1, fmt: (x) => `${MON[x - 1]} 2025` }, { k: "lm", label: "Loss happens", min: 0, max: 11, step: 1, fmt: (x) => (x === 0 ? "in the first month" : `${x} month${x > 1 ? "s" : ""} in`) }],
        scene: (v) => { const L = v.inc + v.lm;
          return plot({ title: "The policy and its loss", h: 150, x: { min: 1, max: 37, ticks: [1, 13, 25, 37], labels: ["Jan 2025", "Jan 2026", "Jan 2027", "Jan 2028"] }, y: { min: 0, max: 3, ticks: [] },
            refs: [{ x: 13 }, { x: 25 }],
            series: [{ pts: [[v.inc, 2.2], [v.inc + 12, 2.2]], tone: "c1" }],
            dots: [{ x: v.inc, y: 2.2, label: "Policy", dy: -9 }, { x: L, y: 1.2, tone: "bad", label: "Loss", dy: 16 }, { x: L + 2, y: 1.2, tone: "c2" }, { x: L + 14, y: 1.2, tone: "c3", label: "Settled", left: L + 14 > 30, dy: 16 }] }) +
            stats([["Underwriting year", "2025"], ["Accident year", String(yr(L)), yr(L) > 2025 ? "c2" : ""], ["Booked", String(yr(L + 2))], ["Settled", String(yr(L + 14))]]); },
        live: (v) => `The loss happens in **${when(v.inc + v.lm)}**, is reported in **${when(v.inc + v.lm + 2)}** and settled in **${when(v.inc + v.lm + 14)}**.`,
        goal: { say: "Find a loss on this 2025 policy that falls in accident year 2026.", test: (v) => v.inc + v.lm > 12,
          done: "Any loss after 31 December on a policy written during 2025. The underwriting-year view keeps it with the 2025 policies that were priced together; the accident-year view puts it with 2026’s other losses, and 2026’s weather. A policy starting in July spends half its life in each accident year." } },
      { h: "The same book, three loss ratios", say: "Your binder writes £100m a year, spread evenly through the year, with everyday losses of 55%. On 1 March 2026 a storm costs £30m. The first estimate, booked in 2026, is £20m; it rises to £30m in 2027.\n\nSwitch between the three views of the same book.",
        ctl: [{ k: "vw", label: "Count by", opts: VIEWS.map((x) => x[0] + " year") }],
        scene: (v) => { const w = VIEWS[v.vw][1];
          return cols({ title: "Loss ratio by year", max: 100, bars: [2025, 2026, 2027].map((y, i) => ({ label: String(y), top: pct(55 + w[i]), hot: w[i] > 0, segs: [[55, "c1"], [w[i], "c2"]] })), legend: [["c1", "Everyday losses"], ["c2", "The storm"]] }); },
        live: (v) => VIEWS[v.vw][2],
        ask: { q: "Syndicate A and the company market report different 2026 loss ratios for your binder. Neither has made a mistake. What is the likeliest reason?", opts: [
          "One reports by year of account, the other by calendar year",
          ["One of them has not booked the storm", "Possible, but not needed: the views place the same loss in different years."],
          ["Their shares of the binder differ", "Shares change the amounts, not the loss ratio, when both take the same share of every risk."]], a: 0,
          why: "Lloyd’s syndicates report by year of account, an underwriting year; a company’s accounts are calendar-year. Before comparing two loss ratios, check which year each one means, and whether the premium is written or earned." } },
      { h: "Reconciling the views", say: "Over the life of the book the three views agree: every loss lands once in each. Within a year they differ, so reconciling them means walking from one to another.\n\n**Calendar to accident year**: this year’s calendar-year losses are the current accident year’s losses plus the development on earlier accident years.\n\n**Accident to underwriting year**: each underwriting year takes a share of two accident years, the one it was written in and the next.",
        scene: () => table(["Losses (£m)", "2025", "2026", "2027", "Total"], VIEWS.map(([n, w]) => [n + " year", ...w.map((x) => String(55 + x)), [String(165 + 30), "ink"]])),
        ask: { q: "Profit commission on your binder is calculated by underwriting year. Which year’s commission does the March 2026 storm reduce most?", opts: ["2025", "2026", "2027"], a: 0,
          why: "Five-sixths of the policies in force on 1 March 2026 were written in 2025, so most of the storm falls on the 2025 underwriting year. A storm early in a calendar year hits the previous year’s commission, which may already have been accrued." } },
      use("underwriting", "Reinsurance to close")
    ],
    numbers: [
      ["Year-of-account loss ratio", "Lloyd’s view, by underwriting year: the basis of most binder profit commissions."],
      ["Calendar-year loss ratio", "The carrier’s annual accounts: includes development on every earlier year."],
      ["Accident-year loss ratio", "The actuaries’ view: compares one year’s claims experience with another’s."],
      ["RITC premium", "The price at which a Lloyd’s year passes its open claims to the next year."]
    ],
    links: [
      ["FP&A", "Plans, accruals and profit commission each need the right year view."],
      ["C&R", "Reserving works in accident or underwriting years; accounts in calendar years."],
      ["CAP", "Lloyd’s carriers think in years of account; company carriers in calendar years."]
    ],
    qs: [
      { t: "fpa", q: "Which year view does each of our reports use?", good: "A list: carrier reports, management accounts, profit commission and the plan, each with its year basis and premium basis.", next: "Where do we compare figures on different bases without saying so?" },
      { t: "cap", q: "Can you give us your figures for our binder by underwriting year as well as calendar year?", good: "Yes, on a set timetable, with premium, paid and outstanding claims and IBNR for each year.", next: "How do the two reconcile in your last report?" },
      { t: "cr", q: "How much of this year’s calendar-year result comes from earlier years?", good: "Prior-year development split by year and class, with the reasons.", next: "Is the development on the years that profit commission has already been paid on?" }
    ],
    flags: [
      "Loss ratios compared across carriers without stating the year basis.",
      "Profit commission accrued on an underwriting year before its catastrophe season has finished.",
      "Calendar-year results flattered by releases on old years.",
      "A Lloyd’s year left open with no explanation of what is keeping it open."
    ],
    example: { when: "1996", title: "Years that could not close",
      text: "In the early 1990s, asbestos, pollution and health hazard claims on policies written decades earlier, together with heavy catastrophe losses, produced losses at Lloyd’s that its Names could not bear. Many years of account could not be closed, because nobody could estimate their liabilities well enough to price reinsurance to close. Lloyd’s 1996 Reconstruction and Renewal plan reinsured the liabilities of 1992 and earlier years into a new company, Equitas, so those years could finally close. In 2007 Berkshire Hathaway’s National Indemnity took over Equitas’s liabilities in return for substantially all of its assets, adding up to $5.7bn of further cover.",
      src: "Lloyd’s; Insurance Journal, March 2007" },
    checks: [
      K("Two views", "Syndicate A reports your binder’s 2026 calendar-year loss ratio at 72%. Your own projection for the 2025 underwriting year, on which profit commission is calculated, is 61%. FP&A asks which is right.", "What do you say?",
        "Both can be right: they measure different things. The 72% is everything booked in 2026 against the premium earned in 2026: losses on 2025 and 2026 policies, plus any revisions to earlier years. The 61% is the expected final loss ratio of the policies written in 2025, whenever their claims happen.\n\nTo reconcile, ask Syndicate A for its 2026 figure split by underwriting year, and check that both use the same premium basis. Profit commission follows the 2025 underwriting year, once its figures are settled under the binder’s terms.",
        [["Calendar year 2026", "72%"], ["Underwriting year 2025", "61%"]]),
      K("Open year", "A Lloyd’s syndicate on your panel says it cannot close its 2023 year of account at the end of 2025, because of uncertainty in one of your classes. The year will stay open.", "What does that mean for the syndicate and for you?",
        "Normally a year closes after three years by reinsurance to close into the next. When its liabilities are too uncertain to price, it stays open: the members’ capital stays tied up, and the syndicate holds back profit or asks members for more.\n\nFor you, expect questions about the class, a possible delay to any profit commission that depends on the year closing, and pressure on terms at renewal. Ask which claims are driving the uncertainty, and what information would let the year close.")
    ],
    local: ["Which year basis each of our carriers reports on.", "When each underwriting year’s profit commission is calculated, and on which figures."],
    work: ["Take one carrier report and restate one year’s loss ratio on another basis.", "Find the underwriting year most exposed to this year’s catastrophe losses."]
  });
})();
