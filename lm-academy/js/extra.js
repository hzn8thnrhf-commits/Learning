/* Scenario checks and the two closing prompts for each chapter. Kept apart from the chapters so their saved answers stay aligned. */
(() => {
  const K = (who, sit, q, a, nums) => ({ who, sit, q, a, nums });
  window.SLIP.extra = {
    risk: {
      checks: [
        K("Board question", "A director asks why the space book, with about 40 policies, is judged on a five-year average when the D&F book, with about 2,000, is judged year by year.", "How would you explain the difference?",
          "Pooling. The more risks in a pool, and the more independent they are, the more predictable the total. Two thousand D&F risks across many sites give a loss ratio that moves little from year to year, catastrophes aside. Forty satellites, each insured for tens or hundreds of millions, do not: one failure can move the year by tens of points, as SpainSat NG-2 did in 2025.\n\nSo a small, lumpy book needs a longer yardstick, and its plan should carry an explicit allowance for large losses rather than assume an average year."),
        K("Underwriting committee", "A cyber underwriter wants to quote for a client with no offline backups and no multi-factor authentication, at a 40% higher rate.", "Which ideas from this chapter apply, and what would you ask?",
          "Peril and hazard: the peril is the attack; the missing backups and authentication are hazards that make a loss likelier and larger. Price can pay for some hazard, but not for a loss that is close to certain, which fails the tests of insurability.\n\nAsk what the client must fix before cover starts, what retention applies, whether the carrier’s appetite allows clients below its minimum controls, and how the 40% was worked out.")
      ],
      local: ["How our plan sets an allowance for large and catastrophe losses in each class.", "Which classes our carriers judge over several years rather than one."],
      work: ["Take the smallest class by policy count and look at five years of loss ratios. How much did the one or two largest losses drive them?", "In your next variance commentary for one class, separate everyday (attritional) losses from large ones."]
    },
    principles: {
      checks: [
        K("Claims update", "A D&F client declared its buildings at £40m. After a £10m fire, the adjuster finds they were worth £60m. The policy has an average clause.", "What does the carrier pay, and what does it tell you about the book?",
          "Average scales the claim by the share of value insured: £40m ÷ £60m × £10m = £6.7m. The client bears the other £3.3m.\n\nFor the book it is a warning. If one client understated values, others may have too: premium, charged on declared values, is then too low, and so are the modelled catastrophe losses. Ask underwriting how values are checked at renewal, and exposure management whether it loads for under-insurance.",
          [["Declared", "£40m"], ["True value", "£60m"], ["Fire loss", "£10m"]]),
        K("Recoveries", "Syndicate A has paid $5m on a hull claim after a collision the other ship caused. Claims thinks most of it can be recovered.", "Which principle applies, and how should the recovery show in reserves and profit commission?",
          "Subrogation: having paid, the insurer takes over the client’s right to recover from the party at fault.\n\nA recovery cuts the net loss, but only once it is likely and can be measured. Reserving should hold the claim and a separate, prudent estimate of the recovery, and profit commission should use reserving’s figure, not the hoped-for one. Ask claims for the legal view and the likely timing.")
      ],
      local: ["Whether our D&F wordings carry an average clause, and how insured values are checked.", "How claims tracks recoveries and salvage, and who decides when to book them."],
      work: ["Find one large claim with a recovery in progress and trace how it shows in reserving’s numbers.", "Ask a claims handler for a recent case where the cause of a loss was disputed, and what decided it."]
    },
    classes: {
      checks: [
        K("New business", "A broker offers your marine underwriter a stock throughput policy: cargo in transit and in warehouses, most of it in Florida and Texas.", "Which market is this, and what exposure does it bring?",
          "It is written in the marine market, but goods sitting in warehouses face the same hurricanes as the property book. So a marine policy adds to property catastrophe accumulations.\n\nAsk how much value sits in each warehouse and zone, whether exposure management counts it in the Florida and Texas aggregates alongside D&F and treaty, and whether the carriers’ windstorm limits include it."),
        K("New starter", "A colleague asks why the MGA reports aviation, marine and property treaty separately when it is all insurance.", "Give three reasons that matter to finance.",
          "**Different drivers.** Aviation and space turn on a few large losses; marine mixes everyday cargo claims with large casualties; treaty turns on catastrophes. Blended, they hide what moved the result.\n\n**Different carriers and terms.** Classes sit on different binders with different commission and profit commission, so the MGA’s income depends on each.\n\n**Different timing.** Liability claims and some treaty losses take years to settle; cargo is quick. Earning, reserving and cash all differ.")
      ],
      local: ["Which classes sit on which binders and carriers.", "How we report classes that overlap, such as cargo stored in warehouses."],
      work: ["Sort the MGA’s classes into first-party, third-party and reinsurance. Which are mixed?", "Pick one class and find its three largest exposures. Are any counted in another class’s aggregates too?"]
    },
    cycle: {
      checks: [
        K("Plan review", "It is December 2026. Property catastrophe reinsurance prices are expected to fall about 10% at 1 January. The draft plan for property treaty assumes flat rates and 12% premium growth.", "What would you challenge?",
          "Flat rates contradict the market. If rates fall 10%, growing premium by 12% needs about 24% more exposure (1.12 ÷ 0.90), bought at lower prices, probably in lower layers or from new cedants.\n\nAsk what rate change is assumed by segment, where the extra exposure comes from, whether the carriers’ limits allow it, and what the plan loss ratio becomes at lower rates. In a softening market, discipline often means planning for less premium, not more.",
          [["Market", "−10%"], ["Plan rate", "0%"], ["Plan premium", "+12%"]]),
        K("Investor question", "An investor asks why the political violence book grew 25% in 2026 while terrorism prices were falling.", "What might explain it, and what would you check?",
          "Two markets inside one class. The 2026 Middle East conflict pushed up demand and prices for war and political violence cover in the region, while terrorism prices elsewhere kept falling.\n\nCheck how much of the growth came from conflict regions (higher price, higher risk), whether the carriers’ country limits allow it, how much of the 2026 conflict losses fell on the book, and whether reinsurance costs rose with the price.")
      ],
      local: ["What rate assumptions our plan uses for each class, and where they come from.", "Which classes our carriers think are underpriced."],
      work: ["Compare your plan’s rate assumptions with the market notes on the class cards. Where do they differ most?", "Chart five years of rate change and loss ratio for one class and look for the cycle."]
    },
    market: {
      checks: [
        K("Cash query", "FP&A notices that premium on a large energy risk written in March has not arrived by July. The broker says the client has paid.", "Where might the money be, and what would you ask?",
          "Premium moves from the client to the broker, which passes it to the insurers, for Lloyd’s syndicates through central settlement, often on agreed credit terms. The MGA’s commission comes out of that premium.\n\nAsk what payment terms the slip sets, when the broker received the money, whether it has been settled to the carriers, and when the binder says the MGA is paid. A large, old balance with one broker is a credit risk as well as a cash problem."),
        K("Strategy day", "A director suggests the MGA should lead more risks rather than follow, to win more business.", "What changes for the MGA and its carriers if it leads?",
          "The leader sets terms and price, and usually agrees claims for the followers within set limits. Leading needs experienced underwriters, claims capability and carriers willing to stand behind the MGA’s terms. In return it brings influence with brokers and more control over price.\n\nFor finance: higher costs, possibly larger lines and better terms, and more reputational risk with carriers. Ask whether the binders allow the MGA to lead, in which classes, and what the carriers would want to see first.")
      ],
      local: ["Our settlement terms with the main brokers, and how long premium usually takes to arrive.", "In which classes we lead, and in which we follow."],
      work: ["Ask FP&A for the oldest premium balances, by broker.", "Find one slip the MGA led and one it followed, and compare who agreed the claims."]
    },
    regulation: {
      checks: [
        K("New customers", "The product recall book has started insuring small food businesses as well as large manufacturers.", "What regulatory questions does that raise?",
          "Small businesses may be able to take complaints to the Financial Ombudsman Service, and the FCA’s rules on fair value and good customer outcomes weigh more heavily. The carriers will want to know the MGA’s product governance covers them.\n\nAsk whether the wordings, sales and claims handling suit smaller customers, whether a fair value assessment has been done, whether the binders allow these customers, and how complaints would be handled."),
        K("Expansion", "Underwriting wants to write US D&F on the company market’s capacity, through the existing binder.", "What must be in place first?",
          "The carrier must be able to write in each US state: either licensed there (admitted) or eligible to write surplus lines through a licensed surplus lines broker. Lloyd’s has its own US arrangements; a company market needs its own.\n\nAsk whether the company market has the licences or eligibility, whether the binder includes the US, who handles surplus lines tax and filings, and what it adds to cost.")
      ],
      local: ["Which of our customers could use the Financial Ombudsman Service.", "Which territories each binder allows, and how each carrier is licensed there."],
      work: ["Ask governance for the latest fair value assessment and read its summary.", "Pick one overseas territory and find out how premium tax is paid there."]
    },
    controls: {
      checks: [
        K("Claim payment", "A claim arrives on a cargo policy for goods damaged in a Gulf port. The cargo owner’s parent company has just been added to a sanctions list.", "What should happen before anything is paid?",
          "Screening is repeated at payment, not only at inception: paying a sanctioned party is prohibited even if the policy was valid when written. Most wordings carry a sanctions clause that suspends the insurer’s obligation.\n\nRefer the claim to compliance and pay nothing until it is cleared or a licence is granted. Finance keeps the claim reserved but flags that payment is blocked."),
        K("Data request", "A carrier asks for full bordereaux, including policyholders’ personal details, to run its own analysis.", "What would you check before sending them?",
          "Data protection: share only what the purpose needs, on a lawful basis, under a data sharing agreement. Carriers have a real need for risk data, but personal data, such as named individuals in contingency or cyber, should be kept to a minimum.\n\nAsk the carrier what it needs and why, check the binder’s data clauses, and involve the data protection officer.")
      ],
      local: ["How and when our policies and claims are screened against sanctions lists.", "What personal data our bordereaux contain, and who receives them."],
      work: ["Ask compliance how many payments screening stopped last year.", "Take one bordereau and mark which fields are personal data."]
    },
    broking: {
      checks: [
        K("Plan against actual", "Your energy underwriter wrote a 10% line on a refinery, and the forecast used that line. The slip ended 125% subscribed.", "What line will be signed, and what does it mean for the forecast?",
          "Lines are signed down in proportion: 10% ÷ 1.25 = 8%. Premium on this risk will be a fifth lower than written.\n\nIf the forecast uses written lines, it overstates premium whenever slips are oversubscribed. Ask underwriting to forecast on expected signed lines, and track the signing-down ratio by class.",
          [["Written line", "10%"], ["Slip filled", "125%"], ["Signed line", "?"]]),
        K("Claim delay", "A broker says a client’s claim is stuck: the leader has agreed it, but your underwriter, a follower, has not.", "What might be happening, and what would you ask?",
          "Under the market’s claims agreements, the leader agrees claims for followers within set limits; above them, or on some risks, followers must agree too. Or the MGA may have reserved its position on cover.\n\nAsk claims who must agree this claim, whether it is above the leader’s authority, and why the MGA is holding back. Delay can cost the broker relationship and lead to complaints.")
      ],
      local: ["In which classes slips are often oversubscribed, and how the forecast allows for it.", "Who agrees claims on risks the MGA follows."],
      work: ["Compare written and signed lines on three recent risks.", "Ask an underwriter how they decide whether to follow a particular leader."]
    },
    reinsurance: {
      checks: [
        K("A carrier’s reinsurance", "Syndicate A has a $30m gross loss on an energy risk your MGA wrote. Its quota share takes 40%; then a per-risk excess of loss covers $10m above $5m of what it keeps.", "What does the syndicate keep, and why does your large-loss record matter to it?",
          "Quota share first: $12m ceded, $18m kept. Excess of loss: $18m − $5m = $13m above the retention, capped at $10m, so $10m is recovered. The syndicate keeps $8m.\n\nIts net result rests on that reinsurance. Your large losses drive what the excess of loss costs it next year and whether its reinsurers stay, so it watches the frequency of large losses on your book.",
          [["Gross loss", "$30m"], ["Quota share", "40%"], ["Retention", "$5m"], ["XoL limit", "$10m"]]),
        K("Your cyber book", "The company market cedes 50% of your cyber book to a quota share reinsurer, which pays it a 30% ceding commission. The MGA’s commission is 25%.", "What does the reinsurance do for the carrier, and why should you care about the reinsurer?",
          "It halves the carrier’s exposure and capital, and the 30% ceding commission more than covers the 25% it pays the MGA on the ceded half.\n\nBut the reinsurer is a silent partner in your book. If it cuts its share or commission at renewal, the carrier’s appetite for your cyber book changes with it. Ask when the quota share renews and how the reinsurer views your business.")
      ],
      local: ["What reinsurance each carrier buys that covers our business, and when it renews.", "Whether any carrier’s reinsurance limits our line sizes."],
      work: ["Ask one carrier contact what reinsurance protects the business you write for them.", "Rework the first check with a 60% quota share and see how the net loss changes."]
    },
    security: {
      checks: [
        K("Downgrade", "The company market, which holds first refusal, is downgraded from A to A−. Many brokers’ clients require insurers rated at least A−.", "What should the business plan for?",
          "One more notch would take it below many brokers’ minimum and stop much of the business it is offered. Some binders and policies also allow cancellation on a downgrade.\n\nPlan now: which syndicates or consortium members could take more, whether their limits allow it, on what commission terms, and how long it would take. Lloyd’s capacity shares one market rating and the chain of security, which is why it can step in."),
        K("Board question", "A board member asks whether policyholders are safe if one of your syndicates fails.", "How would you answer?",
          "Lloyd’s chain of security: first the syndicate’s premium trust funds, then its members’ funds at Lloyd’s, then the Central Fund and Lloyd’s other central assets. Every Lloyd’s policy has the whole chain behind it.\n\nFor the MGA the bigger risk is commercial: losing a syndicate’s capacity, not its policyholders going unpaid.")
      ],
      local: ["Each carrier’s rating, and the downgrade clauses in our binders.", "The security requirements of our largest brokers."],
      work: ["Check the current rating of each carrier on the panel.", "Find what our binders say happens if a carrier is downgraded."]
    },
    law: {
      checks: [
        K("Tax", "A UK contingency policy has a premium of £50,000 before insurance premium tax.", "How much tax applies, and how should finance treat it?",
          "At the standard rate of 12%, £6,000, paid by the policyholder on top of the premium and passed to HMRC. Some business is exempt, including reinsurance and some commercial aviation and marine risks.\n\nThe tax is not revenue: it is shown separately in the bordereaux and paid over on time. Check which of the MGA’s classes are exempt and who files the returns."),
        K("Accountability", "A carrier’s audit finds the MGA bound risks outside the binder’s territories for six months.", "Who is personally accountable?",
          "Under the Senior Managers and Certification Regime, the senior manager responsible for underwriting can be held to account if they did not take reasonable steps to prevent it. The firm’s responsibilities map shows who.\n\nAsk who holds the responsibility, what steps were taken, how the breach was reported to the carrier, and whether the regulator must be told.")
      ],
      local: ["Which of our classes are exempt from premium tax, and who files the returns.", "Who holds the senior manager responsibilities for underwriting and claims."],
      work: ["Find the premium tax lines in one bordereau and check they reconcile.", "Read the MGA’s responsibilities map."]
    },
    intermediaries: {
      checks: [
        K("Cash", "A broker holds £3m of premium owed to your carriers. Its terms of business with them include risk transfer.", "If the broker failed tomorrow, who would bear the loss?",
          "With risk transfer, money the client pays the broker counts as paid to the insurer. So the carriers, not the clients, would bear the loss, and the MGA’s commission on that premium would be at risk too.\n\nAsk which brokers have risk transfer, how much each holds, and how quickly they settle. Large, slow balances with one broker are a credit risk."),
        K("A chain of brokers", "A political violence risk in the Middle East reaches your MGA through a local producing broker and a London placing broker.", "What does finance need to know about this chain?",
          "Each intermediary takes brokerage, so check the total and the premium net of it. The local broker may hold premium for months. Sanctions and anti-bribery checks must cover everyone in the chain. Premium and claims both pass through two parties, adding delay.\n\nAsk for the total brokerage, who holds money and for how long, and whether due diligence covers the local broker.")
      ],
      local: ["Which brokers have risk transfer with our carriers.", "How long premium takes to arrive from each region."],
      work: ["Ask FP&A for brokerage as a share of premium, by class.", "Trace every intermediary on one overseas risk."]
    },
    underwriting: {
      checks: [
        K("Treaty premium", "A property treaty has a deposit premium of $2m, adjustable at 1.5% of the cedant’s actual premium income. The cedant’s income comes in at $150m.", "What is the final premium, and what does it mean for the numbers?",
          "1.5% × $150m = $2.25m, so a further $0.25m is due. If only the deposit was booked, written premium rises when the adjustment is booked, possibly in a later year.\n\nAsk how estimated premium income is set and how adjustments are booked, and look at the history: does this cedant usually come in above or below its estimate?",
          [["Deposit", "$2.0m"], ["Rate", "1.5%"], ["Cedant income", "$150m"]]),
        K("Reserve review", "Reserving proposes holding the newest cyber year at its plan loss ratio of 60%, although early claims look low.", "Why is that reasonable, and when would you challenge it?",
          "Early claims are a poor guide in cyber: ransomware and liability claims take time to be reported, and one systemic event can change the year. Holding the plan figure avoids releasing reserves too soon.\n\nChallenge it if the 60% ignores how far rates have fallen since it was set, or if older, more mature years have also run well below expected.")
      ],
      local: ["Which treaties have adjustable premium, and how adjustments are booked.", "How long reserving holds new years at plan loss ratio, by class."],
      work: ["Ask for last year’s premium adjustments on treaty business, by cedant.", "Ask reserving which class’s newest year it is least sure of, and why."]
    },
    conduct: {
      checks: [
        K("Disclosure", "After a large fire, the D&F underwriter learns the client did not disclose an earlier fire at the same site. The carrier would have charged 20% more had it known.", "What remedy applies under the Insurance Act 2015?",
          "If the failure was neither deliberate nor reckless, and the insurer would have charged more, the claim is paid in proportion: £100k ÷ £120k × £5m = £4.17m.\n\nIf it was deliberate or reckless, the insurer can avoid the policy and keep the premium. Claims should reserve for the likely outcome, not the one it hopes for.",
          [["Claim", "£5m"], ["Premium", "£100k"], ["If disclosed", "£120k"]]),
        K("Documentation", "Governance reports that 15% of risks bound last month had no complete contract wording at inception.", "Why does this matter financially?",
          "Contract certainty means agreeing and recording the terms before cover starts. Without it, coverage disputes are likelier and costlier, claims may be paid on terms the carrier never meant, and audits will flag it.\n\nAsk which classes and underwriters are involved, the plan to clear the backlog, and whether any claims have arisen on the incomplete risks.")
      ],
      local: ["How underwriting records what was disclosed at placement.", "Our measure of contract certainty, and its target."],
      work: ["Ask claims for a recent case where non-disclosure reduced a claim.", "Ask governance for contract certainty figures for the last six months."]
    },
    delegated: {
      checks: [
        K("Carrier audit", "Syndicate B’s audit rates your claims handling well but finds bordereaux often late and with errors.", "Why would the syndicate treat this as a capacity issue?",
          "It relies on the bordereaux to know what it has written, to reserve, to model exposure and to report to Lloyd’s. Late or wrong data stops it running its own business properly and can put it in breach of Lloyd’s requirements. It also hints at weak controls elsewhere.\n\nExpect an action plan, closer monitoring, and possibly less capacity or tighter terms at renewal."),
        K("New class", "Underwriting wants to write contingency on a Lloyd’s consortium that does not yet cover the class.", "What has to happen before the MGA can bind?",
          "The consortium leader must agree to add the class to the binder, with authority, limits, territories and reporting set out. The MGA’s approval as a Lloyd’s coverholder must cover the class. Governance sets authorities and referral rules; finance sets up commission and reporting.\n\nAsk how long each step takes: binding before all are done is a breach.")
      ],
      local: ["Each carrier’s audit schedule and latest findings.", "Our bordereaux deadlines by carrier."],
      work: ["Read the latest audit report from one carrier.", "Ask operations how often bordereaux are late, and why."]
    },
    claims: {
      checks: [
        K("Large claim", "A construction claim of $12m arrives on a policy with a $2m deductible and an $8m limit.", "What does the policy pay, and what does the case tell you?",
          "$12m − $2m = $10m above the deductible, capped at $8m. The policy pays $8m; the client bears $4m.\n\nFor reserves, the claim is $8m gross, before any reinsurance. For the book, count how many claims reach the limit: if many do, limits may be too low for the values insured.",
          [["Loss", "$12m"], ["Deductible", "$2m"], ["Limit", "$8m"]]),
        K("Cyber exposure", "Your cyber policies are claims-made with a retroactive date. A carrier asks what it is still exposed to on the 2025 policies, which have expired.", "What is the answer?",
          "Claims-made cover responds to claims first made during the policy period, for events after the retroactive date, plus any extended reporting period. Later claims fall on the renewal, if there is one.\n\nSo the exposure is claims made in 2025 not yet reported to the MGA, plus development on known claims. That is shorter than losses-occurring cover, but still needs a reserve for claims not yet reported.")
      ],
      local: ["Our claims authority by carrier, and when claims must be referred.", "Which classes are claims-made and which losses-occurring."],
      work: ["Ask claims for the five largest open claims and how each reserve was set.", "Find one policy with a retroactive date and work out what it covers."]
    },
    framework: {
      checks: [
        K("Lloyd’s oversight", "Your syndicates say Lloyd’s has challenged their plans to grow classes that have performed poorly.", "Why would Lloyd’s intervene, and what does it mean for the MGA?",
          "Lloyd’s reviews each syndicate’s plan and capital, because every syndicate shares the market’s chain of security and reputation. It can limit growth in classes it thinks underpriced or poorly run.\n\nFor the MGA, syndicate capacity may be cut or made conditional. The plan should show each class’s performance and any remediation. Ask which classes were flagged, and why."),
        K("EU client", "A European airline wants cover through your MGA.", "How is EU business written since the UK left the EU?",
          "Lloyd’s writes EU risks through Lloyd’s Insurance Company, its Brussels subsidiary, which holds EU authorisation and reinsures the business back to the syndicates. Company markets use their own EU subsidiaries.\n\nCheck that the binder covers EU business through the right entity, and how premium and commission flow.")
      ],
      local: ["What Lloyd’s thinks of our syndicates’ plans for our classes.", "How we write EU business, and through which entities."],
      work: ["Ask the syndicates what Lloyd’s focused on this planning season.", "Find how much of our premium comes from the EU."]
    },
    wording: {
      checks: [
        K("Wording change", "To win business, an underwriter deletes the communicable disease exclusion from a contingency policy.", "What should finance and governance ask?",
          "Removing an exclusion widens cover. The carrier may not have agreed it, so it may be outside authority. It also creates systemic exposure: one pandemic could hit every policy without the exclusion.\n\nAsk whether the carrier approved it, what extra premium was charged, how many policies carry the change, and what the total exposure is."),
        K("Interpretation", "A broker argues that an unclear clause in a product recall policy should be read in the client’s favour.", "How would a court approach it?",
          "Courts read the policy as a whole, giving words their ordinary meaning in context, as a reasonable person with the parties’ background knowledge would. Only if real ambiguity remains might it be read against the party that drafted it, usually the insurer.\n\nUnclear wordings cost money. Ask claims whether the clause has caused disputes before, and whether underwriting will fix it at renewal.")
      ],
      local: ["Who approves changes to model wordings, and how they are recorded.", "Which clauses cause the most disputes."],
      work: ["Compare one class’s wording with the market model wording.", "Ask claims which wording issue cost most this year."]
    },
    appetite: {
      checks: [
        K("Appetite", "A carrier’s appetite statement allows no more than 10% of its capital to be lost in a 1-in-200 Gulf of Mexico windstorm. Your energy book’s modelled loss is 7% of its capital.", "What would you ask?",
          "How much of the 10% the carrier gives your MGA: it has other business exposed to the same storm. Whether the 7% uses the latest model and the full year’s plan. And when the early warning triggers.\n\nSeven per cent may be fine alone, but if the carrier’s total is near ten, your headroom is smaller than it looks.",
          [["Carrier limit", "10%"], ["Your book", "7%"], ["Warning at", "8%"]]),
        K("Breach", "Exposure management reports that the terrorism book’s London aggregate went 5% over its limit after two risks were bound.", "What should happen next, and who acts?",
          "The first line, underwriting, stops writing in the zone and proposes a fix: reinsurance, smaller lines or more limit from the carrier. The second line, risk and governance, records the breach, checks the fix and reports to the carrier. The third line, internal audit, later tests whether the controls work.\n\nAsk why the check before binding did not stop it, how quickly it will be cured, and whether the carrier has been told.")
      ],
      local: ["Each carrier’s appetite statement and the limits it sets for us.", "Our early warning levels, and who receives them."],
      work: ["Find the limit closest to being breached today.", "Ask risk how the last breach was handled and how long it took to cure."]
    },
    capital: {
      checks: [
        K("Carrier review", "Syndicate A says your cyber and property catastrophe books each make an expected profit of £6m a year.", "Which does the syndicate prefer, and what follows for the plan?",
          "Return on capital: cyber £6m ÷ £20m = 30%; property catastrophe £6m ÷ £60m = 10%. Same profit, but catastrophe ties up three times the capital.\n\nGrowing property catastrophe needs a higher margin, or a carrier for which it diversifies. Ask how the syndicate allocates capital to classes: that drives its appetite.",
          [["Cyber premium", "£40m"], ["Cyber capital", "£20m"], ["Cat premium", "£40m"], ["Cat capital", "£60m"]]),
        K("Return periods", "A colleague says a 1-in-200 loss “won’t happen for 200 years”.", "How would you correct them?",
          "A 1-in-200 loss has a 0.5% chance of happening in any year. Over 10 years the chance of at least one is about 5%; over 30 years, about 14%.\n\nAnd the models are uncertain: real events have often exceeded what models called rare.")
      ],
      local: ["How each carrier allocates capital to our classes.", "Which of our classes use the most capital per pound of premium."],
      work: ["Ask a carrier for its return on capital on our book, by class.", "Rank our classes by expected profit per pound of capital, if the data exists."]
    },
    planning: {
      checks: [
        K("Plan build", "Underwriting gives you these inputs for the marine plan.", "What premium do they imply, and what would you test?",
          "Renewals: £50m × 85% × 0.92 × 1.05 = £41.1m. Add £10m of new business: £51.1m, about 2% growth while rates fall 8%.\n\nTest whether 85% retention holds while competitors cut price, whether the new business is priced adequately, and whether the plan loss ratio reflects the cut. With the same claims cost, an 8% rate cut lifts the loss ratio by about 9%, so 55% becomes about 60%.",
          [["Last year", "£50m"], ["Retention", "85%"], ["Rate", "−8%"], ["Exposure", "+5%"], ["New business", "£10m"]]),
        K("Mid-year", "Halfway through the year, aviation premium is 10% behind plan but the loss ratio is better than plan.", "Is this good news?",
          "Not necessarily. Lower premium means less commission for the MGA, and the carriers may miss their own plans. A good aviation loss ratio at midyear may only mean no large loss yet: the class is lumpy.\n\nCheck the forecast still carries the full large-loss allowance, and why premium is behind: rate, lost renewals or fewer new risks.")
      ],
      local: ["Who supplies each plan input, and when.", "How the plan loss ratio is set for each class."],
      work: ["Rebuild one class’s premium plan from its parts and compare it with the plan.", "Ask for the large-loss allowance in the aviation plan."]
    },
    accounts: {
      checks: [
        K("Monthly results", "In June, the MGA’s management accounts show commission income up 15% on last year, but cash is down.", "What could explain the gap?",
          "Commission is booked when premium is written or earned, but cash arrives when brokers and carriers pay, often months later. Growth widens the gap: more is owed and not yet received. Accrued profit commission adds to it.\n\nAsk FP&A how much is owed and how old it is, whether any broker or carrier is slow, and when profit commission is due."),
        K("Carrier results", "A carrier reports a 92% combined ratio for your book this year, including 8 points of releases from earlier years.", "How is this year’s business really doing?",
          "Without the releases the combined ratio is 100%: this year’s business is only breaking even. The releases flatter the result.\n\nThe carrier will look at results by underwriting year. If recent years are weak, its appetite will fall once the releases run out.")
      ],
      local: ["Whether commission is recognised on written or earned premium.", "How long receivables take to turn into cash, by carrier."],
      work: ["Ask FP&A for the aged receivables report.", "Split one carrier’s result into this year and earlier years."]
    },
    statistics: {
      checks: [
        K("Loss trend", "Product recall claims fell from 5 to 4 a year, but the average claim rose from £200k to £300k.", "What has happened to the expected cost of claims?",
          "Frequency × severity: 5 × £200k = £1.0m before; 4 × £300k = £1.2m now. The cost is up 20%, despite fewer claims.\n\nAsk whether the rise in severity is real (larger clients, inflation, lost-profit claims) or one large claim, and whether pricing reflects it.",
          [["Claims before", "5"], ["Claims now", "4"], ["Average before", "£200k"], ["Average now", "£300k"]]),
        K("Independence", "A cyber underwriter says each client’s chance of a ransomware loss is 2% a year, so the chance of ten clients hit at once is negligible.", "What is wrong with this?",
          "It assumes the losses are independent: 0.02 to the power of ten is indeed negligible. But cyber losses are linked: a shared software flaw or supplier can hit many clients at once, as the CrowdStrike outage showed in 2024.\n\nThe chance of many losses together is far higher than independence implies. Ask exposure management for its systemic scenarios.")
      ],
      local: ["Which classes have enough claims for experience rating.", "How the large-loss threshold is set in our data."],
      work: ["Split one class’s claims into frequency and severity over five years.", "Ask exposure management which scenario links the most classes."]
    },
    pricing: {
      checks: [
        K("Pricing", "A D&F risk has expected claims of £600k. Expenses, including brokerage and commission, take 35% of premium, and the carrier wants a 10% margin.", "What premium is needed, and what if the broker asks for £950k?",
          "Premium = £600k ÷ (1 − 0.35 − 0.10) = £1.09m.\n\nAt £950k the expected loss ratio is 63% against the 55% the price needs: actual to technical is about 87%.",
          [["Expected claims", "£600k"], ["Expenses", "35%"], ["Margin", "10%"]]),
        K("Rate index", "Suppose cyber rates fell 6%, 13% and 5% over three years, while claims costs rose 5% a year.", "How far has price adequacy moved?",
          "Rate index: 0.94 × 0.87 × 0.95 = 0.78, down 22%. Claims cost: 1.05³ = 1.16, up 16%. Adequacy: 0.78 ÷ 1.16 = 0.67, a third worse.\n\nIf prices three years ago gave a 50% loss ratio, today’s is about 75%.",
          [["Year 1", "−6%"], ["Year 2", "−13%"], ["Year 3", "−5%"], ["Claims trend", "+5%"]])
      ],
      local: ["Who owns the pricing models, and when they were last updated.", "How rate change is measured and reported."],
      work: ["Ask for actual to technical by class for this year.", "Build the cumulative rate index for one class since 2022."]
    },
    exposure: {
      checks: [
        K("Model change", "Exposure management says the 1-in-250 Florida windstorm loss rose 15% this quarter, but Florida premium is flat.", "What could explain it, and what would you ask?",
          "A new model version; better data, such as updated values or added coordinates; a shift towards coastal risks or lower deductibles; or, if the figure is net, a change in the carriers’ reinsurance.\n\nAsk for a walk from last quarter’s figure to this one, by cause.",
          [["1-in-250", "+15%"], ["Premium", "0%"]]),
        K("Non-modelled classes", "Contingency and political risk are not in the catastrophe model.", "How should their accumulations be controlled?",
          "With scenarios and aggregates: by date and place for contingency, by country and obligor for political risk, plus limits per event and realistic disaster scenarios.\n\nCheck that each carrier sees these figures too.")
      ],
      local: ["Which classes are modelled, and with which model versions.", "How non-modelled classes are controlled."],
      work: ["Ask for last quarter’s walk of the 1-in-250.", "Find the largest non-modelled accumulation in the book."]
    },
    distribution: {
      checks: [
        K("Layer choice", "The retro underwriter can take a 10% line on a low layer at a 25% rate on line, or on a high layer at 5%.", "Which is riskier, and what does finance need to see?",
          "Rate on line roughly tracks the chance of loss: 25% suggests a loss every four or five years, 5% one every twenty or more, before margins. The low layer earns more premium but loses often; the high layer earns less but, when hit, is usually lost in full.\n\nFinance needs the expected loss and capital use of each, not just the premium.",
          [["Low layer", "25%"], ["High layer", "5%"]]),
        K("Peer review", "Governance proposes peer review of every energy risk over $5m of premium.", "What does it cost, and what does it buy?",
          "It costs underwriters’ time and some delay. It buys a second view on price and terms, and evidence for carriers that underwriting is controlled.\n\nAsk what share of premium it would cover, and how findings would be tracked.")
      ],
      local: ["Which classes use peer review, and at what thresholds.", "How we choose the layers we write in treaty and retro."],
      work: ["Ask an underwriter how they decide which layer to write.", "Read one peer review record and its findings."]
    },
    mga: {
      checks: [
        K("Profit commission", "A binder pays 20% profit commission on the carrier’s profit, after a deficit brought forward.", "What is due, and what if the loss ratio rises to 62%?",
          "Profit: £100m − £58m − £25m − £5m = £12m. Less the £3m deficit: £9m. At 20%, profit commission is £1.8m.\n\nAt 62%: profit £8m, less £3m, leaves £5m, so £1.0m. Each point of loss ratio is worth £0.2m of profit commission.",
          [["Premium", "£100m"], ["Loss ratio", "58%"], ["Commission", "25%"], ["Carrier costs", "5%"], ["Deficit", "£3m"], ["PC share", "20%"]]),
        K("Resilience", "The company market, which provides half your capacity and holds first refusal, announces a strategic review.", "What should the MGA prepare?",
          "A plan for losing it: which syndicates or consortium members could take more, within what limits; what new capacity would cost in commission and terms; how long it would take; notice periods and run-off; and the effect on commission and profit commission.\n\nAlso plan what to tell brokers.")
      ],
      local: ["Each binder’s profit commission terms and deficit position.", "Notice periods and termination terms for each carrier."],
      work: ["Recalculate profit commission for one binder using reserving’s latest ultimate.", "Sketch what happens to income if the largest carrier leaves."]
    },
    mgabook: {
      checks: [
        K("Mix", "The marine book’s loss ratio rose from 55% to 62%, though every segment’s loss ratio was unchanged.", "What happened?",
          "Mix. More premium moved into higher loss ratio segments, such as cargo stock throughput rather than hull. The total is an average weighted by premium, so it moves when the weights do.\n\nAsk for loss ratio and premium share by segment, this year against last.",
          [["Last year", "55%"], ["This year", "62%"]]),
        K("Premium limit", "Syndicate B’s D&F binder has a £40m premium limit.", "Will the limit hold, and what would you do?",
          "If the first half is usually 55% of the year, the full year is £24m ÷ 0.55 = £43.6m: about £3.6m over.\n\nAct now: ask for more limit, place more risks with other carriers, or slow writing. Leaving it until November means a breach or turning brokers away at the busiest time.",
          [["Limit", "£40m"], ["Written to June", "£24m"], ["Usual H2 share", "45%"]])
      ],
      local: ["How we project premium against each binder limit.", "How risks are allocated between carriers."],
      work: ["Project each binder’s premium to year end.", "Split one class’s loss ratio change into rate, mix and claims."]
    },
    mgacarriers: {
      checks: [
        K("Sliding scale", "A binder pays provisional commission of 25% at a 60% loss ratio, sliding one for one between 20% and 30%. The ultimate loss ratio is 64%.", "What commission applies, and what is the cash effect on £50m of premium?",
          "Four points worse than 60%, so commission falls four points to 21%, inside the range. On £50m that is £2m less than the provisional 25%, to be clawed back at adjustment.",
          [["Provisional", "25%"], ["Pivot", "60%"], ["Range", "20–30%"], ["Ultimate", "64%"]]),
        K("Non-renewal", "The consortium gives notice that it will not renew your binder.", "What continues after expiry?",
          "Policies already bound run to expiry; claims are handled to settlement; bordereaux and reporting continue; and profit commission on past years is still worked out. The MGA must keep people and systems running, often for years, for little income.\n\nCheck the binder’s run-off terms and how claims handling will be paid for.")
      ],
      local: ["Each binder’s sliding scale terms.", "Run-off obligations under each binder."],
      work: ["Recalculate commission on one sliding scale binder.", "Ask what run-off has cost on any binder we have lost."]
    }
  };
})();
