import {
  Target,
  DollarSign,
  Calendar,
  Scale,
  Users,
  Layers,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface ServiceSection {
  heading: string;
  body: string[];
}

export interface RelatedProject {
  /** Matches the `id` of an entry in src/pages/Projects.tsx, used as a page anchor. */
  id: string;
  title: string;
  detail: string;
}

export interface ServiceDetail {
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  /** Short kicker shown above the H1 on the detail page. */
  eyebrow: string;
  lead: string[];
  sections: ServiceSection[];
  relatedProjects: RelatedProject[];
}

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  /** Where the card's "Read more" link goes. */
  linkTo: string;
  /**
   * Route segment under /services/. Present only for services that own a
   * detail page. First Nations work is deliberately excluded: it already has
   * a dedicated top-level page, and a second page on the same topic would
   * compete with it in search rather than add anything.
   */
  slug?: string;
  detail?: ServiceDetail;
}

/**
 * Coverage advertised as schema.org areaServed on every service page.
 * Ontario is the base of operations. The remaining regions match those already
 * claimed on the About page, so the structured data and the copy agree.
 */
export const SERVICE_AREAS = [
  { "@type": "Country", "name": "Canada" },
  { "@type": "State", "name": "Ontario" },
  { "@type": "State", "name": "British Columbia" },
  { "@type": "State", "name": "Alberta" },
  { "@type": "State", "name": "Nova Scotia" },
  { "@type": "State", "name": "Northwest Territories" },
];

export const services: Service[] = [
  {
    icon: Target,
    title: "Cost Estimation & Analysis",
    description:
      "Precise, customized cost estimation services that support informed decision-making and successful project delivery.",
    points: [
      "Accurate quantity take-offs leveraging advanced software",
      "Comprehensive labor, materials, equipment & subcontractor evaluations",
      "Risk matrices to identify, quantify, and mitigate project risks",
      "Benchmarking against industry standards for competitive budgets",
    ],
    linkTo: "/services/cost-estimation",
    slug: "cost-estimation",
    detail: {
      seoTitle: "Cost Estimation Services for Heavy Civil Construction",
      seoDescription:
        "Independent heavy civil cost estimating: quantity take-offs, labour and equipment pricing, risk allowances and estimate review. Bridges, dams, roads and structures across Canada.",
      seoKeywords:
        "cost estimation services, heavy civil cost estimating, construction cost estimator Ontario, quantity take-off services, bid estimating, independent estimate review, infrastructure cost estimate Canada",
      eyebrow: "Cost Estimation",
      lead: [
        "An estimate is a commitment. Once the number goes into a tender it becomes the budget the project is measured against for the next several years, and every assumption behind it either holds or gets paid for later.",
        "We have produced estimates on heavy civil work ranging from a $17 million dam replacement in Prince Rupert to a $104 million river crossing in northern British Columbia. The method does not change with the contract value. Quantities get measured rather than guessed, production rates come from work that resembles the job in front of us, and risk gets priced instead of absorbed.",
      ],
      sections: [
        {
          heading: "What the estimate covers",
          body: [
            "Quantity take-offs are built from the drawings and specifications rather than carried over from a previous job with a similar description. Labour, material, equipment and subcontractor pricing is assembled separately so that each can be tested on its own.",
            "Site overhead, escalation, bonding and insurance are carried explicitly rather than folded into a percentage. Where an item cannot be priced with confidence, it is identified as such instead of being buried in a contingency line that nobody can account for six months later.",
          ],
        },
        {
          heading: "Where estimates go wrong",
          body: [
            "Most cost overruns are already visible in the estimate before the job starts. Scope falls through the gap between two drawing sets and neither party carries it. Production rates get borrowed from a site with better access, better ground or a longer working season. Temporary works go unpriced because they do not appear on the drawings. Utility relocations get assumed to be somebody else's cost.",
            "Checking an estimate for these gaps costs a fraction of what it costs to find them in month eight.",
          ],
        },
        {
          heading: "Independent estimate review",
          body: [
            "We also review estimates prepared by others. Owners use this before committing a budget to a council or a board. Contractors use it as a second opinion on a bid that carries real exposure.",
            "The output is a written assessment of where the number is soft and what it would take to firm it up, not a rebuild of the estimate from scratch.",
          ],
        },
      ],
      relatedProjects: [
        {
          id: "halfway",
          title: "Halfway River Bridge Construction",
          detail: "$104.6M crossing for the BC Ministry of Transportation. Estimate developed for accuracy and feasibility.",
        },
        {
          id: "qew",
          title: "Q.E.W. CN/CP Overpass Replacement",
          detail: "$41.4M overpass replacement for Ministry of Transportation Ontario.",
        },
        {
          id: "strandherd",
          title: "Strandherd Armstrong Bridge",
          detail: "$66M bridge for the City of Ottawa. Cost-to-complete estimate prepared mid-project.",
        },
      ],
    },
  },
  {
    icon: DollarSign,
    title: "Cost Management & Budget Control",
    description:
      "Maintaining financial discipline throughout the entire project lifecycle.",
    points: [
      "Comprehensive project budgets aligned with objectives",
      "Cost coding structures for seamless tracking",
      "Continuous monitoring and forecasting for early overrun detection",
      "Cash flow analysis and funding optimization",
    ],
    linkTo: "/services/cost-management",
    slug: "cost-management",
    detail: {
      seoTitle: "Construction Cost Management & Budget Control",
      seoDescription:
        "Cost control for heavy civil projects: cost coding structures, cost-to-complete forecasting, earned value reporting and cash flow analysis across Canada.",
      seoKeywords:
        "construction cost management, project budget control, cost control consultant, cost to complete forecasting, cost coding structure, construction cash flow analysis, heavy civil cost control Ontario, construction cost management Canada",
      eyebrow: "Cost Management",
      lead: [
        "The estimate stops being useful the day the job starts unless somebody carries it forward. Cost control is the work of keeping the approved budget and the money actually being spent in the same conversation, early enough that the gap can still be closed.",
      ],
      sections: [
        {
          heading: "Setting a budget up so it can be tracked",
          body: [
            "The estimate gets translated into a cost coding structure before the first invoice arrives. This sounds administrative and it decides everything downstream.",
            "A code structure that mirrors the estimate but not the way crews actually book their time produces reports that are accurate and useless at the same time. Codes have to match how the work is performed, supervised and invoiced, or the variances they report cannot be acted on.",
          ],
        },
        {
          heading: "Forecasting rather than reporting",
          body: [
            "A monthly report showing what has been spent is history. A forecast shows the expected cost at completion based on what has actually been produced, and it is the only number that allows anyone to act while acting is still possible.",
            "Where a cost code is trending against its budget, the question worth asking is whether production is behind or the original allowance was wrong. Those two problems look identical on a report and have completely different fixes.",
          ],
        },
        {
          heading: "Cash flow and funding",
          body: [
            "Heavy civil work carries long gaps between expenditure and payment, and holdback compounds it. Projecting the draw against the billing schedule shows where financing will be needed before it becomes urgent, and where a change in the sequence of work would ease the peak.",
          ],
        },
      ],
      relatedProjects: [
        {
          id: "kirby",
          title: "Kirby Road Extension",
          detail: "$52.7M Design-Build for the City of Vaughan. Project baselines and management plan directed from the outset.",
        },
      ],
    },
  },
  {
    icon: Calendar,
    title: "Project Scheduling & Planning",
    description:
      "Efficient scheduling and resource allocation to achieve project goals on time.",
    points: [
      "Baseline schedules tailored to project-specific requirements",
      "Two-week look-ahead schedules to meet key milestones",
      "Schedule risk analysis for critical path identification",
      "Periodic updates and reporting for project alignment",
    ],
    linkTo: "/services/project-scheduling",
    slug: "project-scheduling",
    detail: {
      seoTitle: "Project Scheduling & CPM Planning Services",
      seoDescription:
        "CPM scheduling for heavy civil construction: baseline schedules, two-week look-aheads, schedule risk analysis and contemporaneous updates. Ontario and across Canada.",
      seoKeywords:
        "CPM scheduling services, construction project scheduling, baseline schedule development, schedule risk analysis, look ahead schedule, critical path method consultant, construction planning Ontario, construction scheduling consultant Canada",
      eyebrow: "Scheduling & Planning",
      lead: [
        "A schedule earns its place when it describes how the work will actually be built. Many do not. They set out an order of activities that satisfies a contract requirement, then sit untouched while the job is run off a whiteboard in the site trailer.",
      ],
      sections: [
        {
          heading: "Building the baseline",
          body: [
            "The baseline gets built around physical constraints first. Access and laydown, crane positions, concrete pours that cannot be interrupted, environmental windows, and track or lane closures that are granted months in advance and cannot be moved.",
            "Activity durations come after that. A duration set without reference to the constraint that governs it is a wish rather than a plan.",
          ],
        },
        {
          heading: "Look-ahead schedules",
          body: [
            "The two week look-ahead is what the site actually uses. Naming the crews, equipment and materials required for each activity in the window turns a scheduling document into a resourcing and procurement check.",
            "Most schedule slippage becomes visible here about two weeks before it shows up anywhere near the baseline.",
          ],
        },
        {
          heading: "Schedule risk analysis",
          body: [
            "The critical path printed in the schedule is often not the path that will actually delay the job. Weather windows, permit dependencies, single-source material and utility coordination sit comfortably off the critical path right up until they do not.",
            "Testing the schedule against those exposures produces a realistic completion range instead of a single date that nobody believes.",
          ],
        },
        {
          heading: "Keeping the schedule current",
          body: [
            "A schedule that is not updated against actual progress stops being evidence. If a delay claim is ever needed, the contemporaneous updates are the record that supports it, and they cannot be reconstructed convincingly after the fact.",
          ],
        },
      ],
      relatedProjects: [
        {
          id: "kirby",
          title: "Kirby Road Extension",
          detail: "$52.7M Design-Build for the City of Vaughan, with project baselines directed from the outset.",
        },
        {
          id: "woodworth",
          title: "Woodworth Dam Replacement",
          detail: "$17M replacement in Prince Rupert, delivered through COVID-19 with revised protocols and flexible schedules.",
        },
      ],
    },
  },
  {
    icon: Scale,
    title: "Claims & Dispute Resolution",
    description:
      "Specialized consulting to manage claims and mitigate disputes effectively.",
    points: [
      "Claims preparation with cost and schedule analysis",
      "Dispute avoidance strategies and risk assessment",
      "Delay and disruption forensic analysis",
      "Expert reporting for arbitration, mediation, or litigation",
    ],
    linkTo: "/services/claims-dispute-resolution",
    slug: "claims-dispute-resolution",
    detail: {
      seoTitle: "Construction Claims & Dispute Resolution",
      seoDescription:
        "Construction claims consulting across Ontario and Canada: delay and disruption analysis, quantum assessment, dispute avoidance and expert reporting for mediation, arbitration and litigation.",
      seoKeywords:
        "construction claims consultant, delay and disruption analysis, construction dispute resolution, forensic schedule analysis, quantum expert construction, claims preparation Ontario, construction expert witness Canada",
      eyebrow: "Claims & Disputes",
      lead: [
        "Most disputes on heavy civil projects are not arguments about entitlement. They are arguments about records. The party with the better contemporaneous documentation usually prevails, regardless of who was treated unfairly.",
      ],
      sections: [
        {
          heading: "Preparing a claim",
          body: [
            "A claim is a demonstration of cause and effect. The event has to be tied to an entitlement under the contract, then to a measurable cost or delay, then to the records that establish both.",
            "Where contemporaneous records are thin, the claim is weak no matter how unreasonable the situation was. Most of the work sits in the reconstruction and the sequencing rather than in the argument itself.",
          ],
        },
        {
          heading: "Delay and disruption analysis",
          body: [
            "Delay analysis compares the plan against what happened and isolates which events actually moved the completion date. Concurrency has to be dealt with honestly, because an opposing expert will find it.",
            "Disruption is harder. The work still got done, just less efficiently than it should have been. Establishing a measured mile against a comparable unaffected period is usually the most defensible approach available.",
          ],
        },
        {
          heading: "Avoiding the dispute",
          body: [
            "Notice provisions get missed. Records get kept for production purposes rather than for entitlement. Changes get worked before they are priced, and the leverage disappears the moment the work is complete.",
            "Reviewing these habits early in a project costs very little set against the alternative.",
          ],
        },
        {
          heading: "Expert reporting",
          body: [
            "Where a matter proceeds to mediation, arbitration or litigation, the analysis has to survive examination by an opposing expert. That constrains how it is prepared from the first day rather than the last.",
          ],
        },
      ],
      relatedProjects: [
        {
          id: "qew",
          title: "Q.E.W. CN/CP Overpass Replacement",
          detail: "Access agreements negotiated with CP Rail, alongside subcontractor and supplier negotiations.",
        },
      ],
    },
  },
  {
    icon: Users,
    title: "Indigenous & First Nations Partnerships",
    description:
      "Fostering meaningful engagement and sustainable development with Indigenous communities.",
    points: [
      "Building collaborative relationships with First Nations communities",
      "Training and mentorship programs to enhance skills",
      "Integrating community engagement into project delivery",
    ],
    linkTo: "/first-nations",
  },
  {
    icon: Layers,
    title: "Alternative Project Delivery",
    description:
      "Strategic guidance across P3, Design-Build, DBF, and DBFOM delivery models.",
    points: [
      "Risk allocation, contractual frameworks, and procurement strategies",
      "Proven experience on major Canadian infrastructure projects",
      "Lifecycle costing and value-for-money analysis",
    ],
    linkTo: "/services/alternative-project-delivery",
    slug: "alternative-project-delivery",
    detail: {
      seoTitle: "Alternative Project Delivery: P3, Design-Build & DBFOM",
      seoDescription:
        "Advisory on P3, Design-Build, DBF and DBFOM delivery: risk allocation, procurement structure, lifecycle costing and value-for-money analysis on Canadian infrastructure.",
      seoKeywords:
        "alternative project delivery, P3 consultant Canada, design-build advisory, DBFOM, DBF procurement, risk allocation infrastructure, value for money analysis, lifecycle costing construction, P3 advisory Ontario, alternative delivery Canada",
      eyebrow: "Project Delivery",
      lead: [
        "The delivery model decides who carries which risk, and it does so before any design work has been done. Getting it wrong is expensive in a way that no amount of good project management later will recover.",
      ],
      sections: [
        {
          heading: "Choosing the model",
          body: [
            "Design-Bid-Build, Design-Build, DBF and DBFOM each place risk with a different party. The useful question is not which model is best but which risks the owner is genuinely able to manage and which are better priced by the market.",
            "Risk transferred to a party that cannot control it comes back as contingency in the bid price. The owner pays for it either way, and pays more when the transfer was nominal.",
          ],
        },
        {
          heading: "Procurement and contract structure",
          body: [
            "Payment mechanisms, performance regimes and handback requirements shape behaviour for the entire life of the agreement. Ambiguity in a schedule to a P3 agreement does not stay theoretical across a thirty year concession.",
          ],
        },
        {
          heading: "Bidding under alternative delivery",
          body: [
            "Design-Build moves estimating into a design that is not finished. Pricing has to carry an explicit allowance for design development, a stated position on which specification interpretation is being relied on, and a clear record of what has been excluded.",
            "On the Kirby Road Extension in Vaughan, a $52.7 million Design-Build for the City of Vaughan, that meant running contract and designer negotiations alongside the estimate itself rather than after it.",
          ],
        },
        {
          heading: "Lifecycle costing",
          body: [
            "Value for money across a concession period rests on maintenance and renewal assumptions made decades in advance. Small changes to those assumptions move the result more than the construction price does.",
          ],
        },
      ],
      relatedProjects: [
        {
          id: "kirby",
          title: "Kirby Road Extension",
          detail: "$52.7M Design-Build for the City of Vaughan, including contract and designer negotiation.",
        },
      ],
    },
  },
  {
    icon: Wrench,
    title: "Constructability Services",
    description:
      "Ensuring projects are practical, efficient, and risk-managed from the start.",
    points: [
      "Review of drawings and specs for clarity and buildability",
      "Construction sequencing, phasing, and site logistics assessment",
      "Budget cross-checks and value engineering opportunities",
      "Early identification of utility conflicts and access constraints",
    ],
    linkTo: "/services/constructability",
    slug: "constructability",
    detail: {
      seoTitle: "Constructability Review Services",
      seoDescription:
        "Constructability reviews for heavy civil projects across Ontario and Canada: buildability of drawings and specifications, sequencing and site logistics, means and methods, and early conflict identification.",
      seoKeywords:
        "constructability review, constructability services, constructability consultant Ontario, buildability review, construction sequencing analysis, means and methods engineering, value engineering civil construction, site logistics planning, constructability review Canada",
      eyebrow: "Constructability",
      lead: [
        "A constructability review asks one question of a design. Can this actually be built, with the equipment and access available, in the sequence and the time allowed?",
        "It is a question best asked while the answer can still change the drawings.",
      ],
      sections: [
        {
          heading: "Reviewing drawings and specifications",
          body: [
            "Drawings get read for buildability rather than for design compliance. Conflicts between disciplines, details that assume access that will not exist, tolerances that cannot be achieved by the specified method, and specification clauses that contradict what is drawn.",
            "Every one of these is inexpensive to resolve on paper and expensive to resolve in the field with a crew standing by.",
          ],
        },
        {
          heading: "Sequencing and site logistics",
          body: [
            "The review covers how the site will actually function. Crane positions and reach, laydown area, haul routes, temporary works, staging under live traffic, and what happens when two trades need the same space in the same week.",
            "On the Q.E.W. CN/CP Overpass Replacement in Fort Erie, site access was the governing constraint. An abandoned CP rail corridor was used to open up multiple access points that the original approach did not provide.",
          ],
        },
        {
          heading: "Means and methods",
          body: [
            "Where a specified method is impractical, an alternative gets developed and priced rather than argued about.",
            "On the Woodworth Dam Replacement in Prince Rupert, poor rock quality led to the rock bolting sequence being re-engineered. On the Halfway River Bridge near Fort St. John, a $104.6 million crossing for the BC Ministry of Transportation, the work included designing a formwork system suited to the site. On the Strandherd Armstrong Bridge in Ottawa, the steel arch erection required a purpose-built approach.",
          ],
        },
        {
          heading: "Finding the conflicts early",
          body: [
            "Utility conflicts, permit dependencies, environmental windows and railway or roadway access agreements all carry long lead times.",
            "Found during design, they are a scheduling matter. Found during construction, they are a claim.",
          ],
        },
        {
          heading: "When to run the review",
          body: [
            "The value of a constructability review falls as the design advances. At thirty percent design, the findings change the drawings. At ninety percent, they change the price.",
          ],
        },
      ],
      relatedProjects: [
        {
          id: "woodworth",
          title: "Woodworth Dam Replacement",
          detail: "Rock bolting sequence re-engineered in response to poor rock quality, with value engineering proposals.",
        },
        {
          id: "qew",
          title: "Q.E.W. CN/CP Overpass Replacement",
          detail: "Limited site access resolved by opening multiple access points through an abandoned CP rail corridor.",
        },
        {
          id: "halfway",
          title: "Halfway River Bridge Construction",
          detail: "Formwork system solutions designed for a $104.6M crossing in northern British Columbia.",
        },
        {
          id: "strandherd",
          title: "Strandherd Armstrong Bridge",
          detail: "Steel erection solutions delivered on a $66M bridge for the City of Ottawa.",
        },
      ],
    },
  },
];

/** Services that own a detail page under /services/. */
export const detailedServices = services.filter(
  (service): service is Service & { slug: string; detail: ServiceDetail } =>
    Boolean(service.slug && service.detail)
);

export const getServiceBySlug = (slug: string | undefined) =>
  detailedServices.find((service) => service.slug === slug);
