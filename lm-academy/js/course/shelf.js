/* The reference shelf: topics outside the main path. Each is short, opens with its main points and has no closing
   screens; answers here are not added to the daily review. Steps come from the library (js/chapters). */
(() => {
  const SL = window.SLIP;
  const { use, chk } = SL;

  SL.part({ id: "R", shelf: true, label: "Reference shelf", title: "Outside the main path",
    sub: "Background the course does not need, kept for when a meeting does: contract law, how a slip is placed, the market’s institutions and some worked numbers. Each topic takes a few minutes." });

  const topic = (t) => SL.chapter(Object.assign({ part: "R" }, t));

  /* ---- Law and the contract ---- */
  topic({ id: "ref-insurability", group: "Law and the contract",
    title: "Risk and what can be insured",
    blurb: "Responses to risk, peril and hazard, moral hazard, and the conditions a risk must meet before anyone will insure it.",
    lead: "Underwriters use a precise vocabulary for risk. These steps set it out, and the tests a risk must pass before it can be insured.",
    gist: [
      "A firm can avoid, reduce, retain or transfer a risk. Insurance is one way of transferring it.",
      "A **peril** causes a loss; a **hazard** makes it likelier or worse. Moral hazard comes from the insured’s conduct, and insurance itself can create it.",
      "A risk is insurable when losses are fortuitous, measurable and independent enough to pool, at a premium the client will pay."
    ],
    steps: [
      use("risk", "Responses to risk"),
      use("risk", "Peril and hazard"),
      use("risk", "Physical and moral hazard"),
      use("risk", "The classification of risks"),
      use("risk", "The conditions of insurability"),
      use("risk", "The functions of insurance")
    ] });

  topic({ id: "ref-principles", group: "Law and the contract",
    title: "How an insurance contract is made and ends",
    blurb: "Offer and acceptance, quotations, insurable interest, proximate cause, contribution between insurers, and termination.",
    lead: "An insurance policy is a contract, and the general law of contract decides when it exists, who may claim under it, which losses it pays and when it ends.",
    gist: [
      "A contract needs offer, acceptance of exactly the terms offered, and consideration. A quotation is an offer, open for a limited time.",
      "Only someone with an **insurable interest** may insure, and only losses **proximately caused** by an insured peril are paid.",
      "Where two policies cover the same loss, the insurers share it (**contribution**). A policy ends by expiry, cancellation or fulfilment."
    ],
    steps: [
      use("principles", "The formation of the contract"),
      use("conduct", "Quotations"),
      use("principles", "Insurable interest"),
      use("principles", "Proximate cause"),
      use("principles", "Contribution"),
      use("conduct", "Termination")
    ] });

  topic({ id: "ref-wordings", group: "Law and the contract",
    title: "Wordings: the parties, third parties and interpretation",
    blurb: "Who is insured, joint and composite cover, third parties’ rights, regulatory clauses and side letters, and how courts read a wording.",
    lead: "The wording decides what was actually agreed. These steps cover who it binds, who else can rely on it, and how a court reads it when the parties disagree.",
    gist: [
      "Each insured must be named exactly. On a **composite** policy each insured’s cover stands alone; on a **joint** policy one insured’s misconduct defeats all.",
      "Third parties can enforce a term only if the 1999 Act is not excluded. Against an insolvent insured, the 2010 Act lets the injured party claim from the insurer directly.",
      "A court reads a policy as a reasonable person with both parties’ background knowledge would. Wordings specialists review the whole contract, not just the changes."
    ],
    steps: [
      use("wording", "The parties"),
      use("wording", "Joint and composite insurance"),
      use("law", "Rights of third parties", { h: "Privity of contract" }),
      use("wording", "Rights of third parties"),
      use("wording", "Required clauses and side letters"),
      use("wording", "Interpretation"),
      use("wording", "The wordings specialist")
    ],
    checks: [chk("wording", 1)] });

  topic({ id: "ref-consumers", group: "Law and the contract",
    title: "Consumers, complaints and compensation",
    blurb: "Compulsory insurance and restricted defences, the Consumer Rights Act, the Financial Ombudsman Service and the FSCS.",
    lead: "Where individuals and small businesses are involved, the law adds protections that commercial clients do not get. These matter to an MGA that writes any retail or small-business book.",
    gist: [
      "Compulsory insurances are almost all liability covers, and the insurer’s defences against the injured party are restricted.",
      "The Consumer Rights Act requires terms to be transparent, and unfair terms do not bind the consumer.",
      "Complaints go first to the firm, then to the **Ombudsman**. If an insurer fails, the **FSCS** pays eligible claimants, funded by a levy on the industry."
    ],
    steps: [
      use("law", "Compulsory insurance"),
      use("law", "Restricted defences"),
      use("law", "The Consumer Rights Act 2015"),
      use("regulation", "Complaints and the Ombudsman"),
      use("regulation", "The compensation scheme")
    ] });

  /* ---- The market ---- */
  topic({ id: "ref-placing", group: "The market",
    title: "How a risk is placed on a slip",
    blurb: "The Market Reform Contract, leaders and followers, writing lines, oversubscription and signing down.",
    lead: "Large risks in London are shared among many insurers on one contract. These steps follow a placement from the slip to the final signed lines.",
    gist: [
      "The risk is recorded on the **Market Reform Contract**, in six sections in a fixed order.",
      "The broker agrees terms with a **leader**, then collects lines from **followers** until the slip is full or oversubscribed.",
      "An oversubscribed slip is **signed down** in proportion, unless a line was written “to stand”."
    ],
    steps: [
      use("conduct", "The Market Reform Contract"),
      use("conduct", "Using the structure"),
      use("broking", "Placing the risk"),
      use("broking", "Oversubscription"),
      use("broking", "Signing down"),
      use("broking", "Leaders and followers")
    ],
    checks: [chk("market", 1)] });

  topic({ id: "ref-agency", group: "The market",
    title: "Brokers, agents and their duties",
    blurb: "The broker as the client’s agent, how agency starts and ends, the duties on both sides, agents of the insurer and conduct rules.",
    lead: "Most London business passes through intermediaries. Whose agent each one is decides who is bound by what it says and does.",
    gist: [
      "A broker is the **insured’s** agent. An MGA exercising delegated authority acts as the **insurer’s** agent.",
      "Agency is fiduciary: the agent must act within its authority, with skill and care, in good faith and without secret profit.",
      "The broker’s role continues for the life of the policy: premium and claims money pass through it."
    ],
    steps: [
      use("broking", "The broker as agent"),
      use("broking", "Creation and termination of agency"),
      use("intermediaries", "The duties of agent and principal"),
      use("intermediaries", "Agents of the insurer"),
      use("broking", "The broker’s continuing role"),
      use("intermediaries", "Conduct standards")
    ] });

  topic({ id: "ref-distribution", group: "The market",
    title: "Distribution channels and the cost of delegation",
    blurb: "The routes by which business reaches an insurer, and when delegating authority is cheaper than underwriting each risk.",
    lead: "Choosing what to write includes choosing how to obtain it. These two steps compare the channels, and work out when delegating authority pays.",
    gist: [
      "Business can come direct, through brokers, through tied agents, or through coverholders and MGAs with authority to bind.",
      "Delegation lowers the insurer’s own operating costs and raises its acquisition costs, since the coverholder is paid commission.",
      "It pays for many small, similar risks, where the cost of underwriting each one centrally would exceed the commission."
    ],
    steps: [
      use("distribution", "Distribution channels"),
      use("distribution", "The economics of delegated authority")
    ] });

  topic({ id: "ref-institutions", group: "The market",
    title: "London’s institutions and reach",
    blurb: "Why risks come to London, the market associations, overseas regulation, Blueprint Two and corporate governance.",
    lead: "London is a global market whose business mostly comes from overseas. These steps cover why it comes, who represents the market, and the rules it meets abroad.",
    gist: [
      "Risks come to London for its expertise, capacity, security and willingness to write the unusual.",
      "Each part of the market has an association: the LMA for Lloyd’s managing agents, the IUA for companies, LIIBA for brokers.",
      "Every country decides who may insure risks within it. In the US, London usually writes as a **surplus lines** insurer."
    ],
    steps: [
      use("market", "Why risks come to London"),
      use("framework", "A global market"),
      use("market", "The market associations"),
      use("regulation", "Overseas regulation"),
      use("framework", "Market modernisation"),
      use("framework", "Governance")
    ] });

  topic({ id: "ref-markets", group: "The market",
    title: "Marine, aviation and non-marine",
    blurb: "The market’s traditional divisions, what each one writes, and where reinsurance fits.",
    lead: "London still organises much of its business by the three markets it grew from. Teams, wordings and associations follow the same lines.",
    gist: [
      "**Marine** writes hull, cargo, marine liability and offshore energy. **Aviation** writes hull, liability and products risks arising from flight.",
      "**Non-marine** is everything else: property, construction, onshore energy and liability.",
      "**Reinsurance** cuts across all three: insurers transfer part of the risk they have accepted to other insurers."
    ],
    steps: [
      use("classes", "The three markets"),
      use("classes", "Marine"),
      use("classes", "Aviation"),
      use("classes", "Non-marine"),
      use("classes", "Reinsurance")
    ] });

  /* ---- The numbers ---- */
  topic({ id: "ref-ri-maths", group: "The numbers",
    title: "Quota share and surplus, worked",
    blurb: "Two worked calculations: a claim under a quota share, and a risk ceded under a surplus treaty.",
    lead: "Two short calculations, for when you need to check a reinsurance recovery by hand.",
    gist: [
      "Under a **quota share** the same percentage applies to every risk and every claim, with no threshold.",
      "Under a **surplus** treaty the share ceded depends on the sum insured: what exceeds the retention, up to the treaty’s lines.",
      "Once a risk’s ceded share is set, it applies to every claim on that risk, whatever its size."
    ],
    steps: [
      use("reinsurance", "A quota share calculation"),
      use("reinsurance", "A surplus calculation")
    ] });

  topic({ id: "ref-solvency", group: "The numbers",
    title: "Solvency and Solvency II",
    blurb: "Assets, liabilities and the solvency margin, the three pillars of Solvency II, and the risks beyond insurance risk.",
    lead: "Behind every carrier’s capital figure is a regulatory regime. These steps set out what solvency means and how the regime measures it.",
    gist: [
      "An insurer is solvent when its assets exceed its liabilities; the excess is its solvency margin.",
      "**Solvency II**, now adapted as Solvency UK and run by the PRA, has three pillars: capital, governance, and disclosure.",
      "Capital covers market, credit, liquidity and operational risk as well as insurance risk."
    ],
    steps: [
      use("security", "Solvency"),
      use("security", "Solvency II"),
      use("security", "Risks other than insurance risk")
    ] });

  topic({ id: "ref-statistics", group: "The numbers",
    title: "Averages, probability and return periods",
    blurb: "Why the mean and median disagree for losses, how independent probabilities combine, and what a return period does not mean.",
    lead: "Three ideas that sit under every pricing and catastrophe conversation, each with a model to try.",
    gist: [
      "Losses are skewed: many small claims and a few very large ones, so the mean sits well above the median.",
      "For independent events, the chance that both happen is the product of their chances.",
      "A 1-in-100 event has a 1% chance **each year**. It is not due once a century, and having one this year does not make the next less likely."
    ],
    steps: [
      use("statistics", "Measures of average"),
      use("statistics", "Probability and independence"),
      use("statistics", "Return periods and independence")
    ] });
})();
