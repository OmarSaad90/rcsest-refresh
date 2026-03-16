import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar, Shield, Lightbulb, Users, Target } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageSEO from "@/components/PageSEO";
import heroBridge from "@/assets/hero-bridge.jpg";
import projectDam from "@/assets/actual/woodworth.jpg";
import projectOverpass from "@/assets/project-overpass.jpg";
import projectRoad from "@/assets/actual/Kirby-Road-Extension.jpg";

const stats = [
  { value: "40+", label: "Years Experience" },
  { value: "7+", label: "Provinces Served" },
  { value: "100+", label: "Projects Delivered" },
];

const services = [
  { icon: Target, title: "Cost Estimation", desc: "Precise, technology-driven estimates for heavy civil projects" },
  { icon: Calendar, title: "Project Scheduling", desc: "Expert CPM scheduling and timeline optimization" },
  { icon: Shield, title: "Cost Control", desc: "Ongoing budget management and variance analysis" },
  { icon: Lightbulb, title: "Consulting", desc: "Strategic advice from 40+ years of field experience" },
];

const projects = [
  { img: projectDam, title: "Woodworth Dam Replacement", location: "Prince Rupert, BC" },
  { img: projectOverpass, title: "Q.E.W. CN/CP Overpass", location: "Fort Erie, Ontario" },
  { img: projectRoad, title: "Kirby Road Extension", location: "Vaughan, Ontario" },
];

const values = [
  { icon: Target, word: "Accuracy", text: "Precision in every estimate and schedule" },
  { icon: Shield, word: "Integrity", text: "Transparency and honest communication" },
  { icon: Lightbulb, word: "Innovation", text: "Latest technologies and methodologies" },
  { icon: Users, word: "Collaboration", text: "Close partnership with every client" },
];

const Index = () => {
  return (
    <>
      <PageSEO
        title="Home"
        description="Heavy civil construction consulting: Expert cost estimation, project scheduling, cost control & strategic consulting. 40+ years experience across Canada. Bridges, highways, dams & infrastructure."
        keywords="heavy civil construction consulting, cost estimation, project scheduling, cost control, construction consulting Canada, Ontario, Toronto, GTA, Vancouver, Calgary, British Columbia, Alberta, bridges, highways, dams, infrastructure, civil engineering, construction management, P3, design-build, heavy civil estimating, CPM scheduling"
        canonical="https://rcsest.ca/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "Rockwood Civil Solutions",
          "description": "Specialized heavy civil construction consulting with over 40 years of experience across Canada.",
          "url": "https://rcsest.ca",
          "telephone": "+14168067996",
          "email": "john@rcsest.ca",
          "address": { "@type": "PostalAddress", "addressRegion": "Ontario", "addressCountry": "CA" },
          "areaServed": { "@type": "Country", "name": "Canada" },
          "foundingDate": "1984",
          "founder": { "@type": "Person", "name": "John Krasko" },
          "serviceType": ["Cost Estimation", "Project Scheduling", "Cost Control", "Construction Consulting"]
        }}
      />
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[600px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <motion.img
            src={heroBridge}
            alt="Bridge construction across a Canadian river valley"
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            animate={{ scale: 1.08 }}
            transition={{ duration: 12, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          />
          {/* Stronger cinematic gradient */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.2) 100%)' }} />
          {/* Grain texture overlay */}
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundSize: '128px 128px' }} />
        </div>

        <div className="relative container pb-20 md:pb-28">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="divider-amber mb-6"
            />
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground leading-[1.05] mb-6"
            >
              Building Canada's
              <br />
              <span className="text-accent">Infrastructure</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-primary-foreground/75 text-lg md:text-xl max-w-md mb-8 font-light"
            >
              Over 40 years of specialized heavy civil construction consulting — coast to coast.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 font-heading font-semibold text-sm uppercase tracking-wider hover:bg-amber-dark transition-colors"
              >
                Start a Project <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-6 py-3 font-heading font-semibold text-sm uppercase tracking-wider hover:border-accent hover:text-accent transition-colors"
              >
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Services */}
      <section className="py-20 md:py-28">
        <div className="container">
          <FadeIn>
            <div className="max-w-xl mb-16">
              <span className="text-accent font-heading text-sm font-semibold uppercase tracking-widest">What We Do</span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3 leading-tight">
                Expert services for
                <br />complex civil projects
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.08}>
                <div className="bg-background p-8 md:p-10 h-full group hover:bg-secondary transition-colors duration-300">
                  <s.icon className="text-accent mb-6" size={28} strokeWidth={1.5} />
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-3">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects — editorial grid */}
      <section className="section-cream py-20 md:py-28">
        <div className="container">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="text-accent font-heading text-sm font-semibold uppercase tracking-widest">Portfolio</span>
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3">
                  Featured Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-accent font-heading text-sm font-semibold uppercase tracking-wider hover:text-amber-dark transition-colors"
              >
                View All <ArrowRight size={16} />
              </Link>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-12 gap-4">
            {/* Large feature */}
            <FadeIn className="md:col-span-7">
              <Link to="/projects" className="block group img-reveal aspect-[4/3] relative">
                <img src={projects[0].img} alt={projects[0].title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <div className="flex items-center gap-2 text-accent text-xs font-heading uppercase tracking-widest mb-2">
                    <MapPin size={12} /> {projects[0].location}
                  </div>
                  <h3 className="text-primary-foreground font-heading font-bold text-xl md:text-2xl">{projects[0].title}</h3>
                </div>
              </Link>
            </FadeIn>

            {/* Stacked */}
            <div className="md:col-span-5 flex flex-col gap-4">
              {projects.slice(1).map((p, i) => (
                <FadeIn key={p.title} delay={0.1 + i * 0.1} className="flex-1">
                  <Link to="/projects" className="block group img-reveal aspect-[16/9] md:aspect-auto md:h-full relative">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    <div className="absolute bottom-0 left-0 p-5 md:p-6">
                      <div className="flex items-center gap-2 text-accent text-xs font-heading uppercase tracking-widest mb-1">
                        <MapPin size={12} /> {p.location}
                      </div>
                      <h3 className="text-primary-foreground font-heading font-semibold text-lg">{p.title}</h3>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div>
                <span className="text-accent font-heading text-sm font-semibold uppercase tracking-widest">Our Principles</span>
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-6 leading-tight">
                  Built on trust,
                  <br />driven by results
                </h2>
                <p className="text-muted-foreground leading-relaxed max-w-md mb-8">
                  At Rockwood Civil Solutions, we listen to our clients' needs and deliver tailored, practical solutions. As a boutique firm, we offer dedicated attention and personalized service.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-accent font-heading text-sm font-semibold uppercase tracking-wider hover:text-amber-dark transition-colors"
                >
                  Learn More About Us <ArrowRight size={16} />
                </Link>
              </div>
            </FadeIn>

            <div className="grid grid-cols-2">
              {values.map((v, i) => (
                <FadeIn key={v.word} delay={i * 0.08}>
                  <div className={`p-6 md:p-8 ${i < 2 ? 'border-b border-border' : ''} ${i % 2 === 0 ? 'border-r border-border' : ''}`}>
                    <v.icon className="text-accent mb-4" size={22} strokeWidth={1.5} />
                    <h4 className="font-heading font-semibold text-foreground mb-2">{v.word}</h4>
                    <p className="text-muted-foreground text-sm">{v.text}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted py-10 md:py-12">
        <div className="container text-center">
          <FadeIn>
            <div className="divider-amber mx-auto mb-4" />
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3 leading-tight">
              Ready to start your next project?
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-6 text-sm">
              Partner with us for unparalleled industry knowledge and a team committed to delivering results.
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

export default Index;
