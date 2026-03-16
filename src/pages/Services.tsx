import { Link } from "react-router-dom";
import { ArrowRight, Target, DollarSign, Calendar, Scale, Users, Layers, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import PageSEO from "@/components/PageSEO";
import heroBridge from "@/assets/hero-bridge.jpg";

const services = [
  {
    icon: Target,
    title: "Cost Estimation & Analysis",
    description: "Precise, customized cost estimation services that support informed decision-making and successful project delivery.",
    points: [
      "Accurate quantity take-offs leveraging advanced software",
      "Comprehensive labor, materials, equipment & subcontractor evaluations",
      "Risk matrices to identify, quantify, and mitigate project risks",
      "Benchmarking against industry standards for competitive budgets",
    ],
    stat: "150+",
    statLabel: "Projects estimated",
  },
  {
    icon: DollarSign,
    title: "Cost Management & Budget Control",
    description: "Maintaining financial discipline throughout the entire project lifecycle.",
    points: [
      "Comprehensive project budgets aligned with objectives",
      "Cost coding structures for seamless tracking",
      "Continuous monitoring and forecasting for early overrun detection",
      "Cash flow analysis and funding optimization",
    ],
    stat: "$2B+",
    statLabel: "Budgets managed",
  },
  {
    icon: Calendar,
    title: "Project Scheduling & Planning",
    description: "Efficient scheduling and resource allocation to achieve project goals on time.",
    points: [
      "Baseline schedules tailored to project-specific requirements",
      "Two-week look-ahead schedules to meet key milestones",
      "Schedule risk analysis for critical path identification",
      "Periodic updates and reporting for project alignment",
    ],
    stat: "98%",
    statLabel: "On-time delivery",
  },
  {
    icon: Scale,
    title: "Claims & Dispute Resolution",
    description: "Specialized consulting to manage claims and mitigate disputes effectively.",
    points: [
      "Claims preparation with cost and schedule analysis",
      "Dispute avoidance strategies and risk assessment",
      "Delay and disruption forensic analysis",
      "Expert reporting for arbitration, mediation, or litigation",
    ],
    stat: "100%",
    statLabel: "Resolution rate",
  },
  {
    icon: Users,
    title: "Indigenous & First Nations Partnerships",
    description: "Fostering meaningful engagement and sustainable development with Indigenous communities.",
    points: [
      "Building collaborative relationships with First Nations communities",
      "Training and mentorship programs to enhance skills",
      "Integrating community engagement into project delivery",
    ],
    stat: "10+",
    statLabel: "Community partners",
  },
  {
    icon: Layers,
    title: "Alternative Project Delivery",
    description: "Strategic guidance across P3, Design-Build, DBF, and DBFOM delivery models.",
    points: [
      "Risk allocation, contractual frameworks, and procurement strategies",
      "Proven experience on major Canadian infrastructure projects",
      "Lifecycle costing and value-for-money analysis",
    ],
    stat: "P3",
    statLabel: "Delivery expertise",
  },
  {
    icon: Wrench,
    title: "Constructability Services",
    description: "Ensuring projects are practical, efficient, and risk-managed from the start.",
    points: [
      "Review of drawings and specs for clarity and buildability",
      "Construction sequencing, phasing, and site logistics assessment",
      "Budget cross-checks and value engineering opportunities",
      "Early identification of utility conflicts and access constraints",
    ],
    stat: "40%",
    statLabel: "Risk reduction avg.",
  },
];

const Services = () => {
  return (
    <>
      <PageSEO
        title="Services"
        description="Heavy civil construction services: cost estimation, CPM project scheduling, cost control, claims negotiations & consulting. Expert infrastructure support across Canada."
        keywords="cost estimation services, CPM project scheduling, cost control, construction claims negotiations, heavy civil consulting, labour negotiations, P3 experience, design-build, DBFOM, quantity take-offs, risk analysis, construction management Canada, Ontario, Toronto, Vancouver, Calgary"
        canonical="https://rcsest.ca/services"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          "provider": { "@type": "Organization", "name": "Rockwood Civil Solutions" },
          "serviceType": "Heavy Civil Construction Consulting",
          "areaServed": { "@type": "Country", "name": "Canada" },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Construction Consulting Services",
            "itemListElement": [
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Cost Estimation & Analysis" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Project Scheduling" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Cost Control" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Claims Negotiations" } }
            ]
          }
        }}
      />
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBridge} alt="Civil construction" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/40" />
        </div>
        <div className="relative container">
          <FadeIn>
            <div className="max-w-2xl">
              <motion.div
                className="h-[2px] bg-accent mb-6"
                initial={{ width: 0 }}
                animate={{ width: 64 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
              <h1 className="text-5xl md:text-7xl font-heading font-bold text-primary-foreground leading-[1.05]">
                What we
                <br />
                <span className="text-accent">do best.</span>
              </h1>
              <p className="text-primary-foreground/50 mt-6 text-lg max-w-md leading-relaxed">
                Seven core disciplines, one relentless standard — delivering certainty to every project we touch.
              </p>
            </div>
          </FadeIn>
        </div>
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-accent to-transparent" />
        </motion.div>
      </section>

      {/* Services — alternating dark/light bands */}
      {services.map((service, index) => {
        const isDark = index % 2 === 1;
        const isEven = index % 2 === 0;

        return (
          <section
            key={service.title}
            className={`relative overflow-hidden ${isDark ? "bg-primary" : "bg-background"}`}
          >

            <div className="container relative py-20 md:py-28">
              <div className={`grid md:grid-cols-12 gap-10 md:gap-16 items-start ${
                !isEven ? "direction-rtl" : ""
              }`}>
                {/* Left column — number + title + stat */}
                <div className={`md:col-span-5 ${!isEven ? "md:order-last" : ""}`}>
                  <FadeIn direction={isEven ? "left" : "right"}>

                    {/* Icon */}
                    <div className={`w-14 h-14 flex items-center justify-center border mb-6 ${
                      isDark ? "border-primary-foreground/10" : "border-border"
                    }`}>
                      <service.icon
                        size={26}
                        strokeWidth={1.5}
                        className="text-accent"
                      />
                    </div>

                    {/* Title */}
                    <h2 className={`font-heading font-bold text-3xl md:text-4xl leading-tight mb-4 ${
                      isDark ? "text-primary-foreground" : "text-foreground"
                    }`}>
                      {service.title}
                    </h2>

                    {/* Description */}
                    <p className={`leading-relaxed mb-8 ${
                      isDark ? "text-primary-foreground/60" : "text-muted-foreground"
                    }`}>
                      {service.description}
                    </p>

                  </FadeIn>
                </div>

                {/* Right column — bullet points with animated lines */}
                <div className={`md:col-span-7 ${!isEven ? "md:order-first" : ""}`}>
                  <div className="md:pt-16">
                    <ul className="space-y-0">
                      {service.points.map((point, pi) => (
                        <motion.li
                          key={pi}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 + pi * 0.1, duration: 0.5 }}
                          className={`group relative py-5 ${
                            pi !== service.points.length - 1
                              ? isDark
                                ? "border-b border-primary-foreground/10"
                                : "border-b border-border"
                              : ""
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            {/* Animated dot */}
                            <motion.span
                              className="mt-2 w-2 h-2 rounded-full bg-accent flex-shrink-0"
                              initial={{ scale: 0 }}
                              whileInView={{ scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.2 + pi * 0.1, duration: 0.3, type: "spring" }}
                            />
                            <span className={`text-base md:text-lg leading-relaxed ${
                              isDark ? "text-primary-foreground/80" : "text-foreground"
                            }`}>
                              {point}
                            </span>
                          </div>
                          {/* Hover accent line */}
                          <div className={`absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-500 bg-accent/30`} />
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="bg-muted py-10 md:py-12 relative overflow-hidden">
        <div className="container relative text-center">
          <FadeIn>
            <div className="divider-amber mx-auto mb-4" />
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3 leading-tight">
              Ready to build <span className="text-accent">with confidence?</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-6 text-sm">
              Let's discuss how our expertise can drive your next project forward.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 font-heading font-semibold text-sm uppercase tracking-wider hover:bg-amber-dark transition-colors"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default Services;
