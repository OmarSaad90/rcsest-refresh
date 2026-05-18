import { Link } from "react-router-dom";
import { ArrowRight, MapPin, DollarSign, Clock, Building2, Users } from "lucide-react";
import { motion } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import PageSEO from "@/components/PageSEO";
import heroBridge from "@/assets/hero-bridge.jpg";
import projectDam from "@/assets/actual/woodworth.jpg";
import projectOverpass from "@/assets/project-overpass.jpg";
import projectHalfway from "@/assets/actual/Halfway-River-Bridge-West-opt2-scaled.jpg";
import projectBridgeArch from "@/assets/actual/A-steel-arch-erection-on-the-Strandherd-Armstrong-Bridge-in-Ottawa.jpg";
import projectRoad from "@/assets/actual/Kirby-Road-Extension.jpg";

interface Project {
  id: string;
  title: string;
  location: string;
  client: string;
  contractor: string;
  method: string;
  cost: string;
  timeline: string;
  image: string;
  role: string[];
  challenges?: string[];
}

const projects: Project[] = [
  {
    id: "woodworth",
    title: "Woodworth Dam Replacement",
    location: "Prince Rupert, B.C.",
    client: "City of Prince Rupert",
    contractor: "Eiffage Canada",
    method: "Bid-Build",
    cost: "$17,000,000",
    timeline: "Sept 2019 – Oct 2022",
    image: projectDam,
    role: [
      "Developed the cost estimate",
      "Provided value engineering proposals",
      "Designed innovative means and methods solutions",
      "Led First Nations engagement efforts",
    ],
    challenges: [
      "Remote working area: secured local housing for workforce",
      "High fluctuating tides: collaborated with local barge firm",
      "COVID-19: implemented health protocols and flexible schedules",
      "Poor rock quality: re-engineered rock bolting sequence",
    ],
  },
  {
    id: "qew",
    title: "Q.E.W. CN/CP Overpass Replacement",
    location: "Fort Erie, Ontario",
    client: "Ministry of Transportation Ontario",
    contractor: "Eiffage Canada",
    method: "Bid-Build",
    cost: "$41,356,496",
    timeline: "July 2019 – Nov 2022",
    image: projectOverpass,
    role: [
      "Developed the cost estimate",
      "Negotiated access agreements with CP Rail",
      "Provided innovative means and methods solutions",
      "Led First Nations engagement efforts",
      "Managed subcontractor and supplier negotiations",
    ],
    challenges: [
      "CN track closures: managed track closure coordination",
      "Limited site access: used abandoned CP rail corridor for multiple access points",
    ],
  },
  {
    id: "halfway",
    title: "Halfway River Bridge Construction",
    location: "Fort St. John, B.C.",
    client: "BC Ministry of Transportation",
    contractor: "Eiffage Canada",
    method: "Bid-Build",
    cost: "$104,569,326",
    timeline: "July 2019 – Nov 2022",
    image: projectHalfway,
    role: [
      "Developed the cost estimate for accuracy and feasibility",
      "Designed innovative formwork system solutions",
      "Led First Nations engagement and community collaboration",
      "Negotiated with subcontractors and suppliers",
    ],
  },
  {
    id: "strandherd",
    title: "Strandherd Armstrong Bridge",
    location: "Ottawa, Ontario",
    client: "City of Ottawa",
    contractor: "HHC / GCNA",
    method: "Bid-Build",
    cost: "$66,000,000",
    timeline: "Feb 2011 – Nov 2012",
    image: projectBridgeArch,
    role: [
      "Provided cost-to-complete estimate",
      "Delivered innovative steel erection solutions",
      "Managed subcontractor and supplier negotiations",
    ],
  },
  {
    id: "kirby",
    title: "Kirby Road Extension",
    location: "Vaughan, Ontario",
    client: "City of Vaughan",
    contractor: "KAPP Infrastructure",
    method: "Design-Build",
    cost: "$52,700,000",
    timeline: "March 2023 – Ongoing",
    image: projectRoad,
    role: [
      "Developed the cost estimate for budgeting and planning",
      "Led contract and designer negotiations",
      "Managed subcontractor and supplier negotiations",
      "Directed project baselines and management plan",
      "Engaged key stakeholders for smooth project progress",
    ],
  },
];

const Projects = () => {
  return (
    <>
      <PageSEO
        title="Projects"
        description="Featured heavy civil construction projects: bridges, dams, highways & infrastructure across Canada. Woodworth Dam, Strandherd Bridge, Highway 407 & more."
        keywords="heavy civil construction projects, bridge construction Canada, dam construction, highway construction, infrastructure projects, Woodworth Dam, Strandherd Armstrong Bridge, Highway 407, Halfway River Bridge, Fort Erie, Ottawa, Ontario, British Columbia, civil engineering portfolio"
        canonical="https://rcsest.ca/projects"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Projects — Rockwood Civil Solutions",
          "description": "Featured heavy civil construction projects across Canada.",
          "url": "https://rcsest.ca/projects",
          "mainEntity": {
            "@type": "ItemList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Woodworth Dam Replacement", "url": "https://rcsest.ca/projects#woodworth" },
              { "@type": "ListItem", "position": 2, "name": "Q.E.W. CN/CP Overpass Replacement", "url": "https://rcsest.ca/projects#qew" },
              { "@type": "ListItem", "position": 3, "name": "Halfway River Bridge Construction", "url": "https://rcsest.ca/projects#halfway" },
              { "@type": "ListItem", "position": 4, "name": "Strandherd Armstrong Bridge", "url": "https://rcsest.ca/projects#strandherd" },
              { "@type": "ListItem", "position": 5, "name": "Kirby Road Extension", "url": "https://rcsest.ca/projects#kirby" }
            ]
          }
        }}
      />
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBridge} alt="Civil construction projects" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/30" />
        </div>
        <div className="relative container pb-12 md:pb-16">
          <FadeIn>
            <div className="divider-amber mb-4" />
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground leading-tight">
              Our Projects
            </h1>
            <p className="text-primary-foreground/60 mt-4 text-lg max-w-lg">
              Case studies showcasing nationwide experience in heavy civil construction.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Project list */}
      <section className="py-20 md:py-28">
        <div className="container">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <FadeIn key={project.id}>
                <article
                  id={project.id}
                  className={`grid md:grid-cols-12 gap-8 md:gap-12 items-start py-16 ${
                    index !== projects.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  {/* Image */}
                  <div className={`md:col-span-5 ${!isEven ? "md:order-last" : ""}`}>
                    <div className="img-reveal aspect-[4/3]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`md:col-span-7 ${!isEven ? "md:order-first" : ""}`}>
                    {/* Header */}
                    <div className="flex items-center gap-2 text-accent text-xs font-heading uppercase tracking-widest mb-3">
                      <MapPin size={13} /> {project.location}
                    </div>
                    <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-6 leading-tight">
                      {project.title}
                    </h2>

                    {/* Meta grid */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="flex items-start gap-2">
                        <Building2 size={14} className="text-accent mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider block">Client</span>
                          <span className="text-sm text-foreground">{project.client}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Users size={14} className="text-accent mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider block">Contractor</span>
                          <span className="text-sm text-foreground">{project.contractor}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <DollarSign size={14} className="text-accent mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider block">Project Cost</span>
                          <span className="text-sm text-foreground font-semibold">{project.cost}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock size={14} className="text-accent mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-muted-foreground uppercase tracking-wider block">Timeline</span>
                          <span className="text-sm text-foreground">{project.timeline}</span>
                        </div>
                      </div>
                    </div>

                    {/* Our Role */}
                    <h3 className="font-heading font-semibold text-sm uppercase tracking-widest text-accent mb-3">
                      Our Role
                    </h3>
                    <ul className="space-y-2 mb-6">
                      {project.role.map((r, ri) => (
                        <motion.li
                          key={ri}
                          initial={{ opacity: 0, x: 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: ri * 0.04, duration: 0.3 }}
                          className="flex items-start gap-2"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                          <span className="text-muted-foreground text-sm leading-relaxed">{r}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Challenges */}
                    {project.challenges && (
                      <>
                        <h3 className="font-heading font-semibold text-sm uppercase tracking-widest text-foreground mb-3">
                          Challenges & Solutions
                        </h3>
                        <ul className="space-y-2">
                          {project.challenges.map((c, ci) => (
                            <motion.li
                              key={ci}
                              initial={{ opacity: 0, x: 10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: ci * 0.04, duration: 0.3 }}
                              className="flex items-start gap-2"
                            >
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-foreground flex-shrink-0" />
                              <span className="text-muted-foreground text-sm leading-relaxed">{c}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted py-10 md:py-12">
        <div className="container text-center">
          <FadeIn>
            <div className="divider-amber mx-auto mb-4" />
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3 leading-tight">
              Let's talk about your next project
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-6 text-sm">
              We bring decades of nationwide experience to every engagement.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 font-heading font-semibold text-sm uppercase tracking-wider hover:bg-amber-dark transition-colors"
            >
              Contact Us Today <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default Projects;
