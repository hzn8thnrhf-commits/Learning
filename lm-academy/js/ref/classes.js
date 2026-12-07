/* Reference: one card per class the MGA writes. Market notes are dated and sourced; check them before quoting. */
(() => {
  window.SLIP_REF = window.SLIP_REF || {};
  window.SLIP_REF.classes = [
    {
      id: "df", name: "D&F property", family: "Property",
      line: "Large commercial and industrial property, insured directly or reinsured one risk at a time (facultative).",
      covers: "Physical damage to buildings, plant and stock, and the business interruption that follows.",
      priced: "Rate on total insured value, adjusted for construction, occupancy, protection and catastrophe exposure; deductibles and sublimits do much of the work.",
      drivers: "Natural catastrophes, and large single fires or explosions.",
      exposure: "Catastrophe models by peril and zone, zone aggregates, per-risk line sizes.",
      tail: "Mostly one to three years; catastrophe and business interruption claims can run longer.",
      watch: [
        "How much of the loss ratio is catastrophe and how much attritional (everyday) losses: they need different explanations.",
        "Rate change against the change in insured values: understated values shrink the premium base.",
        "Use of each carrier’s zone aggregates (for example Florida or California) through the year."
      ],
      questions: [
        { q: "How much of this year’s rate change is real, after values and deductibles moved?", good: "A risk-adjusted figure that strips out changes in values, deductibles and limits, by segment.", next: "On a like-for-like risk, what did we charge last year and this year for the same cover?" },
        { q: "What is our largest modelled loss in the peak zone, and against whose limit?", good: "A 1-in-100 or 1-in-250 figure by zone against each carrier’s limit, with the model version named.", next: "Which carrier’s limit binds first, and when on current plan?" },
        { q: "How confident are we in the insured values?", good: "Values checked against an index or recent surveys, with how many schedules were updated.", next: "What would our modelled loss be if values were 20% higher?" }
      ],
      flags: [
        "Rate reductions while deductibles fall or sublimits widen: cover loosening on top of price.",
        "Insured values unchanged for years despite building-cost inflation.",
        "A large share of premium from a few accounts in one catastrophe zone."
      ],
      loss: { text: "The Los Angeles wildfires of January 2025 (Palisades and Eaton) were the costliest wildfire event in US history. Verisk estimated the insured loss at $28bn to $35bn.", src: "Verisk, January 2025" },
      market: { asOf: "Q3 2026", text: "Soft. Marsh’s index had global property rates down about 10% in the third quarter of 2026, as the overall index fell for a ninth quarter running.", src: "Marsh Global Insurance Market Index, Q3 2026" },
      local: ["Which carriers write D&F, at what line sizes, and whether any catastrophe limit is close to full.", "How our insured values are checked, and how often."]
    },
    {
      id: "treaty", name: "Property treaty reinsurance", family: "Property",
      line: "Reinsurance of whole portfolios of property insurers, mostly catastrophe excess of loss.",
      covers: "Insurers’ property books: catastrophe excess of loss (cover above a retention for one event), risk excess of loss and some proportional treaties.",
      priced: "Rate on line (premium ÷ limit) for each layer, from catastrophe models, the cedant’s history and the market. Premium is often a deposit, adjusted later on the cedant’s actual income.",
      drivers: "Natural catastrophes, the cedant’s exposure growth, and frequent smaller perils (convective storm, flood, wildfire) eroding lower layers.",
      exposure: "Catastrophe models on cedants’ exposure data by peak zone; layer limits and reinstatements.",
      tail: "Short for damage, but catastrophe losses can creep for two to three years.",
      watch: [
        "Premium is an estimate at inception and adjusts later: written premium moves in later quarters with no new business.",
        "Reinstatement premiums after a loss: income that arrives only because a loss happened.",
        "Attachment points as well as price: a cheaper layer that attaches lower can be worse business."
      ],
      questions: [
        { q: "What happened to rate on line at 1 January, and to attachment points?", good: "Risk-adjusted rate change by layer, with changes in attachment or terms shown separately.", next: "On last year’s structure, what would the price change have been?" },
        { q: "How much of our premium is estimated, and when does it adjust?", good: "The share still on deposit or estimated premium, with expected adjustment timing by treaty.", next: "How did last year’s estimates compare with the final figures?" },
        { q: "Which cedants’ data do we trust least, and what load do we apply?", good: "Named cedants with known gaps (for example missing coordinates) and the loading or exclusion applied.", next: "How would modelled losses change on the worst-case data assumption?" }
      ],
      flags: [
        "Writing lower layers to keep volume as rates fall.",
        "Cedant growth in a peak zone not reflected in the price.",
        "Reinstatement premiums treated as recurring income in plans."
      ],
      loss: { text: "Hurricane Ian (2022), after several costly years, triggered the 1 January 2023 repricing: reinsurers raised attachment points and prices sharply. That hard market has been unwinding since 2024.", src: "Broker renewal reports, January 2023 onwards" },
      market: { asOf: "December 2026", text: "Softening. Forecasts for 1 January 2027 point to property catastrophe rates down about 10% (KBW, Aon) or 7.5% to 15% (Moody’s), with the pace of cuts slowing.", src: "KBW, Aon and Moody’s, autumn 2026" },
      local: ["What share of treaty premium renews at 1 January, 1 April, 1 June and 1 July.", "How estimated premium is booked and trued up in our MI."]
    },
    {
      id: "retro", name: "Retro and whole account", family: "Property",
      line: "Reinsurance for reinsurers (retrocession), and covers protecting a reinsurer’s whole account.",
      covers: "Reinsurers’ own portfolios: catastrophe and risk retro, whole-account covers across classes, industry loss warranties.",
      priced: "Rate on line per layer, from models of the reinsurer’s portfolio and the market’s appetite; industry loss warranties on industry loss triggers.",
      drivers: "Large catastrophes; one event reaching the book through many cedants; aggregation across classes.",
      exposure: "Catastrophe models on reinsurers’ portfolios, event aggregates, limits on clash and spiral exposure.",
      tail: "Short to medium, lagging the underlying reinsurance losses.",
      watch: [
        "Volatility: a quiet year looks very profitable; one event can take several years’ premium.",
        "Collateralised capacity (insurance-linked securities) can be trapped after a loss, changing next year’s capacity and price.",
        "Overlap with the property treaty book: the same event can hit both."
      ],
      questions: [
        { q: "If the 1-in-100 event happened, what would we lose across treaty and retro together?", good: "A combined modelled figure by peak zone, net of outwards protection, with each carrier’s share.", next: "Where do the treaty and retro books overlap most?" },
        { q: "How much of the book is exposed to the same cedants through different routes?", good: "The largest look-through exposures, with how they were found.", next: "How often is the look-through refreshed?" }
      ],
      flags: ["Results judged on one or two quiet years.", "Whole-account covers whose class aggregates nobody models together.", "Capacity relying on a few collateralised investors."],
      loss: { text: "Hurricanes Harvey, Irma and Maria in 2017 caused large retro losses and trapped collateral in insurance-linked funds; the reduced capacity pushed retro prices up at the following renewals.", src: "Artemis and broker reports, 2017–2018" },
      market: { asOf: "2026", text: "Soft. Loss-free catastrophe retro renewed 10% to 20% cheaper in 2026 (Gallagher Re); Fitch reported cuts of up to 20%.", src: "Gallagher Re renewal reports; Fitch, 2026" },
      local: ["How retro and treaty exposures are combined in exposure management’s reports.", "Which carriers have retro appetite, and their limits."]
    },
    {
      id: "construction", name: "Construction", family: "Engineering and energy",
      line: "Building and engineering projects, insured while they are being built.",
      covers: "Contractors’ and erection all risks: damage to the works during construction, often with third-party liability and delay in start-up.",
      priced: "Rate on contract value for the whole construction period, by type of works, contractor, site hazards and defects cover.",
      drivers: "Catastrophes on site, fire, collapse, water damage, and design or workmanship defects; delay can multiply the cost.",
      exposure: "Per-project limits and sublimits (defects, natural catastrophe), zone aggregates, line sizes.",
      tail: "Medium: policies run for the whole build, often several years.",
      watch: [
        "Premium is earned over the construction period, usually weighted to later stages as the value at risk builds.",
        "Extensions when projects overrun: more exposure, often for little extra premium.",
        "Defects cover: wordings such as the London Engineering Group (LEG) clauses decide how much design and workmanship risk is insured."
      ],
      questions: [
        { q: "How is premium earned on our multi-year projects?", good: "Earning patterns that follow the risk over the build, agreed with finance and reserving.", next: "How much unearned premium sits on projects that have overrun?" },
        { q: "Which projects carry the widest defects cover?", good: "A list by LEG level (or equivalent), with the premium charged for it.", next: "What have defects claims cost against what we charged for that cover?" }
      ],
      flags: ["Extensions granted without extra premium.", "A growing share of heavy civil works (tunnels, dams) with thin data.", "Delay-in-start-up cover written on thin information about the schedule."],
      loss: { text: "The Hidroituango hydroelectric dam in Colombia was badly damaged in 2018 while under construction. Its insurer, Mapfre, paid about $984m under the construction all risks policy, one of the largest construction losses on record.", src: "Reuters and trade press, 2021–2022" },
      market: { asOf: "mid-2026", text: "Softening, with strong London capacity for construction and erection all risks.", src: "Gallagher mid-year 2026; Marsh" },
      local: ["How construction premium is earned in our MI and accounts.", "Our rules on extensions and defects cover."]
    },
    {
      id: "energy", name: "Energy", family: "Engineering and energy",
      line: "Oil, gas and power assets: offshore platforms and wells, onshore refineries and plants, and renewables.",
      covers: "Physical damage, control of well, removal of wreck, business interruption and liability, upstream and downstream.",
      priced: "Rate on asset values and well costs, by loss history, engineering quality, location and windstorm exposure.",
      drivers: "Explosions and fires, blow-outs, Gulf of Mexico windstorm offshore; a few large losses dominate.",
      exposure: "Per-risk limits; named-windstorm aggregates and sublimits; catastrophe models offshore.",
      tail: "Medium; liability and control-of-well claims can take years.",
      watch: [
        "A handful of large losses decides the year: judge results over several years.",
        "Windstorm aggregates and sublimits against the modelled loss.",
        "Renewables: fast-growing premium on newer technology with less loss history."
      ],
      questions: [
        { q: "What would a Katrina-type season cost us, and is it within our windstorm aggregates?", good: "A modelled Gulf of Mexico windstorm loss by carrier against each aggregate, with sublimits applied.", next: "How much windstorm limit have we sold outside the sublimits?" },
        { q: "How much of this year’s rate reduction came with broader cover?", good: "Rate change split into price and terms (deductibles, sublimits, business interruption waiting periods).", next: "What is the technical price for the renewal as written?" }
      ],
      flags: ["Double-digit rate cuts with lower deductibles.", "Renewables growth priced on thin data.", "Large lines on single refineries."],
      loss: { text: "Hurricanes Katrina and Rita in 2005 caused offshore energy losses estimated at $5bn–8bn. Insurers responded with windstorm sublimits and aggregates that still shape cover today.", src: "Business Insurance; Oil & Gas Journal, 2005–2007" },
      market: { asOf: "April 2026", text: "Deeply soft. WTW’s 2026 Energy Market Review reported upstream capacity above $10bn and double-digit downstream rate cuts, despite about $3.5bn of downstream losses, mostly at US refineries.", src: "WTW Energy Market Review, April 2026" },
      local: ["Which carriers have Gulf of Mexico windstorm aggregates, and how full they are.", "How renewables are rated, and which carriers accept them."]
    },
    {
      id: "marine", name: "Marine", family: "Marine",
      line: "Ships, cargo and the liabilities of moving goods by sea.",
      covers: "Hull and machinery, cargo and stock throughput, specie (high-value goods), marine liability, and war risks for ships and cargo.",
      priced: "Hull on vessel value and fleet record; cargo on values shipped, often declared monthly; war as additional premium for voyages into listed areas.",
      drivers: "Large casualties (collision, grounding, fire), cargo accumulations in ports and warehouses, and war.",
      exposure: "Port and warehouse accumulations, fleet line sizes, listed war areas with cancellation notices.",
      tail: "Short for cargo; hull medium; liability can be long.",
      watch: [
        "Accumulation in ports: many small cargo policies can add up to one large loss.",
        "War premium: income that rises with risk, and can turn to losses quickly.",
        "Late cargo declarations, so written premium lags the business."
      ],
      questions: [
        { q: "What is our largest port or warehouse accumulation, and how do we know?", good: "A named port with an estimated maximum, built from declarations and stock data, refreshed at least quarterly.", next: "How much of that figure is estimated rather than declared?" },
        { q: "How much war exposure do we have in listed areas today?", good: "Voyages and values in listed areas by carrier, with the cancellation terms.", next: "What would one total loss in the Gulf cost each carrier?" }
      ],
      flags: ["Stock throughput growth without accumulation data.", "Cargo declarations consistently late.", "War premium counted as ordinary growth."],
      loss: { text: "The container ship Dali struck Baltimore’s Francis Scott Key Bridge in March 2024. Estimates of the insured loss have passed $2.8bn, which would make it the costliest marine insurance loss on record.", src: "Trade press estimates, 2024–2026" },
      market: { asOf: "2026", text: "Split. Cargo stays soft (WTW, May 2026: reductions of 7.5% to 15%), while war cover for ships in the Strait of Hormuz rose to 3–5% of a ship’s value, from 0.2–0.5% before the conflict. IUMI put marine losses from the conflict at about $2bn.", src: "WTW, May 2026; IUMI, 2026" },
      local: ["How port and warehouse accumulations are captured from bordereaux.", "Which carriers write marine war, and their Gulf limits."]
    },
    {
      id: "aviation", name: "Aviation", family: "Aerospace",
      line: "Airlines, aircraft lessors, airports, manufacturers and general aviation.",
      covers: "Hull, liability to passengers and third parties, hull war and allied perils, lessors’ contingent and possessed covers, products and airport liability.",
      priced: "Hull on fleet value; liability on passenger numbers or distance flown; adjusted for fleet, routes and record. War is priced separately, with short cancellation notice.",
      drivers: "Rare but very large crashes; liability awards; war and confiscation.",
      exposure: "Per-airline and per-event limits, war aggregates, lessor exposure by country.",
      tail: "Hull short; liability long, with court awards years later.",
      watch: [
        "Few, large losses: one crash can take a year’s premium, so judge the class over several years.",
        "War and confiscation: losses outside normal models that arrive across many policies at once.",
        "Reserves on old liability claims."
      ],
      questions: [
        { q: "If a major airline lost an aircraft, what would each carrier pay, and how many such losses does the plan assume?", good: "A per-event figure by carrier, and the number of large losses built into the plan loss ratio.", next: "What does the ten-year loss ratio look like with large losses included?" },
        { q: "Where are we exposed to war or confiscation, by country?", good: "Exposure by country for war and lessor covers, against each carrier’s war aggregate.", next: "Which policies have short cancellation notice, and have we used it?" }
      ],
      flags: ["Plans that assume no major loss.", "War exposure growing in conflict regions at stable prices.", "Old liability claims reopening."],
      loss: { text: "After sanctions in 2022, hundreds of leased aircraft were stranded in Russia. In June 2025 the English High Court held that lessors could recover under their war risks policies, finding the aircraft were lost on 10 March 2022 through Russian government action; AerCap was entitled to about $1bn.", src: "Russian Aircraft Lessor Policy Claims [2025] EWHC 1430 (Comm)" },
      market: { asOf: "mid-2026", text: "Firming. WTW’s May 2026 update forecast airline hull and liability up 15–25% and hull war flat to up 10%; Lockton reported aviation war premiums rising 50% to 500% for risks exposed to the Middle East conflict.", src: "WTW, May 2026; Lockton, 2026" },
      local: ["Which carriers write aviation war and lessor covers, and their country limits.", "How many large losses our plan assumes."]
    },
    {
      id: "space", name: "Space", family: "Aerospace",
      line: "Satellites, from the ground through launch to their life in orbit.",
      covers: "Pre-launch (including transit to the launch site), launch and early operations, in-orbit life, and third-party liability.",
      priced: "Rate on the insured value, set by the launcher’s record and the satellite’s design heritage; annual rates for in-orbit cover.",
      drivers: "Launch failures and in-orbit failures (power, antenna, propulsion); a few large losses decide each year.",
      exposure: "Per-satellite line sizes; concentration on one launcher or satellite design across policies.",
      tail: "Short: failures are known quickly, though partial losses can take months to settle.",
      watch: [
        "A small premium pool against huge single risks: loss ratios swing from very good to very bad.",
        "Concentration on one launcher or design.",
        "Capacity arriving and leaving fast, which moves price."
      ],
      questions: [
        { q: "What is our largest single satellite exposure, and how many policies share its design?", good: "The largest net line by carrier and a count of policies on the same launcher or design.", next: "What happens to the year’s result if that satellite fails?" },
        { q: "How do we price newer designs with little flight history?", good: "A heritage load in the rating, with evidence from comparable designs.", next: "How did the last three new designs perform against their price?" }
      ],
      flags: ["Growing lines because rates look high after a bad year.", "Several policies on an unproven design.", "Treating constellations of many small satellites like single satellites."],
      loss: { text: "2023 was one of the worst years for space insurers: about $995m of claims against roughly $557m of premium, mostly from failures in orbit. In 2025 the loss of SpainSat NG-2, insured for over $400m, moved the year’s loss ratio from about 15% to about 75%.", src: "Trade press and broker space market reports, 2024–2026" },
      market: { asOf: "mid-2026", text: "Mixed. Capacity rose by more than 15% coming into 2026, but the SpainSat loss hit results and HDI announced its exit from space insurance in May 2026.", src: "Broker space market reports, 2026" },
      local: ["Which carriers write space, and their maximum line per satellite.", "Whether we report space by launch year or underwriting year."]
    },
    {
      id: "political", name: "Political risks", family: "Political, violence and credit",
      line: "Protection for investors, lenders and traders against government action.",
      covers: "Confiscation, expropriation, nationalisation and deprivation (CEND); currency inconvertibility and transfer; contract frustration with governments or state bodies.",
      priced: "Rate on the insured amount for the period (often several years), by country, sector, contract and the insured’s standing.",
      drivers: "Government action, sanctions, war and economic crises; losses cluster when a country turns.",
      exposure: "Limits by country and obligor, not catastrophe models; aggregates against each carrier’s country limits.",
      tail: "Long: multi-year policies, waiting periods before payment, and recoveries years later.",
      watch: [
        "Country aggregates: one event can hit every policy in a country.",
        "Multi-year policies: premium earned over many years.",
        "Recoveries from the government or obligor can reduce losses years later."
      ],
      questions: [
        { q: "What is our exposure by country, and which carrier’s country limit binds first?", good: "A country table by carrier with usage against limits, the top ten countries named.", next: "How does it look if the three riskiest countries were hit together?" },
        { q: "How are claims in their waiting period reserved?", good: "Case by case with expected recoveries, agreed with reserving, plus a load for unreported events in troubled countries.", next: "What recoveries are we assuming, and on what evidence?" }
      ],
      flags: ["Country limits nearly full where sanctions or conflict loom.", "Long policies written at soft prices.", "Recoveries booked before they are agreed."],
      loss: { text: "Russia’s invasion of Ukraine in 2022 led to confiscation and contract frustration claims across political risk and credit books, alongside the aircraft lessors’ claims, which took years to resolve.", src: "Market reports, 2022–2025" },
      market: { asOf: "2026", text: "Well supplied. WTW found capacity growing, with traditional political risk pricing flat to up about 5%, but Gulf countries up 20–30% after the 2026 conflict.", src: "WTW, 2026" },
      local: ["Our country limits by carrier, and who approves an increase.", "How waiting periods and recoveries are treated in reserving."]
    },
    {
      id: "terror", name: "Terrorism and political violence", family: "Political, violence and credit",
      line: "Damage and interruption from terrorism, sabotage, riots, civil war and war on land.",
      covers: "Terrorism and sabotage; strikes, riots and civil commotion (SRCC); political violence up to war and civil war.",
      priced: "Rate on insured values at each location, by country, city and type of target, with deductibles.",
      drivers: "Attacks on cities or infrastructure, riots, war in a region; losses concentrate in city centres.",
      exposure: "Accumulation zones around locations (a radius in a city centre), country aggregates, and state pools in some countries (Pool Re in the UK, TRIA in the US).",
      tail: "Short for damage; interruption claims take longer.",
      watch: [
        "City-centre accumulations: many policies within a few hundred metres.",
        "War-type events: years of quiet profit can go in one conflict.",
        "Reinsurance cost and availability, which moved sharply in 2026."
      ],
      questions: [
        { q: "What is our largest city-centre accumulation, and on whose limit?", good: "Top zones by insured value within a set radius, with each carrier’s share and limit.", next: "How is the radius chosen, and does it match our carriers’ own?" },
        { q: "How much of the book would respond to a regional war, not just terrorism?", good: "A split by cover (terrorism only, SRCC, full political violence) and by country.", next: "What did the 2026 Middle East losses cost each carrier, and did any limit get close?" }
      ],
      flags: ["Full political violence in conflict regions at terrorism-only prices.", "Accumulations measured only by postcode.", "Reliance on one reinsurer."],
      loss: { text: "The 11 September 2001 attacks cost insurers about $40bn at the time, across property, business interruption, aviation, liability and life cover. Afterwards terrorism was excluded from many property policies and sold as a separate cover.", src: "Insurance Information Institute" },
      market: { asOf: "2026", text: "Two-speed. Rates kept falling in 2026 (Lockton: political violence and riot about 8% down, terrorism about 6%), but the Middle East conflict cost the war, terrorism and political violence market more than $2bn against about $2.5bn of annual premium (Marsh Re; Howden Re estimates over $3bn). Lloyd’s booked £1.4bn of conflict losses at the half-year.", src: "Lockton; Marsh Re; Howden Re; Lloyd’s interim results, 2026" },
      local: ["How accumulations are measured (radius or zone) and reported.", "Which carriers accept full political violence, and where."]
    },
    {
      id: "credit", name: "Credit and surety", family: "Political, violence and credit",
      line: "Protection when buyers or borrowers do not pay, and guarantees of contractors’ performance.",
      covers: "Trade credit (unpaid invoices), single-buyer and structured credit, and surety bonds for performance, advance payments or customs duties.",
      priced: "Rate on turnover or insured amount by obligor quality, tenor and country; surety on the principal’s strength, often with collateral or indemnities.",
      drivers: "Insolvencies, which rise when the economy turns; fraud; large single defaults.",
      exposure: "Limits per buyer or obligor, by country and sector; aggregates watched like a loan book.",
      tail: "Medium to long: waiting periods, then recoveries later.",
      watch: [
        "Losses follow the credit cycle: a good year is partly the economy.",
        "Recoveries and salvage cut net losses, but only once recovered.",
        "Concentration on the largest obligors and sectors."
      ],
      questions: [
        { q: "Who are our ten largest obligors, and what is each carrier’s share?", good: "A named list with exposure, grade, tenor and carrier shares.", next: "What happens to the year if the two weakest default?" },
        { q: "What recovery rate do our reserves assume, and on what evidence?", good: "Recovery rates by product and country, compared with recent actual recoveries.", next: "How long do recoveries take to arrive?" }
      ],
      flags: ["Growth in sectors with rising insolvencies.", "Policies relying on information from the insured that cannot be checked.", "Recoveries booked early."],
      loss: { text: "Greensill Capital collapsed in March 2021. Credit insurance on about $4.6bn of the loans it arranged had expired and was not renewed, and Tokio Marine, whose subsidiary wrote the policies, later disputed claims under them.", src: "Trade press, 2021" },
      market: { asOf: "2026", text: "Competitive. WTW describes trade credit as highly competitive; Howden Re reported standard credit and political risk pricing 10 to 20 points below its post-Covid highs.", src: "WTW, 2026; Howden Re, 2026" },
      local: ["How obligor limits are set and approved, and by whom.", "How recoveries appear in our MI and reserves."]
    },
    {
      id: "contingency", name: "Contingency", family: "Specialty",
      line: "Event cancellation, non-appearance and other covers where an event’s failure costs money.",
      covers: "Cancellation, postponement or abandonment of concerts, sport and conferences; non-appearance of key people; weather and prize indemnity.",
      priced: "Rate on insured costs or expected revenue, by event, place, season and perils covered (communicable disease, terrorism, weather).",
      drivers: "Weather, security threats, performers’ illness; rarely, a pandemic that cancels everything at once.",
      exposure: "Aggregates by date and place; communicable disease mostly excluded since 2020.",
      tail: "Short: losses are known within weeks.",
      watch: [
        "Seasonality: exposure peaks around big tournaments and festivals.",
        "Systemic events: one cause can cancel many events at once.",
        "Communicable disease cover: excluded, sublimited or sold back?"
      ],
      questions: [
        { q: "What is our largest single-date accumulation?", good: "Insured values by date and city, the largest events named, with each carrier’s share.", next: "What happens if one cause cancels everything on that date?" },
        { q: "Where have we sold back communicable disease cover, and at what price?", good: "Policies with disease cover, their sublimits and the premium charged.", next: "Who approved them, against what aggregate?" }
      ],
      flags: ["Disease or terrorism cover added back without extra premium.", "Mega-events concentrating limits on a few dates.", "Weather cover priced without data."],
      loss: { text: "Covid-19 cancelled events worldwide in 2020, producing the largest losses the class had seen. Wimbledon, which had bought pandemic cover for years after SARS, received about £114m when the 2020 Championships were cancelled.", src: "BBC and trade press, 2020" },
      market: { asOf: "2026", text: "Steady, according to WTW. Communicable disease has stayed largely excluded since 2020.", src: "WTW Marketplace Realities, 2026" },
      local: ["How date-and-place accumulations are tracked.", "Our rules on selling back disease or terrorism cover."]
    },
    {
      id: "recall", name: "Product recall", family: "Specialty",
      line: "The cost of recalling contaminated or defective products, and the lost profit that follows.",
      covers: "Recall costs, the insured’s lost gross profit, brand rehabilitation, sometimes third parties’ recall costs; accidental and malicious contamination; government recalls.",
      priced: "Rate on turnover by sector (food, drink, consumer goods, automotive), quality controls, distribution and history.",
      drivers: "Contamination (salmonella, listeria, foreign bodies), mislabelled allergens, defects, malicious tampering.",
      exposure: "Per-insured limits, and aggregates by supplier: one bad ingredient can hit many insureds.",
      tail: "Short to medium: recall costs are quick; lost-profit claims take longer.",
      watch: [
        "Supplier accumulation: the same ingredient supplier behind many insureds.",
        "A few large claims make up most of the cost.",
        "Lost-profit claims are larger and slower than the recall itself."
      ],
      questions: [
        { q: "Do several of our insureds share a supplier or ingredient?", good: "A supplier and ingredient map for the largest insureds, with combined limits.", next: "What would one contaminated ingredient cost across the book?" },
        { q: "How are lost-profit claims reserved while being adjusted?", good: "Case reserves based on forensic accountants’ estimates, reviewed monthly.", next: "How have first estimates compared with final settlements?" }
      ],
      flags: ["Growth in food ingredients without supplier mapping.", "Broad government-recall triggers without matching price.", "Limits rising faster than rates."],
      loss: { text: "Allianz’s review of 367 recall claims from 2012 to 2017 found the ten largest made up more than half of their total value: a class where a few events decide the result.", src: "Allianz Commercial, product recall risk analysis" },
      market: { asOf: "October 2026", text: "Stable in early 2026 (Lockton), though WTW’s October 2026 outlook was more cautious for food producers.", src: "Lockton, Q1 2026; WTW, October 2026" },
      local: ["How suppliers and ingredients are captured in underwriting data.", "Which carriers accept malicious contamination and government-recall triggers."]
    },
    {
      id: "cyber", name: "Cyber", family: "Specialty",
      line: "Losses from cyber attacks, data breaches and IT failures.",
      covers: "Incident response, business interruption, data restoration, ransomware, privacy liability and regulatory costs; sometimes system failure and dependent business interruption.",
      priced: "Rate on revenue, by sector and security controls (multi-factor authentication, backups, patching), with retentions and sublimits.",
      drivers: "Ransomware and data breaches; outages at shared technology providers; systemic events hitting many insureds at once.",
      exposure: "Systemic scenario aggregates (cloud outage, widespread malware), war and state-backed attack exclusions (required at Lloyd’s), sublimits for dependent interruption.",
      tail: "Short for incident costs; liability and regulatory claims take longer.",
      watch: [
        "Systemic risk breaks the usual assumption that losses are independent.",
        "Rate falls since 2022 compound: check rate adequacy, not just rate change.",
        "Much of the premium is ceded by quota share, so net results depend on reinsurance terms."
      ],
      questions: [
        { q: "What would a major cloud provider outage cost us, by carrier?", good: "A modelled systemic scenario with a figure per carrier and dependent interruption sublimits applied.", next: "Which providers do most of our insureds depend on?" },
        { q: "How far has rate adequacy fallen since 2022?", good: "Cumulative rate change since the peak against claims trends, giving this year’s expected loss ratio.", next: "At what rate would we stop growing?" }
      ],
      flags: ["Growth by cutting retentions or widening dependent interruption cover.", "War or state-backed exclusions softened.", "Loss ratios judged before ransomware claims are reported."],
      loss: { text: "NotPetya (2017) spread worldwide in hours; Merck’s $1.4bn claim under its property policies was disputed as a war loss, lost by the insurers in the New Jersey courts, and settled in 2024. The July 2024 CrowdStrike outage cost the cyber market an estimated $0.4bn–1.5bn (CyberCube): one vendor, many insureds.", src: "CyberCube, July 2024; court reports" },
      market: { asOf: "2026", text: "Soft, but the cuts are smaller. Swiss Re puts rates about 5% down in 2026, after 13% in 2025, and Lloyd’s market rate adequacy for cyber was reported as “marginal” in Q2 2026.", src: "Swiss Re; Lockton, Q2 2026" },
      local: ["Which systemic scenarios exposure management runs, and how often.", "How much is ceded by quota share, and at what commission."]
    },
    {
      id: "structured", name: "Structured products", family: "Alternative risk transfer",
      line: "Bespoke, often multi-year deals that combine insurance with financing, built around a client’s balance sheet, capital or cash flow.",
      covers: "Multi-year and aggregate covers with experience accounts; loss portfolio transfers and adverse development covers on past years’ reserves; parametric covers that pay when a measured trigger is hit; reinsurance behind captives and fronted programmes; sometimes covers designed to relieve the buyer’s capital.",
      priced: "Deal by deal: the expected losses, discounted for the years the premium is held, plus a margin for the risk actually transferred, less any profit handed back to the buyer. Parametric covers are priced from a model of the trigger.",
      drivers: "Depends on the structure: the client’s own losses running above plan, old reserves deteriorating, a catastrophe hitting a parametric trigger, or a captive or reinsurer behind a fronted deal failing to pay.",
      exposure: "An aggregate limit per deal, often across several years; loss corridors and caps; collateral or funds withheld from counterparties; parametric triggers mapped against the property catastrophe book.",
      tail: "Varies: parametric pays within weeks; aggregate covers pay once the buyer’s retention is used up; covers on past years’ reserves run for many years.",
      watch: [
        "Risk transfer: a deal that does not transfer enough insurance risk is accounted for as a deposit, not as premium and claims.",
        "Experience accounts and profit shares hand part of the premium back when claims are low, so the expected refund belongs in the forecast.",
        "A few large, multi-year deals can make the year. Judge them over the whole term and on a discounted basis: a loss ratio near 100% can still make money when the premium is held for years."
      ],
      questions: [
        { q: "How was risk transfer tested on our largest structured deals, and who signed it off?", good: "A documented test for each deal, agreed with the carriers’ actuaries and auditors before binding, with the result on file.", next: "Which deals came closest to failing, and how would they be accounted for if they did?" },
        { q: "How much premium do we expect to hand back through experience accounts and profit shares?", good: "A deal-by-deal estimate at current claims experience, accrued in the carriers’ figures, with a clear rule on whether our commission is earned before or after refunds.", next: "What happens to our commission if a deal is commuted early?" }
      ],
      flags: ["Side agreements outside the main contract that change who bears the loss.", "A deal that improves the buyer’s reported results or capital far more than it changes its risk.", "Terms under which neither side can lose much: the deal is financing, not insurance."],
      loss: { text: "In December 2000 and March 2001 AIG wrote two reinsurance contracts for General Re that the SEC later called shams. They let AIG add $500m to its loss reserves, answering analysts who had criticised a fall in its reserves, without transferring real risk. AIG restated them as deposits, and in February 2006 agreed to pay $800m to settle SEC fraud charges over these and other deals, within a settlement of more than $1.6bn.", src: "SEC press release 2006-19, February 2006; AIG Form 10-Q, 2005" },
      market: { asOf: "October 2026", text: "Growing. Aon’s Q3 2026 overview describes buyers widening their options with captives, structured solutions, parametric products and other alternative risk transfer, helped by steady growth in multi-year capital from institutional investors.", src: "Aon, Global Insurance Market Insights, Q3 2026" },
      local: ["Which structures our book writes (multi-year aggregate, reserve covers, parametric, captive or fronting), and which carriers accept each.", "Who tests risk transfer before a deal is bound, and how refunds and commutations flow through our commission."]
    }
  ];
})();
