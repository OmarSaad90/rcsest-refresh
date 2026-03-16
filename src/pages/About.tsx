import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageSEO from "@/components/PageSEO";
import johnPhoto from "@/assets/actual/John-Krasko.jpg";
import heroBridge from "@/assets/hero-bridge.jpg";

const milestones = [
  { year: "1984", text: "John Krasko begins his career as a surveyor assistant in Concord, Ontario" },
  { year: "1987", text: "Pioneers electronic estimating in the Canadian civil construction industry" },
  { year: "1990s", text: "Manages asphalt crews and plants during original Highway 407 construction" },
  { year: "2000s", text: "Expands to international projects including a toll highway in Israel" },
  { year: "Today", text: "Over 40 years of experience, serving clients coast to coast across Canada" },
];

const regions = [
  "Toronto", "Hamilton", "Calgary", "Edmonton", "Vancouver", "Yellowknife", "Halifax"
];

const About = () => {
  return (
    <>
      <PageSEO
        title="About"
        description="Meet John Krasko — 40+ years in heavy civil construction. From surveyor to industry leader, delivering expert cost estimation, scheduling & consulting across Canada."
        keywords="John Krasko, heavy civil construction experience, construction consultant Canada, civil engineering career, infrastructure expertise, Ontario construction, Canadian construction industry, 40 years experience, cost estimating, project management"
        canonical="https://rcsest.ca/about"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "mainEntity": {
            "@type": "Person",
            "name": "John Krasko",
            "jobTitle": "Principal Consultant",
            "worksFor": { "@type": "Organization", "name": "Rockwood Civil Solutions" },
            "description": "Over 40 years of experience in heavy civil construction across Canada."
          }
        }}
      />
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBridge} alt="Civil construction" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/30" />
        </div>
        <div className="relative container pb-12 md:pb-16">
          <FadeIn>
            <div className="divider-amber mb-4" />
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground leading-tight">
              Our Story
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Founder section — editorial asymmetric layout */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
            {/* Photo */}
            <FadeIn className="md:col-span-4 md:sticky md:top-28">
              <div className="img-reveal">
                <img
                  src={johnPhoto}
                  alt="John Krasko, CEO of Rockwood Civil Solutions"
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-heading font-bold text-foreground text-lg">John Krasko</h3>
                <p className="text-accent text-sm font-heading uppercase tracking-widest">Founder & CEO</p>
              </div>
            </FadeIn>

            {/* Story */}
            <div className="md:col-span-7 md:col-start-6">
              <FadeIn>
                <span className="text-accent font-heading text-sm font-semibold uppercase tracking-widest">About Rockwood</span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-8 leading-tight">
                  40+ years shaping
                  <br />Canada's landscape
                </h2>
              </FadeIn>

              <FadeIn delay={0.1}>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Rockwood Civil Solutions is a specialized heavy civil construction consulting firm based in Ontario. Founded by John Krasko, our company has been at the forefront of the civil construction industry, driven by a commitment to innovation, expertise, and client-focused solutions.
                </p>
              </FadeIn>

              <FadeIn delay={0.15}>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  What sets us apart is our ability to remain agile and responsive, providing innovative methods and strategies perfectly suited to each project. As a boutique firm, we offer dedicated attention and personalized service to ensure our clients' success.
                </p>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p className="text-muted-foreground leading-relaxed mb-10">
                  Our team consists of a network of independent industry specialists who collaborate seamlessly to develop cost-effective solutions for diverse projects. With experts located across various regions of Canada, we provide localized expertise and exceptional service in every province and territory.
                </p>
              </FadeIn>

              <FadeIn delay={0.25}>
                <blockquote className="border-l-2 border-accent pl-6 py-2 mb-10">
                  <p className="text-foreground font-heading text-lg md:text-xl italic leading-relaxed">
                    "We listen to our clients' needs and deliver tailored, practical solutions."
                  </p>
                </blockquote>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-cream py-20 md:py-28">
        <div className="container max-w-3xl">
          <FadeIn>
            <span className="text-accent font-heading text-sm font-semibold uppercase tracking-widest">Journey</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-14">Key Milestones</h2>
          </FadeIn>

          <div className="relative">
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" />
            {milestones.map((m, i) => (
              <FadeIn key={m.year} delay={i * 0.08}>
                <div className="relative pl-12 md:pl-20 pb-10 last:pb-0">
                  <div className="absolute left-2.5 md:left-6.5 top-1 w-3 h-3 rounded-full bg-accent border-2 border-background" />
                  <span className="font-heading font-bold text-accent text-sm uppercase tracking-widest">{m.year}</span>
                  <p className="text-foreground mt-1 leading-relaxed">{m.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="py-20 md:py-28">
        <div className="container text-center">
          <FadeIn>
            <span className="text-accent font-heading text-sm font-semibold uppercase tracking-widest">Coast to Coast</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-12">
              Serving clients nationwide
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12">
              {regions.map((r) => (
                <span
                  key={r}
                  className="inline-flex items-center gap-1.5 text-muted-foreground font-heading text-sm md:text-base"
                >
                  <MapPin size={14} className="text-accent" />
                  {r}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 font-heading font-semibold text-sm uppercase tracking-wider hover:bg-amber-dark transition-colors"
            >
              Work With Us <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default About;
