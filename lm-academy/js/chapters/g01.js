/* Start here · 1 — How an MGA works */
(() => {
  const { bars, flow, stats, recap, qa } = window.SLIP.kit;

  /* The people round the table. Order sets the map grid: two columns, four rows. */
  const T = [
    { id: "cap", name: "Capacity providers", sub: "Carry the risk", tone: "ink", c: ["Capacity", "providers"],
      owns: "Their own capital and appetite. They grant the binders, set the limits, and decide each year whether to renew, and on what terms.",
      nums: "Return on their capital; loss ratio by underwriting year; exposure against their limits.",
      hear: "“What does this book earn on the capital it uses?”",
      feel: "If the data they receive is late or thin, they cannot run their own reserving, capital models or Lloyd’s returns, and their appetite falls.",
      ins: [["FP&A", "MI, settlement"], ["Exposure mgmt", "Modelled losses"], ["Governance", "Compliance, audits"]],
      outs: [["Underwriting", "Binder limits"], ["Governance", "Binder terms"], ["FP&A", "Commission terms"]] },
    { id: "brk", name: "Brokers", sub: "The client’s agents", tone: "ink", c: ["Brokers"],
      owns: "The client relationship. They place the risk and present claims as the client’s or cedant’s agent, not yours.",
      nums: "Brokerage; premium by broker; how quickly premium reaches you.",
      hear: "“Can you match the lead’s terms on a bigger line?”",
      feel: "If a broker is slow to pay premium over, your cash, and the carriers’, waits with it.",
      ins: [["Clients", "Needs, premium"], ["Underwriting", "Quotes, terms"]],
      outs: [["Underwriting", "Submissions"], ["Claims", "Notifications"], ["FP&A", "Premium, net"]] },
    { id: "uw", name: "Underwriting", sub: "Price and bind", tone: "c1", c: ["Underwriting"],
      owns: "Which risks to write, on what terms and at what price, within the authority the binders give.",
      nums: "Premium; rate change; price against technical price; line sizes; how many quotes are bound.",
      hear: "“Rate is up 8%, but exposure is up too, so it’s flat on a risk-adjusted basis.”",
      feel: "Every other team’s numbers start here. A risk mispriced or misrecorded flows into exposure, reserving, finance and the carriers’ results.",
      ins: [["Brokers", "Submissions"], ["Capacity provs", "Binder limits"], ["Exposure mgmt", "Headroom left"]],
      outs: [["FP&A", "Bordereaux"], ["Exposure mgmt", "Exposure data"], ["Governance", "Referrals"]] },
    { id: "em", name: "Exposure management", sub: "Accumulations, models", tone: "c1", c: ["Exposure", "management"],
      owns: "How much one event could cost, for each carrier and in total, and whether the book stays inside every limit.",
      nums: "Average annual loss; 1-in-100 and 1-in-250 losses; disaster scenario losses; aggregates by zone and country.",
      hear: "“The new model version moved our 1-in-250 by 15%.”",
      feel: "If exposure data is poor, so is every modelled number: the carriers’ capital, their reinsurance and your headroom under each limit all rest on it.",
      ins: [["Underwriting", "Exposure data"], ["Capacity provs", "Limits, appetite"], ["Claims", "Event losses"]],
      outs: [["Underwriting", "Headroom left"], ["Capacity provs", "Modelled losses"], ["Capital & res.", "Event estimates"]] },
    { id: "cr", name: "Capital & reserving", sub: "Ultimates and capital", tone: "c1", c: ["Capital &", "reserving"],
      owns: "What the business written will finally cost, and how much of each carrier’s capital it ties up.",
      nums: "Ultimate loss ratio by underwriting year; IBNR; reserve movements; capital used; return on capital.",
      hear: "“We’ve strengthened the 2024 year by three points on late cyber notifications.”",
      feel: "One movement in an ultimate loss ratio changes profit commission, the carriers’ view of the book and next year’s pricing at the same time.",
      ins: [["Claims", "Claims data"], ["FP&A", "Earned premium"], ["Exposure mgmt", "Event estimates"]],
      outs: [["FP&A", "Ultimate LRs"], ["Capacity provs", "Capital used, LRs"], ["Underwriting", "Loss trends"]] },
    { id: "fpa", name: "FP&A", sub: "Plans, income, cash", tone: "c1", c: ["FP&A"],
      owns: "The MGA’s own plan and results: commission income, profit commission, costs and cash.",
      nums: "Commission income by carrier and class; profit commission accrued and received; costs; EBITDA; cash.",
      hear: "“If the consortium cuts its line by a third, what happens to commission next year?”",
      feel: "FP&A turns everyone else’s numbers into the MGA’s results, so it is often the first to see two teams’ numbers disagree.",
      ins: [["Underwriting", "Bordereaux"], ["Capital & res.", "Ultimate LRs"], ["Capacity provs", "Commission terms"]],
      outs: [["Capacity provs", "MI, settlement"], ["Underwriting", "Plan targets"], ["MGA owners", "Forecasts"]] },
    { id: "gov", name: "Governance", sub: "Underwriting controls", tone: "c1", c: ["Underwriting", "governance"],
      owns: "That every risk is written within authority, recorded correctly and fair to customers, and that the carriers can see that it is.",
      nums: "Referrals; breaches; audit findings and how fast they close; data quality; conduct measures.",
      hear: "“The audit found three risks bound outside the agreed territories last quarter.”",
      feel: "A breach is not only a compliance matter: a carrier may be bound to a risk it never agreed to, and will look to the MGA for the cost.",
      ins: [["Capacity provs", "Binder terms"], ["Underwriting", "Referrals"], ["Auditors", "Findings"]],
      outs: [["Underwriting", "Authorities"], ["Capacity provs", "Compliance, MI"]] },
    { id: "clm", name: "Claims", sub: "Handlers and TPAs", tone: "c1", c: ["Claims"],
      owns: "Handling claims within the authority the carriers give, often through third-party administrators.",
      nums: "Paid and outstanding claims; large losses; how quickly claims are reported and paid.",
      hear: "“We’ve had a notification on the contingency book that could be large.”",
      feel: "Claims data is the raw material of reserving. A late or misclassified claim changes the ultimate loss ratio everyone else is using.",
      ins: [["Brokers", "Notifications"], ["Capacity provs", "Claims authority"], ["Adjusters, TPAs", "Loss reports"]],
      outs: [["Capital & res.", "Claims data"], ["Capacity provs", "Claims bordereaux"], ["Exposure mgmt", "Event losses"]] }
  ];
  const teamFmt = (i) => T[i].name;

  /* The map: every team, with some lit and the rest faded. */
  const map = (on) => flow({
    h: 220, on,
    nodes: T.map((t, i) => ({ id: t.id, x: i % 2 ? 186 : 4, y: 4 + Math.floor(i / 2) * 56, w: 150, label: t.name, sub: t.sub, tone: t.tone }))
  });

  /* A team in the middle, what it receives on the left, what it hands on on the right. */
  const fan = (t) => {
    const col = (list, x, side) => list.map(([label, sub], i) => {
      const n = list.length, top = 82 - (n * 44 + (n - 1) * 12) / 2;
      return { id: `${side}${i}`, x, y: top + i * 56, w: 105, label, sub };
    });
    const L = col(t.ins, 4, "l"), R = col(t.outs, 231, "r");
    const spread = (i, n) => 82 + (i - (n - 1) / 2) * 16;
    return flow({
      h: 164,
      nodes: [...L, ...R, { id: "c", x: 127, y: 4, w: 86, h: 156, label: t.c[0], sub: t.c[1], mid: true, tone: t.tone }],
      edges: [...L.map((n, i) => [n.id, "c", "", { y1: spread(i, L.length) }]), ...R.map((n, i) => ["c", n.id, "", { y0: spread(i, R.length) }])]
    });
  };

  const NUM = [
    ["Premium", ["uw", "brk", "cap", "fpa"], "Written by underwriting, brought in by brokers, limited by the capacity providers’ appetite, and turned into commission income by FP&A. Ask how much of any change is rate, how much exposure and how much new business."],
    ["Loss ratio", ["uw", "clm", "cr", "em"], "Set by underwriting and pricing, reported through claims, projected to ultimate by reserving, and hit by the catastrophes that exposure management models. The same book shows different loss ratios on different year bases, so always ask which basis."],
    ["Costs", ["fpa", "brk", "uw", "gov"], "Brokerage and commission are set by the market and by the binders. The MGA’s own costs are mostly people and systems, and largely fixed. FP&A owns the budget."],
    ["Capital", ["cap", "cr", "em"], "Belongs to the capacity providers. How much the book uses depends on how volatile it is, above all its catastrophe exposure, and on the carriers’ own reinsurance. Capital and reserving estimate it; exposure management drives much of it."],
    ["Return", ["cap", "cr", "fpa", "uw"], "The capacity providers’ return on the capital the book uses decides whether capacity stays. The MGA’s own return is its commission and profit commission, less its costs. Profit commission links the two."]
  ];

  /* Two ways to pay the MGA, per £100 of premium: brokerage £15 and the carrier’s own costs £5 come off first.
     Deal A: 15% flat. Deal B: 10% plus 20% of the carrier’s profit. They pay the same at a 45% loss ratio. */
  const deal = (lr) => {
    const pre = 70 - lr, pc = 0.2 * Math.max(0, pre);
    return { a: 15, ca: 65 - lr, pc, b: 10 + pc, cb: pre - pc };
  };
  const gbp = (x) => { const r = Math.round(x * 10) / 10; return r < 0 ? `−£${-r}` : `£${r}`; };
  const kept = (x) => (x >= 0 ? [[x, "good"]] : [[-x, "bad", "Loss"]]);

  /* Who you are meeting: the questions come from the reference cards. */
  const QT = [["uw", "Underwriting"], ["em", "Exposure"], ["cr", "Reserving"], ["fpa", "FP&A"], ["gov", "Governance"], ["cap", "Carriers"], ["inv", "Investors"], ["clm", "Claims"]];
  const teamQs = (i) => { const t = ((window.SLIP_REF || {}).teams || []).find((x) => x.id === QT[i][0]); return t ? `<div class="qa-set">${t.questions.slice(0, 2).map((x) => qa(x)).join("")}</div>` : ""; };

  window.SLIP.chapters.push({
    id: "mgamap", part: "START",
    title: "How an MGA works",
    blurb: "The whole business on one page: who owns what, what each team needs from the others, and how risk, money, data and decisions move between them.",
    minutes: 12,
    lead: "Every team in an MGA sees the business from its own seat. This chapter puts all the seats on one map and follows what moves between them.",
    aims: [
      "Name the teams in an MGA and its capacity providers, and say what each one owns.",
      "Follow risk, money, data and decisions from client to capacity provider and back.",
      "Place each team’s work in the year.",
      "Say which teams move the five numbers everyone argues about: premium, loss ratio, costs, capital and return."
    ],
    gist: [
      "The MGA decides; its capacity providers carry the risk and the capital.",
      "Risk moves along the chain, money moves both ways, data flows to the carriers, and decisions flow down from their appetite.",
      "Only the MGA sees the whole portfolio, across every carrier.",
      "How the MGA is paid, flat commission or a share of profit, decides how its income moves with the loss ratio.",
      "Each team owns part of five numbers: premium, loss ratio, costs, capital and return.",
      "Problems usually show first as two teams’ numbers that do not agree."
    ],
    checks: [
      { who: "Monthly MI", sit: "At the end of October, property treaty premium is 12% ahead of plan. The rate change is four points worse than plan.", nums: [["Premium", "+12%"], ["Rate", "−4 pts"]],
        q: "Which teams would you talk to, and what would you ask each?",
        a: "**Underwriting:** with rates below plan, the extra premium must be more exposure or new cedants, perhaps in lower layers. How much is rate, exposure and new business, and how much is estimated premium that will adjust later?\n\n**Exposure management:** what has the extra exposure done to modelled losses, and which carrier’s limit is now nearer? **Reserving:** does the plan loss ratio still hold at lower rates? **FP&A:** commission is up, but is profit commission now at risk? **Carriers:** were they expecting this growth?\n\nGood news on premium is often news for someone else: always ask what the premium bought." },
      { who: "A carrier writes", sit: "Syndicate A writes that 18% of the D&F locations in your last bordereau have no coordinates, so its exposure team has had to place them by postcode.",
        q: "Why is this a commercial problem rather than an administrative one, and what would you do?",
        a: "Without coordinates, the syndicate’s catastrophe models place those risks only roughly, so its modelled losses, capital and Lloyd’s returns for your business are less reliable. It may load them for the uncertainty, which makes your book look more expensive to support, and that shows up in capacity and terms at renewal.\n\nAsk exposure management which risks and which underwriters or coverholders lack the data; fix the largest first; agree a date with the syndicate; and ask governance to make coordinates a required field before binding." },
      { who: "Year end", sit: "In December, the 2026 cyber year shows a 35% loss ratio against a 60% plan. The CEO asks whether you can accrue more profit commission.", nums: [["Reported", "35%"], ["Plan", "60%"]],
        q: "What would you say?",
        a: "Not yet. Cyber claims are reported late, and one systemic event can change a year, so a 35% reported loss ratio after twelve months says little about the ultimate. Reserving will hold the year near plan until experience matures, and profit commission should follow reserving’s ultimate, not the reported figure.\n\nAlso ask whether the 60% plan reflects four years of rate cuts. If anything, the risk is that the ultimate ends above plan." }
    ],
    local: ["Who owns the relationship with each of the four capacity providers.", "Which teams on the map are in-house and which are outsourced, such as claims administrators or modelling support.", "The month-end and quarter-end timetable: who sends what to whom, and when."],
    work: ["Draw the map for your own MGA and put one name in each box.", "Pick one number you report and trace it back through every team that touched it."],
    init: { team: 2, lr: 60, num: 0, q: 0 },
    steps: [
      {
        h: "Who is in the room",
        say: "An MGA underwrites with other firms’ capital. Around the table sit the MGA’s own teams, the brokers who bring the business, and the capacity providers whose balance sheets carry the risk.\n\nPick a team.",
        scene: (v) => map([T[v.team].id]),
        ctl: [{ k: "team", label: "Team", min: 0, max: T.length - 1, step: 1, fmt: teamFmt }],
        live: (v) => `**${T[v.team].name}.** ${T[v.team].owns}\n\n**Their numbers:** ${T[v.team].nums}\n\n**You’ll hear:** ${T[v.team].hear}`
      },
      {
        h: "What each team needs, and gives",
        say: "No team works alone. Each depends on what the others send it, and hands something on. Pick a team to see its connections: what arrives on the left, what leaves on the right.",
        scene: (v) => fan(T[v.team]),
        ctl: [{ k: "team", label: "Team", min: 0, max: T.length - 1, step: 1, fmt: teamFmt }],
        live: (v) => `**If it goes wrong:** ${T[v.team].feel}`,
        ask: {
          q: "Who can see the whole portfolio, across every capacity provider at once?",
          opts: [
            ["Each capacity provider.", "Each sees only its own share of the book."],
            "The MGA’s own teams.",
            ["The brokers.", "Each broker sees only its own clients’ business."],
            ["Lloyd’s.", "Lloyd’s sees the syndicates’ shares, not the company market’s."]
          ],
          a: 1,
          why: "Only the MGA sees every risk, every carrier’s share and every accumulation. That is why portfolio management, exposure management and much of the reporting are the MGA’s job, not the carriers’."
        }
      },
      {
        h: "Follow the risk",
        say: "Risk moves along a chain. A client, or a cedant buying reinsurance, goes through a broker; your underwriter binds the risk under a binder; the capacity provider carries it; and its own reinsurers take part of it on.",
        scene: () => flow({
          h: 276,
          nodes: [
            { id: "a", x: 95, y: 4, label: "Client or cedant", sub: "Buys the cover", tone: "ink" },
            { id: "b", x: 95, y: 60, label: "Broker", sub: "The buyer’s agent" },
            { id: "c", x: 95, y: 116, label: "Your underwriter", sub: "Binds, but carries none", tone: "c1" },
            { id: "d", x: 95, y: 172, label: "Capacity provider", sub: "Carries the risk", tone: "c2" },
            { id: "e", x: 95, y: 228, label: "Its reinsurers", sub: "Take part of it on" }
          ],
          edges: [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"]]
        }),
        ask: {
          q: "Your underwriter binds a property catastrophe treaty on the consortium’s capacity. A hurricane causes a full loss. Whose balance sheet pays?",
          opts: [
            ["The MGA’s.", "An MGA normally carries none of the insurance risk. It acts as the capacity providers’ agent."],
            "The consortium’s member syndicates, in their shares, and then their reinsurers.",
            ["The consortium manager’s alone.", "The manager writes on behalf of the members. Each syndicate bears its own share."],
            ["The broker’s.", "The broker is the cedant’s agent and bears none of the risk."]
          ],
          a: 1,
          why: "The decision was yours; the loss is theirs. That separation is why capacity providers care so much about how the MGA underwrites, and why so much of the MGA’s work is showing them. Think of a letting agent who picks tenants for several landlords: the agent chooses, the landlords bear the damage, so they watch the agent’s choices closely."
        }
      },
      {
        h: "When the risk comes back round",
        say: "Reinsurers buy reinsurance too: retrocession. When the same few firms reinsure one another, a loss can travel round the circle and come back. In the late 1980s London’s excess of loss market became so interlinked that losses such as Piper Alpha (1988) passed round it again and again: the LMX spiral.",
        scene: () => flow({
          h: 160,
          nodes: [
            { id: "a", x: 95, y: 4, label: "Reinsurer A", sub: "Retrocedes to B" },
            { id: "b", x: 4, y: 110, label: "Reinsurer B", sub: "Retrocedes to C" },
            { id: "c", x: 186, y: 110, label: "Reinsurer C", sub: "Retrocedes to A", tone: "bad" }
          ],
          edges: [["a", "b", "", { pts: [[93, 26], [79, 26], [79, 108]] }], ["b", "c"], ["c", "a", "", { pts: [[261, 108], [261, 26], [247, 26]] }]]
        }),
        ask: {
          q: "Why does a retro book need to know where its cedants buy their own reinsurance?",
          opts: [
            "To find where the same event could reach it by several routes.",
            ["To check their credit ratings.", "Security matters, but it is not the main point here."],
            ["To set the brokerage.", "Brokerage has nothing to do with it."],
            ["It does not need to.", "Then it cannot see its real accumulation."]
          ],
          a: 0,
          why: "A retro book can be exposed to one event several times over, through cedants that reinsure one another. Much of exposure management for retro is finding those overlapping routes before the event does. It is like owning several funds that all hold the same share: one bad result reaches you through each of them, and you see the total only by looking through the funds."
        }
      },
      {
        h: "Follow the money",
        say: "Money moves the other way. From £100 of premium the broker keeps £15 and the carrier’s own costs take £5. What is left pays the claims, the MGA and the carrier’s profit.\n\nThere are two common ways to pay the MGA. Deal A is a flat 15% commission. Deal B is 10% commission plus 20% of the carrier’s profit. Move the loss ratio and watch who does better.",
        scene: (v) => {
          const d = deal(v.lr), tone = (x, y) => (x > y ? "good" : x < y ? "bad" : "c1");
          return stats([["MGA, deal A", gbp(d.a)], ["MGA, deal B", gbp(d.b), tone(d.b, d.a)], ["Carrier, deal A", gbp(d.ca), d.ca < 0 ? "bad" : ""], ["Carrier, deal B", gbp(d.cb), d.cb < 0 ? "bad" : ""]]) +
            bars([
              { label: "MGA, deal A: 15% flat", right: gbp(d.a), segs: [[d.a, "c1", "Commission"]] },
              { label: "MGA, deal B: 10% and a profit share", right: gbp(d.b), segs: [[10, "c1", "Commission"], [d.pc, "c3", d.pc >= 4 ? "Share" : ""]] },
              { label: "Carrier keeps, deal A", right: gbp(d.ca), segs: kept(d.ca) },
              { label: "Carrier keeps, deal B", right: gbp(d.cb), segs: kept(d.cb) }
            ], { max: 40 });
        },
        ctl: [{ k: "lr", label: "Loss ratio", min: 30, max: 90, step: 5, fmt: (x) => `${x}%` }],
        goal: {
          v: 2,
          say: "Find the loss ratio at which the MGA earns the same under both deals.",
          test: (v) => v.lr === 45,
          done: "45%. Below it deal B pays the MGA more; above it, less. At 45% the carrier keeps £20 either way too: the pot is the same and only its split changes. So which deal each side prefers depends on the loss ratio it expects. An MGA that asks for deal B is backing its own book; a carrier that insists on it is protecting itself against the MGA being wrong. And deal B’s share is paid years later, once the loss ratio is known, so it is worth less today than it looks."
        },
        live: (v) => { const d = deal(v.lr); return `At a ${v.lr}% loss ratio, deal A pays the MGA **${gbp(d.a)}** and deal B **${gbp(d.b)}** (£10 of commission and ${gbp(d.pc)} of profit share). The carrier keeps **${gbp(d.ca)}** under deal A and **${gbp(d.cb)}** under deal B.`; }
      },
      {
        h: "When the money arrives",
        say: "Premium arrives in the first year. Claims are paid over years, slowly on liability-type classes. Profit commission depends on the year’s final result, so it is calculated only once that result is mature, and then adjusted as claims develop.",
        scene: () => bars([
          { label: "Premium", right: "year 1", segs: [[1, "c1", "In"], [5, "none"]] },
          { label: "Claims paid", right: "years 1 to 6", segs: [[6, "soft2", "Paid out over several years"]] },
          { label: "Profit commission", right: "from year 3 or 4", segs: [[2.5, "none"], [1, "c3", "First"], [2.5, "soft1", "Adjusted"]] }
        ], { max: 6, marks: [[1, "End of year 1"], [3, "Year 3"]] }),
        ask: {
          q: "When does profit commission on the 2025 underwriting year usually turn into cash for the MGA?",
          opts: [
            ["At the end of 2025.", "Most of the year’s claims are still to come."],
            "Years later, once the year’s result is mature, and then it may be adjusted.",
            ["When the binder is signed.", "Nothing has been earned at that point."],
            ["Monthly, as premium is earned.", "That is how earned premium works, not profit commission."]
          ],
          a: 1,
          why: "The timing is set in each agreement. Until then, FP&A must judge how much, if any, to recognise, using reserving’s view of the ultimate loss ratio. A reserve movement years later can still change it. Think of it as an earn-out: the payment depends on results known only years later, so the books carry an estimate that is remeasured as they develop."
        }
      },
      {
        h: "Follow the data",
        say: "Carriers cannot see the risks. Everything they know arrives as data from the MGA: risk and premium bordereaux, claims bordereaux, exposure data for their models, and management information. They rely on it for their own reserving, capital and Lloyd’s returns.",
        scene: () => fan({
          c: ["Capacity", "providers"], tone: "ink",
          ins: [["Underwriting", "Risk bordereaux"], ["Claims", "Claims bordereaux"], ["Exposure mgmt", "Exposure data"]],
          outs: [["Reserving", "Ultimate losses"], ["Capital model", "Capital needed"], ["Lloyd’s returns", "Syndicates only"]]
        }),
        ask: {
          q: "A syndicate must report its realistic disaster scenario losses to Lloyd’s. For business written through your MGA, where does the input come from?",
          opts: [
            "Your exposure data.",
            ["Lloyd’s own models.", "Lloyd’s sets the scenarios; each syndicate must estimate its own losses."],
            ["The brokers.", "Brokers do not hold your bound exposure."],
            ["The syndicate’s other business.", "It needs this business’s exposure too."]
          ],
          a: 0,
          why: "Poor exposure data makes the carrier’s own returns unreliable. That is why data quality is a capacity issue, not an administrative one."
        }
      },
      {
        h: "Follow the decisions",
        say: "Decisions flow down from the capacity providers’ appetite. Binders set classes, territories and limits; governance turns them into individual authorities; underwriters decide within them. Results flow back up and shape next year’s terms.",
        scene: () => flow({
          h: 220,
          nodes: [
            { id: "cap", x: 4, y: 4, label: "Capacity providers", sub: "Appetite and capital", tone: "ink" },
            { id: "bin", x: 4, y: 60, label: "The binders", sub: "Classes, territories, limits" },
            { id: "gov", x: 4, y: 116, label: "Governance", sub: "Authorities, referrals", tone: "c1" },
            { id: "uw", x: 4, y: 172, label: "Underwriting", sub: "Decides within them", tone: "c1" },
            { id: "res", x: 186, y: 172, label: "Results", sub: "Reserving and FP&A", tone: "c1" },
            { id: "ren", x: 186, y: 60, label: "Renewal", sub: "Next year’s terms", tone: "c2" }
          ],
          edges: [["cap", "bin"], ["bin", "gov"], ["gov", "uw"], ["uw", "res"], ["res", "ren"], ["ren", "cap", "", { pts: [[261, 58], [261, 26], [156, 26]] }]]
        }),
        ask: {
          q: "Your cyber underwriter wants to go above the binder’s per-risk limit for an excellent risk. Who can agree it?",
          opts: [
            ["The underwriter, if the risk is good enough.", "Authority does not grow with the quality of the risk."],
            ["The MGA’s governance team.", "Governance can narrow authority, but it cannot widen what the carrier granted."],
            "Only the capacity provider, by referral or by changing the binder.",
            ["The broker.", "The broker acts for the client."]
          ],
          a: 2,
          why: "Authority flows from the capacity provider. The MGA can grant less than the binder allows, never more. Anything outside it needs the carrier’s agreement, usually through a recorded referral."
        }
      },
      {
        h: "The year, month by month",
        say: "Each team works to a calendar. Treaty and retro reinsurance renews mostly at 1 January, with more at 1 April, 1 June and 1 July. Lloyd’s syndicates plan the next year from about April and submit plans by early September. Reporting runs quarterly. Results take years to settle.",
        scene: () => bars([
          { label: "Treaty and retro renewals", right: "Jan, Apr, Jun, Jul", segs: [[1, "c2"], [2, "none"], [1, "c2"], [1, "none"], [2, "c2"], [5, "none"]] },
          { label: "Syndicates plan next year", right: "about Apr to Nov", segs: [[3, "none"], [8, "c3"], [1, "none"]] },
          { label: "Quarterly reporting", right: "Mar, Jun, Sep, Dec", segs: [[2, "none"], [1, "c1"], [2, "none"], [1, "c1"], [2, "none"], [1, "c1"], [2, "none"], [1, "c1"]] },
          { label: "Writing the year’s business", right: "all year", segs: [[12, "soft1"]] }
        ], { max: 12, marks: [[3, "Apr"], [6, "Jul"], [9, "Oct"]] }),
        ask: {
          q: "Why are your property treaty and retro underwriters busiest in November and December?",
          opts: [
            "Most of their business renews at 1 January.",
            ["That is when catastrophes happen.", "Atlantic hurricanes peak from August to October."],
            ["Lloyd’s requires it.", "Renewal dates follow the cedants’ own years."],
            ["Brokers close their books in December.", "The renewal date belongs to the treaty, not the broker."]
          ],
          a: 0,
          why: "Most treaties renew on 1 January, so pricing, capacity and exposure decisions bunch into the last weeks of the year. Exposure management and FP&A feel the same peak, and the carriers need their capacity agreed before it."
        }
      },
      {
        h: "Five numbers everyone argues about",
        say: "Most conversations come back to five numbers: premium, loss ratio, costs, capital and return. Each has an owner, but several teams move it. Pick a number to see who moves it.",
        scene: (v) => map(NUM[v.num][1]),
        ctl: [{ k: "num", label: "Number", min: 0, max: NUM.length - 1, step: 1, fmt: (i) => NUM[i][0] }],
        live: (v) => `**${NUM[v.num][0]}.** ${NUM[v.num][2]}`,
        ask: {
          q: "Which of the five does a capacity provider weigh most when deciding whether to renew a binder?",
          opts: [
            ["Premium.", "Volume matters only if it earns a return."],
            ["The MGA’s costs.", "Those are the MGA’s concern, unless they show up in the price."],
            "The return the book earns on the capital it uses, over several years.",
            ["Last year’s loss ratio alone.", "One year says little, especially on catastrophe-exposed classes."]
          ],
          a: 2,
          why: "Capital is the capacity provider’s scarce resource. A book that earns too little on it, judged across good and bad years, loses its capacity however large it is."
        }
      },
      {
        h: "Your panel",
        say: "Your MGA has four sources of capacity: a company market that may take any risk first (a right of first refusal), two Lloyd’s syndicates, and Lloyd’s consortia, in which several syndicates pool capacity under one leader. How risks are shared between them shapes every team’s numbers.",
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
          q: "Why might the two syndicates watch the company market’s first-refusal choices closely?",
          opts: [
            "Because those choices decide which risks reach them.",
            ["Because the company market sets their prices.", "Each carrier agrees its own terms with the MGA."],
            ["Because Lloyd’s must approve each choice.", "Lloyd’s does not approve individual allocations."],
            ["They have no reason to.", "They have a strong one: see the next chapter."]
          ],
          a: 0,
          why: "If the company market can choose the risks it likes best, the rest of the panel may be left with the less attractive ones. The next chapter puts numbers on it."
        }
      },
      {
        h: "Questions to ask",
        say: "Every team owns part of the picture. Pick who you are meeting: each question comes with what a good answer sounds like, and what to ask next if you do not get one. The reference cards hold the full set, with red flags.",
        scene: (v) => teamQs(v.q),
        ctl: [{ k: "q", label: "Who you are meeting", opts: QT.map((x) => x[1]) }]
      }
    ]
  });
})();
