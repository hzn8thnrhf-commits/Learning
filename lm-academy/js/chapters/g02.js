/* Start here · 2 — Your panel */
(() => {
  const { bars, flow, stats, recap, pct, money, qa } = window.SLIP.kit;

  /* Selection: risks' expected loss ratios spread evenly from 40% to 80%; the company market takes 30% of premium. */
  const pick = (v) => { const s = v.sel / 100, co = 60 - 14 * s, rest = (60 - 0.3 * co) / 0.7; return { co, rest }; };

  /* Country limits: the company market elects a share; the others split the rest equally. */
  const LIM = [["Company market", 40], ["Syndicate A", 25], ["Syndicate B", 20], ["Consortium", 30]];
  const use = (v) => {
    const c = v.c / 100, o = (1 - c) / 3, sh = [c, o, o, o];
    const room = LIM.map(([, l], i) => l / sh[i]), cap = Math.min(...room);
    return { sh, used: sh.map((x) => x * v.e), cap, first: room.indexOf(cap) };
  };

  /* Separate binders: each carrier's mix of property treaty and retro; other classes run at 50%. */
  const MIX = [["Company market", 0.4, 0.3], ["Syndicate A", 0.2, 0.5], ["Syndicate B", 0.2, 0.1], ["Consortium", 0.2, 1]];
  const result = (p) => {
    const rows = MIX.map(([n, w, prop]) => { const lr = prop * p + (1 - prop) * 50; return { n, w, prop, lr, pc: 0.2 * Math.max(0, 70 - lr) * w }; });
    const lr = rows.reduce((a, r) => a + r.w * r.lr, 0);
    return { rows, sep: rows.reduce((a, r) => a + r.pc, 0), pooled: 0.2 * Math.max(0, 70 - lr), lr };
  };

  /* Questions about the panel, one per team. */
  const PQ = [
    ["Underwriting", { q: "How often does the company market elect, on which classes, and at what share?", good: "Election rates by class and quarter, with the average share taken, drawn from the binding records.", next: "Where it elects most, how do its results compare with the rest of the panel’s?" }],
    ["Governance", { q: "Can we show every election and its timing, carrier by carrier?", good: "A log of every risk with the election, when it was made and by whom, tested at the last audit.", next: "How many elections were recorded after binding, and why?" }],
    ["Exposure", { q: "Which carrier’s limit binds first in each zone and country, and when?", good: "Limits by carrier, with usage now and the date each is projected to fill on plan.", next: "If the company market elected a larger share, which limit would bind first then?" }],
    ["Reserving", { q: "How do loss ratios differ by carrier, and how much of the gap is selection?", good: "Ultimate loss ratios by carrier and class, with the gap split into mix of classes and selection within a class.", next: "Has the gap lasted more than two years?" }],
    ["FP&A", { q: "How much commission and profit commission comes from each binder, and how is profit commission grouped?", good: "Income by binder, the grouping and deficit terms, and the accrual on each.", next: "What would last year have paid if profit commission had been grouped across binders?" }],
    ["Carriers", { q: "What would each of you need to see to increase your line?", good: "Specific conditions: a loss ratio, data quality, a class mix, an audit result.", next: "If we met them by the next review, how much more would you write?" }]
  ];

  window.SLIP.chapters.push({
    id: "panel", part: "START",
    title: "Your panel",
    blurb: "A company market with first refusal, two syndicates and Lloyd’s consortia: how risks are shared, why selection matters, which limit stops you first, and why each binder has its own result.",
    minutes: 12,
    lead: "Four sources of capacity stand behind your binders. How risks are shared between them decides each carrier’s results, how much you can write, and the profit commission you earn.",
    aims: [
      "Explain how a Lloyd’s consortium works and who acts for it.",
      "Explain a right of first refusal, and why it creates a selection risk for the rest of the panel.",
      "Work out which carrier’s limit stops the panel first, and how the first-refusal share changes it.",
      "Explain why separate binders give separate results and separate profit commission."
    ],
    gist: [
      "A consortium pools several syndicates under one manager; each member is liable only for its share.",
      "First refusal lets the company market choose first, and selection moves results onto the rest of the panel.",
      "Each carrier’s limits fill at the rate of its share; the first to fill stops the agreed split.",
      "Separate binders give separate results, so how profit commission is grouped is worth real money.",
      "The MGA must be able to show every carrier that allocation was fair."
    ],
    checks: [
      { who: "Quarterly review", sit: "At the quarterly review, the company market’s loss ratio on your book is 48% and Syndicate A’s is 63%. Both write the same classes.", nums: [["Company market", "48%"], ["Syndicate A", "63%"]],
        q: "What could explain the gap, and what would you check?",
        a: "Three explanations: a different mix within the classes; chance, such as two large losses landing on Syndicate A; or selection, with first refusal taking the better risks.\n\nCheck loss ratios by carrier within each segment, the election log (which risks the company market took, when, and on what information), and whether the gap lasts over several years. If it is selection, expect Syndicate A to raise it at renewal, and be ready to show the process was followed." },
      { who: "Capacity", sit: "In March, exposure management warns that Syndicate B’s limit for Country X is already full. The political risk underwriter has three more risks there in the pipeline.",
        q: "What are the options, and what does each cost?",
        a: "Ask Syndicate B for more limit, which it may refuse or price. Let the company market elect a larger share, if the agreement allows, though its limit may fill next. Place more with Syndicate A and the consortium, if the agreements let one carrier take up another’s share. Buy reinsurance. Or decline the risks.\n\nEach option changes someone’s numbers: commission differs by carrier, and declining costs premium and broker goodwill. Also ask why the limit filled by March: the projection should have warned you sooner." },
      { who: "Year end", sit: "FP&A proposes accruing profit commission on all four binders. The consortium’s binder, which writes only property treaty and retro, is at a 95% loss ratio after a hurricane. The other three are between 55% and 60%.", nums: [["Consortium", "95%"], ["Others", "55–60%"]],
        q: "What should be accrued, and what would you check?",
        a: "Binder by binder: nothing on the consortium, which is far past its threshold, and an accrual on the other three based on reserving’s ultimates, not reported loss ratios.\n\nBut check the agreements. If profit commission is grouped across binders, or deficits carry forward, the consortium’s loss may reduce the others’ commission too, and follow into next year. And ask how settled the hurricane estimate is: catastrophe losses often develop for two years." }
    ],
    local: ["The first refusal clause: the share the company market may take, how long it has to decide, and what happens when it declines.", "How profit commission is grouped on each binder, and whether deficits carry forward.", "Who keeps the election log, and when it was last audited."],
    work: ["Compare the company market’s loss ratio with the rest of the panel’s for the last three years.", "For one country or zone, find which carrier’s limit fills first, and when."],
    init: { sel: 0, e: 80, c: 50, p: 60, qt: 0 },
    steps: [
      {
        h: "Four sources of capacity",
        say: "Your binders sit with four kinds of capacity: a company market with a right of first refusal on every risk, two Lloyd’s syndicates, and Lloyd’s consortia. They are not interchangeable. Each has its own licences, rating, terms, limits and reporting.",
        scene: () => flow({
          h: 150,
          nodes: [
            { id: "m", x: 95, y: 4, label: "Your MGA", sub: "Binds for all four", tone: "c1" },
            { id: "co", x: 4, y: 96, w: 80, label: "Company", sub: "First refusal", tone: "c2" },
            { id: "a", x: 88, y: 96, w: 80, label: "Syndicate A", sub: "Lloyd’s" },
            { id: "b", x: 172, y: 96, w: 80, label: "Syndicate B", sub: "Lloyd’s" },
            { id: "cs", x: 256, y: 96, w: 80, label: "Consortium", sub: "Lloyd’s pool" }
          ],
          edges: [["m", "co"], ["m", "a"], ["m", "b"], ["m", "cs"]]
        }),
        ask: {
          q: "A US cedant’s broker requires Lloyd’s security. Which of your capacity can write the risk?",
          opts: [
            ["Only the company market.", "The company market is not Lloyd’s."],
            "The syndicates or the consortium.",
            ["Any of the four.", "The company market’s paper is not Lloyd’s paper."],
            ["None: an MGA cannot write reinsurance.", "An MGA can write whatever its binders authorise."]
          ],
          a: 1,
          why: "Before any allocation rule applies, the client’s security requirements, and where each carrier is licensed, can decide which capacity a risk may go to. Lloyd’s paper brings the market’s licences and its single rating; a company market brings its own."
        }
      },
      {
        h: "How a consortium works",
        say: "In a Lloyd’s consortium, several syndicates pool capacity in agreed shares and delegate their authority to a leader, the consortium manager. The manager can be a managing agent, or another firm such as an MGA, provided a Lloyd’s syndicate is named as lead.",
        scene: () => flow({
          h: 150,
          nodes: [
            { id: "m", x: 95, y: 4, label: "Consortium manager", sub: "Writes for all members", tone: "c1" },
            { id: "l", x: 4, y: 96, w: 104, label: "Lead syndicate", sub: "40%" },
            { id: "f1", x: 118, y: 96, w: 104, label: "Follower 1", sub: "35%" },
            { id: "f2", x: 232, y: 96, w: 104, label: "Follower 2", sub: "25%" }
          ],
          edges: [["m", "l"], ["m", "f1"], ["m", "f2"]]
        }),
        ask: {
          q: "A £10m loss falls on a risk written by this consortium. What does Follower 2, on 25%, pay?",
          fix: true,
          opts: [
            ["£10m", "Members are not liable for one another’s shares."],
            "£2.5m",
            ["£3.3m, an equal third", "Shares are agreed, not equal."],
            ["Nothing until the lead pays", "Each member pays its own share."]
          ],
          a: 1,
          why: "Each syndicate is liable only for its own share. So each member also watches its own share of the exposure and results, not just the consortium’s totals, and may ask the MGA for figures cut its way. It is like friends splitting a bill in agreed shares: each pays their own part, and nobody has to cover a friend who cannot pay."
        }
      },
      {
        h: "What first refusal means",
        say: "A right of first refusal lets the company market choose to take each risk, or a share of it, before the rest of the panel. Your capacity agreement sets the share it may take, how long it has to decide, and what happens when it declines. Those details drive everything that follows.",
        scene: () => flow({
          h: 200,
          nodes: [
            { id: "r", x: 95, y: 4, label: "A new risk", sub: "Bound by your underwriter", tone: "ink" },
            { id: "c", x: 95, y: 74, label: "Company market", sub: "Decides within the time", tone: "c2" },
            { id: "y", x: 4, y: 150, label: "Elects", sub: "Takes its share first", tone: "c1" },
            { id: "n", x: 186, y: 150, label: "Declines", sub: "The panel takes it" }
          ],
          edges: [["r", "c"], ["c", "y", "yes"], ["c", "n", "no"]]
        }),
        ask: {
          q: "The company market declines a risk under its first refusal. What normally happens next?",
          opts: [
            "It goes to the rest of the panel under the agreed allocation rules.",
            ["The MGA must decline the risk.", "Only if no other capacity can take it, or the agreement says so."],
            ["The company market must take it anyway.", "Then it would not be a right of refusal."],
            ["The MGA keeps it on its own balance sheet.", "An MGA carries no insurance risk."]
          ],
          a: 0,
          why: "The fallback, like the timing and the shares, is written into the agreement. Ask to see those clauses: they decide how much choice the company market really has."
        }
      },
      {
        h: "Selection: the hidden cost of first refusal",
        say: "Suppose risks’ expected loss ratios are spread evenly from 40% to 80%, averaging 60%, and the company market takes 30% of the premium. If it chooses at random, everyone expects 60%. If it chooses the best risks, the rest of the panel gets what is left. Set how selective it is.",
        scene: (v) => {
          const r = pick(v);
          return stats([["Whole book", "60%"], ["Company market", pct(r.co, 1), r.co < 59.9 ? "good" : ""], ["Rest of the panel", pct(r.rest, 1), r.rest > 65 ? "bad" : r.rest > 60.1 ? "c2" : ""]]) +
            bars([
              { label: "Company market, 30% of premium", right: pct(r.co, 1), segs: [[r.co, "c1"]] },
              { label: "Rest of the panel, 70%", right: pct(r.rest, 1), segs: [[r.rest, r.rest > 65 ? "bad" : "c2"]] }
            ], { max: 80, marks: [[65, "Break-even 65%"]] });
        },
        ctl: [{ k: "sel", label: "How selective the company market is", min: 0, max: 100, step: 10, fmt: (x) => (x === 0 ? "at random" : x === 100 ? "always the best" : `${x}%`) }],
        goal: {
          say: "Find how selective the company market must be before the rest of the panel’s expected loss ratio passes its 65% break-even.",
          test: (v) => v.sel === 90,
          done: "Ninety per cent. Nobody’s underwriting changed, and the whole book still averages 60%: selection moves results between carriers, it does not create or destroy them. But it can push the syndicates past break-even, and they will see it in their own numbers before anyone tells them. Picture a platter passed round a table: whoever chooses first does not change what is on it, only what is left for everyone else."
        },
        live: (v) => { const r = pick(v); return `Rest of the panel = (60% − 30% × ${pct(r.co, 1)}) ÷ 70% = **${pct(r.rest, 1)}**.`; }
      },
      {
        h: "Keeping first refusal fair",
        say: "Selection is controlled by process, not trust. These are the usual safeguards. Your agreements will set some of them; the MGA has to be able to show the rest.",
        scene: () => recap([
          "Elections made promptly, on the information available when the risk is bound",
          "Minimum and maximum shares set in the agreement",
          "Every election recorded, with its timing",
          "Results reported carrier by carrier, so differences show",
          "Allocation rules the MGA can evidence to every carrier"
        ]),
        ask: {
          q: "Who should be able to show, risk by risk, that the company market’s elections followed the agreed process?",
          opts: [
            "The MGA’s underwriting governance, from its own records.",
            ["The company market.", "It will keep its own records, but the MGA administers the binders and must evidence them to every carrier."],
            ["Lloyd’s.", "Lloyd’s oversees its syndicates’ delegated authority, but relies on the MGA’s records."],
            ["The broker.", "The broker acts for the client and does not see the allocation."]
          ],
          a: 0,
          why: "The MGA is the only party that sees every election and every carrier’s share. If it cannot show the process was followed, the syndicates and the consortium have to take selection on trust, and capacity providers rarely do for long."
        }
      },
      {
        h: "Which limit stops you first",
        say: "Political risk and credit exposure is controlled by country, not by a catastrophe model. Each carrier has its own limit for Country X: company market £40m, Syndicate A £25m, Syndicate B £20m, consortium £30m. The company market elects a share of every risk; the others split the rest equally.",
        scene: (v) => {
          const u = use(v), top = Math.max(45, ...u.used);
          return stats([["Written to Country X", money(v.e)], ["Most the panel can write", money(u.cap), v.e > u.cap ? "bad" : "c1"]]) +
            bars(LIM.map(([n, l], i) => ({
              label: `${n} on ${((p) => pct(p, p % 1 ? 1 : 0))(Math.round(u.sh[i] * 1000) / 10)}`, right: `${money(u.used[i])} of ${money(l)}`,
              segs: [[Math.min(u.used[i], l), u.used[i] > l ? "bad" : "c1"], [Math.max(l - u.used[i], 0), "idle"], [Math.max(u.used[i] - l, 0), "bad", "Over"]]
            })), { max: top });
        },
        ctl: [{ k: "e", label: "Exposure written to Country X", min: 20, max: 140, step: 10, fmt: money }, { k: "c", label: "Company market’s share", min: 20, max: 60, step: 5, fmt: pct }],
        goal: {
          say: "Find the company market share that lets the panel write the most to Country X on this split.",
          test: (v) => v.c === 40,
          done: "40%. The company market’s £40m and Syndicate B’s £20m then fill at the same moment, at £100m in total. Elect more and the company market’s limit stops you sooner; elect less and Syndicate B’s does. Like a convoy that sails at the speed of its slowest ship, the panel writes only as much as its tightest limit allows. Whether others may take up a full carrier’s share is for the agreements to say."
        },
        live: (v) => {
          const u = use(v), over = LIM.filter(([, l], i) => u.used[i] > l + 1e-9).map(([n]) => n);
          return over.length ? `**Over the limit:** ${over.join(" and ")}. On this split the panel can write ${money(u.cap)} to Country X, and ${LIM[u.first][0]} is the carrier that stops it.`
            : `Within every limit. ${LIM[u.first][0]} will fill first, at ${money(u.cap)} written in total.`;
        }
      },
      {
        h: "Separate binders, separate results",
        say: "Each carrier has its own binder, so its own result and profit commission (here 20% of profit after 30% of costs). Property treaty and retro are 30% of the company market’s book, 50% of Syndicate A’s, 10% of B’s and all of the consortium’s; other classes run at 50%.",
        scene: (v) => {
          const r = result(v.p);
          return stats([["Profit commission, binder by binder", money(r.sep), "c1"], ["If one pooled calculation", money(r.pooled)], ["Whole book loss ratio", pct(r.lr, 1)]]) +
            bars(r.rows.map((x) => ({ label: x.n, right: `${pct(x.lr)} · ${money(x.pc)}`, segs: [[x.lr, x.lr > 70 ? "bad" : "c1"]] })), { max: 140, marks: [[70, "No commission above 70%"]] });
        },
        ctl: [{ k: "p", label: "Property treaty and retro loss ratio", min: 40, max: 140, step: 10, fmt: pct }],
        goal: {
          say: "Find the property loss ratio at which the consortium’s binder stops paying profit commission (on £100m of premium).",
          test: (v) => v.p === 70,
          done: "70%. The consortium, which writes only property treaty and retro, then earns nothing, while the other binders still pay. Now try 120%: binder by binder, the MGA still earns about £0.5m, where one pooled calculation would pay nothing."
        },
        live: (v) => { const r = result(v.p); return r.sep - r.pooled > 0.005 ? `Binder by binder pays **${money(r.sep - r.pooled)} more** than a pooled calculation would, because the losses on one binder are not set against the profits on another.` : "With every binder in profit, the two calculations agree."; }
      },
      {
        h: "How profit commission is grouped",
        say: "That difference is a negotiation. Capacity providers can ask for profit commission to be grouped across classes or years, or for losses to be carried forward, so that a loss in one place reduces what is paid in another.",
        scene: () => {
          const r = result(120);
          return bars([
            { label: "Binder by binder, property at 120%", right: money(r.sep), segs: [[r.sep, "c1"]] },
            { label: "One pooled calculation", right: money(r.pooled), segs: [[Math.max(r.pooled, 0.001), "idle"]] }
          ], { max: 1 });
        },
        ask: {
          q: "Why might a capacity provider ask for profit commission to be calculated across all the classes it supports, not binder by binder?",
          opts: [
            "So that losses on one class are set against profits on another before the MGA is paid.",
            ["To pay the MGA sooner.", "Grouping usually delays and reduces payment."],
            ["Because Lloyd’s requires it.", "It is a commercial term, agreed between the parties."],
            ["To reduce brokerage.", "Brokerage is unaffected."]
          ],
          a: 0,
          why: "Grouping aligns the MGA with the carrier’s whole result. For FP&A it changes what can be accrued; for capital and reserving it changes which ultimate loss ratios matter; for the capacity provider it is protection against paying for profits in one class while losing in another. It is the difference between paying bonuses team by team and paying on the firm’s whole result: team by team, a good team is paid even in a year the firm loses money."
        }
      },
      {
        h: "In the numbers",
        say: "How capacity is shared shows up in almost every number you report.",
        scene: () => recap([
          "Commission income: each carrier pays its own rate, so allocation changes revenue even when premium does not",
          "Loss ratios: each carrier’s result depends on the risks it receives, not only on underwriting quality",
          "Profit commission: accrued binder by binder, unless the agreements group it",
          "Limit headroom: each carrier’s limits fill at the rate of its share",
          "Reporting: each carrier, and each consortium member, expects figures cut its own way"
        ])
      },
      {
        h: "Questions to ask",
        say: "Questions that connect the panel to each team. Pick a team: each question comes with what a good answer sounds like, and what to ask next if you do not get one.",
        scene: (v) => `<div class="qa-set">${qa(PQ[v.qt][1])}</div>`,
        ctl: [{ k: "qt", label: "Who you are asking", opts: PQ.map((x) => x[0]) }]
      },
      {
        h: "Red flags",
        say: "Signs that the panel arrangement is working against someone.",
        scene: () => recap([
          "The company market’s loss ratio is persistently better than the rest of the panel’s",
          "Elections are recorded after binding, or not at all",
          "One carrier’s limit for a zone or country fills early in the year",
          "Risks seem to follow commission rates rather than the written allocation rules",
          "Profit commission is accrued binder by binder while another binder is losing money",
          "One carrier’s bordereaux are routinely later than the others’"
        ])
      }
    ]
  });
})();
