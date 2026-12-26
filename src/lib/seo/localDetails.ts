import type { CitySlug, LocalServiceSlug } from "@/lib/seo/localPages";

// Town-specific content for the city hubs and city + service pages.
// Every local fact here comes from one of the public sources listed in LOCAL_SOURCES,
// read December 2026. Claims about DiFiore itself only repeat what is already on the site
// (family-owned since 2003, Chadds Ford office, permit and inspection coordination,
// walkthrough before a written quote, calculator gives a planning range only).

export type LocalSourceKey =
  | "paUcc"
  | "paRadon"
  | "chaddsFordZoning"
  | "pennsburyCodes"
  | "concordPermit"
  | "westChesterHarb"
  | "eastGoshenPermits"
  | "wilmingtonPermits"
  | "delawareRadon";

export const LOCAL_SOURCES: Record<LocalSourceKey, { label: string; href: string }> = {
  paUcc: {
    label: "Pennsylvania Uniform Construction Code, 34 Pa. Code § 403.62 (permit exemptions)",
    href: "https://www.law.cornell.edu/regulations/pennsylvania/34-Pa-Code-SS-403-62",
  },
  paRadon: {
    label: "Pennsylvania DEP: Radon in the Home",
    href: "https://www.pa.gov/agencies/dep/programs-and-services/radiation-protection/radon-division/radon-in-the-home",
  },
  chaddsFordZoning: {
    label: "Chadds Ford Township: Zoning permits and Zoning Hearing Board applications",
    href: "https://www.chaddsfordpa.gov/services/page/zoning-permits-and-zoning-hearing-board-applications",
  },
  pennsburyCodes: {
    label: "Pennsbury Township: Building, Codes and Zoning Department",
    href: "https://pennsbury.pa.us/building-codes-and-zoning-department/",
  },
  concordPermit: {
    label: "Concord Township building permit application (Code Enforcement, Glen Mills)",
    href: "https://cms9files.revize.com/concordpa/document_center/Forms%20and%20Fee%20Schedules/BLDG%20PERMIT%2003-2023.pdf",
  },
  westChesterHarb: {
    label: "West Chester Borough HARB: Design Guidelines for the West Chester Historic District",
    href: "https://pa-westchester.civicplus.com/DocumentCenter/View/21592/HARB-Design-Guidelines",
  },
  eastGoshenPermits: {
    label: "East Goshen Township: Permits and inspections",
    href: "https://eastgoshen.org/services/permits-inspections/",
  },
  wilmingtonPermits: {
    label: "City of Wilmington: Construction and development permits",
    href: "https://www.wilmingtonde.gov/business/construction-development",
  },
  delawareRadon: {
    label: "Delaware Public Media: Delaware radon levels (American Lung Association report)",
    href: "https://www.delawarepublic.org/science-health-tech/2025-01-06/more-than-15-of-delaware-homes-have-high-levels-of-carcinogenic-radon-gas",
  },
};

export type LocalFaq = { question: string; answer: string };

export type CityHubDetail = {
  heading: string;
  points: string[];
  sources: LocalSourceKey[];
};

export type CityServiceDetail = {
  lead: string;
  faq: LocalFaq[];
  sources: LocalSourceKey[];
};

export const CITY_HUB_DETAILS: Record<CitySlug, CityHubDetail> = {
  "chadds-ford": {
    heading: "Before you plan a project in Chadds Ford",
    points: [
      "A Chadds Ford address does not always mean Chadds Ford Township. Pennsbury Township, for example, also uses Chadds Ford, PA 19317, and runs its own building, mechanical and plumbing permits.",
      "In Chadds Ford Township, new construction, additions and decks need a zoning permit, and the township map marks historic districts such as Dilworthtown.",
      "DiFiore Builders is based in Chadds Ford, so a walkthrough to check your home's conditions is close to home for our team.",
    ],
    sources: ["chaddsFordZoning", "pennsburyCodes"],
  },
  "glen-mills": {
    heading: "Before you plan a project in Glen Mills",
    points: [
      "Glen Mills is a mailing address, not a town of its own, and the 19342 ZIP code crosses township lines. Permits come from the township your home sits in.",
      "Concord Township, for example, takes building permit applications at its Code Enforcement Department on Thornton Road, with separate electrical, plumbing and HVAC permits.",
      "We confirm which township applies to your address when we review permit and HOA requirements for the scope.",
    ],
    sources: ["concordPermit"],
  },
  "west-chester": {
    heading: "Before you plan a project in West Chester",
    points: [
      "Inside West Chester Borough's historic district, exterior changes go through the Historical and Architectural Review Board (HARB), and the guidelines are strictest on the sides of a house you can see from the street.",
      "Homes with a West Chester address outside the borough, such as in West Goshen or East Goshen, follow that township's permit rules instead.",
      "East Goshen, for one, uses a building and impervious coverage permit worksheet, so lot coverage matters when you add on.",
    ],
    sources: ["westChesterHarb", "eastGoshenPermits"],
  },
  "wilmington-de": {
    heading: "Before you plan a project in the Wilmington area",
    points: [
      "Many Wilmington addresses, including North Wilmington, Brandywine Hundred and Pike Creek, sit outside the city limits in New Castle County, so the county, not the city, handles their permits.",
      "Inside the city, Wilmington requires permits for alterations and repairs, including electrical, plumbing and mechanical work, and historic districts get Design Review and Preservation Commission review.",
      "We check which office covers your address when we confirm the scope, before any work is scheduled.",
    ],
    sources: ["wilmingtonPermits"],
  },
};

export const CITY_SERVICE_DETAILS: Record<CitySlug, Record<LocalServiceSlug, CityServiceDetail>> = {
  "chadds-ford": {
    "roofing-siding": {
      lead:
        "Chadds Ford has older homes near the Brandywine and newer neighborhoods along Route 1, and the right roof and siding plan depends on the house. If your home sits in a historic district such as Dilworthtown, we look at exterior rules before you choose materials.",
      faq: [
        {
          question: "Does a historic district in Chadds Ford Township change a roofing or siding project?",
          answer:
            "It can. Chadds Ford Township's zoning map marks historic districts, including Dilworthtown, and properties there can face extra review. We check your property's zone during the walkthrough, before you settle on materials.",
        },
        {
          question: "Which office handles permits for a Chadds Ford roof?",
          answer:
            "It depends on your township, not the mailing address. Chadds Ford Township and Pennsbury Township both use Chadds Ford addresses, and each runs its own permit process. DiFiore coordinates the permits and inspections that apply.",
        },
      ],
      sources: ["chaddsFordZoning", "pennsburyCodes"],
    },
    "kitchen-remodeling": {
      lead:
        "Kitchen remodels in Chadds Ford often mean opening up older floor plans or moving a sink or range to a better spot. Under Pennsylvania's construction code, those changes usually need permits, so we plan them into the schedule from the start.",
      faq: [
        {
          question: "Do I need a permit to remodel my kitchen in Chadds Ford?",
          answer:
            "If the remodel adds or moves plumbing, gas lines or wiring, or cuts into a load-bearing wall, Pennsylvania's Uniform Construction Code does not treat it as an ordinary repair, so a permit is normally needed. Your township's code office makes the final call, and DiFiore coordinates the permits and inspections.",
        },
        {
          question: "Can I take out a wall to open my Chadds Ford kitchen?",
          answer:
            "Often, yes. If the wall is load-bearing, the beam and supports have to be planned and permitted before demolition. We evaluate structural constraints early and bring in engineering where it is needed.",
        },
      ],
      sources: ["paUcc", "pennsburyCodes"],
    },
    "bathroom-remodeling": {
      lead:
        "Many Chadds Ford bathroom projects start with an older layout that no longer fits how the family lives. We help you decide early whether to keep fixtures where they are or move them, since that choice drives the permit, the schedule and the budget.",
      faq: [
        {
          question: "Will moving my shower or toilet need a permit in Chadds Ford?",
          answer:
            "Usually. Adding or relocating drain, vent or water piping is not an ordinary repair under Pennsylvania's construction code, so a permit is typically needed. Keeping fixtures in place can simplify the job, and we price both options so you can compare.",
        },
        {
          question: "Which township reviews a Chadds Ford bathroom remodel?",
          answer:
            "The one your home is in. Pennsbury Township, which also uses Chadds Ford addresses, takes building, mechanical and plumbing permit applications through its own codes department. We confirm the right office when we confirm the scope.",
        },
      ],
      sources: ["paUcc", "pennsburyCodes"],
    },
    "home-additions": {
      lead:
        "A Chadds Ford addition has to fit the lot, the zoning and the character of the home. Chadds Ford Township requires a zoning permit for additions, so we check zoning and lot limits before design gets far along.",
      faq: [
        {
          question: "Do I need a zoning permit for an addition in Chadds Ford Township?",
          answer:
            "Yes. Chadds Ford Township lists additions, new construction and decks among the projects that need a zoning permit application. If a design needs relief from the zoning code, that goes to the Zoning Hearing Board.",
        },
        {
          question: "How do I find out what my Chadds Ford lot allows?",
          answer:
            "Start with the township zoning map and code, which set your property's zone and what it permits. We review lot, structure and zoning constraints during the feasibility review, before you pay for full plans.",
        },
      ],
      sources: ["chaddsFordZoning"],
    },
    "basement-finishing": {
      lead:
        "Chadds Ford basements can become offices, playrooms or guest space, but two things come first: radon and a safe way out. Pennsylvania's DEP says about 40% of homes tested in the state are above the radon action level, and basements usually read highest.",
      faq: [
        {
          question: "Should I test for radon before finishing my Chadds Ford basement?",
          answer:
            "Yes. Pennsylvania's DEP reports that roughly 40% of homes tested statewide are above the EPA action level of 4 pCi/L, and levels are often highest in basements. Testing before framing means any mitigation system can go in before walls close up.",
        },
        {
          question: "Does a finished basement in Chadds Ford need an egress window?",
          answer:
            "If it will have a bedroom, yes. The residential code calls for an emergency escape opening in each basement sleeping room, at least 5.7 square feet clear and no more than 44 inches off the floor. We plan egress, electrical and finish work around those rules.",
        },
      ],
      sources: ["paRadon"],
    },
  },
  "glen-mills": {
    "roofing-siding": {
      lead:
        "Glen Mills homes span several townships, so a roof or siding project starts with confirming which one you are in. From there, we inspect the decking, flashing and siding and give you a clear repair-or-replace recommendation.",
      faq: [
        {
          question: "Who issues permits for roofing work in Glen Mills?",
          answer:
            "Your township, not the post office. The Glen Mills 19342 ZIP code crosses township lines. Concord Township, for example, handles permits through its Code Enforcement Department on Thornton Road. We confirm the right office for your address.",
        },
        {
          question: "Can you replace roofing and siding on my Glen Mills home in one project?",
          answer:
            "Yes. We coordinate roofing, siding, trim and gutters together so scheduling and warranties line up, which also means one set of inspections to plan around.",
        },
      ],
      sources: ["concordPermit"],
    },
    "kitchen-remodeling": {
      lead:
        "Some Glen Mills kitchens only need new finishes, while others need a new layout. Either way, we sort out early which changes need a permit from your township.",
      faq: [
        {
          question: "Does a Glen Mills kitchen remodel need permits?",
          answer:
            "If you add or move plumbing, gas or wiring, or change a load-bearing wall, Pennsylvania's construction code treats it as more than an ordinary repair, so permits are normally needed. In Concord Township, electrical, plumbing and HVAC permits are separate from the building permit.",
        },
        {
          question: "Do HOA rules apply to my Glen Mills kitchen project?",
          answer:
            "If your neighborhood has an HOA, it may set rules on work hours, dumpsters or exterior changes. We review HOA and permit requirements when we confirm the scope so there are no surprises once work starts.",
        },
      ],
      sources: ["paUcc", "concordPermit"],
    },
    "bathroom-remodeling": {
      lead:
        "A Glen Mills bathroom remodel can be a quick refresh or a full rebuild. We help you choose by showing what changes with each option: which permits apply, how long the room is out of service and what it costs.",
      faq: [
        {
          question: "Will my Glen Mills bathroom remodel need a plumbing permit?",
          answer:
            "If pipes are added or moved, usually yes. Pennsylvania's construction code does not count new or relocated piping as an ordinary repair, and townships such as Concord issue plumbing permits separately. A like-for-like fixture swap may not need one; your township decides.",
        },
        {
          question: "How long will my Glen Mills bathroom be out of use?",
          answer:
            "It depends on scope and inspection timing, which is why we sequence the work and give you a realistic schedule before starting. A cosmetic update with fixtures left in place is shorter than a layout change that needs rough-in inspections.",
        },
      ],
      sources: ["paUcc", "concordPermit"],
    },
    "home-additions": {
      lead:
        "Glen Mills families often add a first-floor suite, a bigger family room or space over the garage. Each township sets its own zoning, and Concord Township, for example, has specific permit tracks for two-story and second-floor additions.",
      faq: [
        {
          question: "Can I build a second-floor addition on my Glen Mills house?",
          answer:
            "Often, if the structure can carry it. Concord Township's building permit application lists second-floor additions over existing structures and two-story additions as their own categories. We review the structure and zoning first, then design around what the lot and frame allow.",
        },
        {
          question: "Will my Glen Mills addition match the rest of the house?",
          answer:
            "That is the goal. We plan siding, roofing, trim and proportions so the addition looks like it was always there, and we work within any HOA rules on exterior materials.",
        },
      ],
      sources: ["concordPermit"],
    },
    "basement-finishing": {
      lead:
        "Finished basements are one of the most common ways Glen Mills homeowners gain space without an addition. We start with moisture, radon and egress, because those decide what the finished room can be.",
      faq: [
        {
          question: "Is radon a concern in Glen Mills basements?",
          answer:
            "It can be anywhere in Pennsylvania. The state DEP says about 40% of homes tested statewide are above the 4 pCi/L action level, and basements tend to read highest. Testing before framing lets any mitigation go in before walls are closed.",
        },
        {
          question: "Do I need a permit to finish my Glen Mills basement?",
          answer:
            "In most cases, yes. Finishing a basement is not on Pennsylvania's list of permit-exempt work, and new wiring, plumbing or walls take it past an ordinary repair. We handle the permit and inspection steps with your township.",
        },
      ],
      sources: ["paRadon", "paUcc"],
    },
  },
  "west-chester": {
    "roofing-siding": {
      lead:
        "West Chester has two kinds of roofing and siding jobs: homes inside the borough's historic district, where the street-facing sides get design review, and homes in the surrounding townships, where the township's permit rules apply. We sort out which one you have first.",
      faq: [
        {
          question: "Can I put vinyl siding on a house in West Chester's historic district?",
          answer:
            "Usually not on the front. The borough's HARB guidelines say vinyl and aluminum siding are not appropriate substitutes except on secondary facades, and asphalt shingles are not recommended on roof slopes visible from the street. Slate-look substitutes and painted standing-seam metal are acceptable options.",
        },
        {
          question: "Does every roof repair in the West Chester historic district go to HARB?",
          answer:
            "No. The guidelines exempt flat roof replacement from needing a certificate, and in-kind repairs with matching materials are handled administratively by the borough. Material changes on visible roofs are what typically go to review.",
        },
      ],
      sources: ["westChesterHarb"],
    },
    "kitchen-remodeling": {
      lead:
        "West Chester kitchens include borough rowhomes with tight footprints and township homes with room to expand. We plan the layout around your space and the permits a layout change brings with it.",
      faq: [
        {
          question: "Does a kitchen remodel in West Chester Borough need HARB approval?",
          answer:
            "Not for interior work. HARB reviews exterior changes in the historic district. If your kitchen project adds a window, door or bump-out on a visible side of the house, that part may need review.",
        },
        {
          question: "What makes a West Chester kitchen remodel need a permit?",
          answer:
            "Adding or moving plumbing, gas or wiring, or cutting a load-bearing wall, takes the job past an ordinary repair under Pennsylvania's construction code. The borough or your township's code office confirms what is required, and DiFiore coordinates the permits and inspections.",
        },
      ],
      sources: ["westChesterHarb", "paUcc"],
    },
    "bathroom-remodeling": {
      lead:
        "In West Chester, bathroom remodels often mean working within older borough homes with limited space, or updating builder-grade baths in the townships. Waterproofing comes first either way, because tile is only as good as what is behind it.",
      faq: [
        {
          question: "Can you remodel a small bathroom in an older West Chester home?",
          answer:
            "Yes. In tight borough bathrooms we often keep fixtures in place and focus on waterproofing, tile and storage, which avoids moving pipes. If a new layout is worth it, we scope the plumbing and permit work that comes with it.",
        },
        {
          question: "Who handles permits for a bathroom in West Chester?",
          answer:
            "It depends on where the home is. West Chester Borough has its own code office, and addresses outside the borough, such as in East Goshen or West Goshen, go through that township. We confirm which applies when we set the scope.",
        },
      ],
      sources: ["paUcc", "eastGoshenPermits"],
    },
    "home-additions": {
      lead:
        "A West Chester addition depends heavily on location. In the borough's historic district, HARB judges additions mainly on massing. In nearby townships, zoning and lot coverage limits set how big you can build.",
      faq: [
        {
          question: "Can I build an addition in West Chester's historic district?",
          answer:
            "Yes, with review. The borough's HARB guidelines call massing the single most important factor when evaluating additions, and new dormers are allowed only on secondary facades.",
        },
        {
          question: "Does lot coverage limit additions in East Goshen or other West Chester townships?",
          answer:
            "It can. East Goshen Township, for example, uses a building and impervious coverage permit worksheet, so new roof area and paving count against your lot. We check coverage and setbacks during the feasibility review.",
        },
      ],
      sources: ["westChesterHarb", "eastGoshenPermits"],
    },
    "basement-finishing": {
      lead:
        "West Chester basements range from older stone foundations to newer poured walls. Moisture, radon and egress shape the plan for both.",
      faq: [
        {
          question: "Can an older stone-foundation basement in West Chester be finished?",
          answer:
            "Often, but moisture has to be handled first. We evaluate moisture sources up front and build the scope around mitigation and durable materials before any framing goes up.",
        },
        {
          question: "What should I test before finishing a West Chester basement?",
          answer:
            "Radon. Pennsylvania's DEP says about 40% of homes tested in the state are above the 4 pCi/L action level, and basements usually read highest. If the basement will include a bedroom, it also needs an emergency escape opening.",
        },
      ],
      sources: ["paRadon"],
    },
  },
  "wilmington-de": {
    "roofing-siding": {
      lead:
        "Wilmington-area roofing and siding projects start with one question: is the home inside the city or in New Castle County? North Wilmington, Brandywine Hundred and Pike Creek are county, which changes who issues the permit.",
      faq: [
        {
          question: "Do I need a permit to repair my roof in Wilmington?",
          answer:
            "Inside the City of Wilmington, permits are required for alterations and repairs to existing structures. Homes outside the city, such as in Brandywine Hundred or Pike Creek, go through New Castle County instead. We confirm which applies to your address.",
        },
        {
          question: "Are there historic rules for siding in the City of Wilmington?",
          answer:
            "In the city's historic districts, exterior work gets Design Review and Preservation Commission review as part of permitting. We check whether your property is in a district before you pick materials.",
        },
      ],
      sources: ["wilmingtonPermits"],
    },
    "kitchen-remodeling": {
      lead:
        "Wilmington kitchen remodels run from city rowhomes to larger homes in North Wilmington. Inside the city, even repair work on plumbing, electrical and mechanical systems needs a permit, so we build permit time into the plan.",
      faq: [
        {
          question: "Does a kitchen remodel in the City of Wilmington need a permit?",
          answer:
            "Very likely. The city requires permits for alterations and repairs, and it names electrical, plumbing and mechanical work as repairs that count. The city lists the 2018 International Residential Code among its adopted codes.",
        },
        {
          question: "Is my North Wilmington kitchen handled by the city?",
          answer:
            "Usually not. North Wilmington and Brandywine Hundred are unincorporated parts of New Castle County, so the county reviews their permits. We confirm the right office before work is scheduled.",
        },
      ],
      sources: ["wilmingtonPermits"],
    },
    "bathroom-remodeling": {
      lead:
        "A Wilmington bathroom remodel works best when the plan accounts for the age of the plumbing behind the walls. We open with waterproofing and a clear plumbing scope, then pick finishes that will hold up.",
      faq: [
        {
          question: "Do I need a plumbing permit for a bathroom in Wilmington?",
          answer:
            "Inside the city, plumbing repairs and alterations need permits. Outside the city limits, such as in Pike Creek, New Castle County sets the rules. We handle the permit and inspection steps with whichever office applies.",
        },
        {
          question: "Can you update a Wilmington bathroom without moving the fixtures?",
          answer:
            "Yes. Keeping fixtures in place keeps plumbing work and permit steps smaller. We can scope a cosmetic update or a full reconfiguration and show you the difference in cost and schedule.",
        },
      ],
      sources: ["wilmingtonPermits"],
    },
    "home-additions": {
      lead:
        "Adding on in the Wilmington area means working with either the city's zoning and design review or New Castle County's land use rules. We check which applies, then plan the addition around setbacks, structure and how it will look from the street.",
      faq: [
        {
          question: "What reviews does an addition in the City of Wilmington go through?",
          answer:
            "The city's construction permitting includes zoning and building review, and properties in historic districts also get Design Review and Preservation Commission review. We plan for those steps before design is final.",
        },
        {
          question: "Is an addition in Pike Creek or Brandywine Hundred permitted by the city?",
          answer:
            "No. Those areas are in unincorporated New Castle County, so the county handles zoning and permits. We confirm your property's office and limits during the feasibility review.",
        },
      ],
      sources: ["wilmingtonPermits"],
    },
    "basement-finishing": {
      lead:
        "Wilmington-area basements are often prone to moisture, so a finished basement starts with a plan to keep water out. Radon testing and egress for any bedroom are part of the same early checklist.",
      faq: [
        {
          question: "Is radon a concern for Wilmington-area basements?",
          answer:
            "It is worth testing. An American Lung Association report found about 15% of Delaware homes have high radon levels, and the state Division of Public Health can help you find certified mitigation professionals. Testing before framing lets any system go in before walls close.",
        },
        {
          question: "Does a basement bedroom in Wilmington need an egress window?",
          answer:
            "Yes. The International Residential Code, which the City of Wilmington lists among its adopted codes, calls for an emergency escape opening in each basement sleeping room, at least 5.7 square feet clear with the bottom no more than 44 inches above the floor.",
        },
      ],
      sources: ["delawareRadon", "wilmingtonPermits"],
    },
  },
};
