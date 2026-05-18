import { Link } from "react-router-dom";
import { ArrowRight, Handshake, GraduationCap, Heart } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageSEO from "@/components/PageSEO";
import heroBridge from "@/assets/hero-bridge.jpg";
import landscapeImg from "@/assets/first-nations-landscape.jpg";
import collaborationImg from "@/assets/first-nations-collaboration.jpg";
import willowLakeLogo from "@/assets/willow-lake-logo.jpg";

const partnerships = [
  {
    name: "Kalo Due Limited Partnership",
    partners: "Willowlake Environmental & Eiffage Canada",
    description:
      "Formed to unite strengths and work together on significant civil projects across Canada. Our shared mission is to actively engage the community and its members, creating opportunities for local involvement and contributing to a lasting legacy.",
    origin:
      "The seeds were planted in 2017 when John Krasko first met Jimmy Mendo while pursuing the Tłı̨chǫ All-Season Road P3 project. Although that pursuit was unsuccessful, Jimmy and John maintained their friendship and built something more meaningful: a legacy founded on trust.",
    motto: "A partnership creating a legacy of trust to build a brighter future.",
  },
  {
    name: "JEGA TUE Limited Partnership",
    partners: "Based in Tulita, NWT (also formed with Jimmy Mendo)",
    description:
      "Focuses on delivering projects in the Sahtu Region, continuing our commitment to community engagement, skill development, and regional prosperity.",
    origin: null,
    motto: null,
  },
];

const values = [
  {
    icon: Handshake,
    title: "Community Engagement",
    text: "Building collaborative relationships with Indigenous communities and integrating their involvement into every project.",
  },
  {
    icon: GraduationCap,
    title: "Training & Development",
    text: "Employing, training, and retaining local talent to ensure prosperity is shared equally among everyone.",
  },
  {
    icon: Heart,
    title: "Diversity & Inclusion",
    text: "Fostering equal opportunities and creating a lasting, positive impact in every region we work.",
  },
];

const FirstNations = () => {
  return (
    <>
      <PageSEO
        title="First Nations Partnerships"
        description="First Nations partnerships in heavy civil construction: training, employment and community development with Indigenous communities across Canada."
        keywords="First Nations construction partnerships, Indigenous community engagement, construction training Indigenous, Willowlake Environmental, Kalo Due, Indigenous employment, civil construction First Nations, community development, Canada infrastructure Indigenous partnerships"
        canonical="https://rcsest.ca/first-nations"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "First Nations Partnerships — Rockwood Civil Solutions",
          "description": "First Nations partnerships in heavy civil construction: training, employment and community development with Indigenous communities across Canada.",
          "url": "https://rcsest.ca/first-nations",
          "about": {
            "@type": "Organization",
            "name": "Rockwood Civil Solutions",
            "description": "Building meaningful partnerships with Indigenous communities through employment, training and collaborative project delivery."
          }
        }}
      />
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[320px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBridge} alt="Civil construction" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/30" />
        </div>
        <div className="relative container pb-12 md:pb-16">
          <FadeIn>
            <div className="divider-amber mb-4" />
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground leading-tight">
              First Nations
            </h1>
            <p className="text-primary-foreground/60 mt-4 text-lg max-w-lg">
              Building meaningful partnerships and lasting legacies.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Values strip */}
      <section className="section-cream py-16">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.08}>
                <div className="bg-cream p-8 md:p-10">
                  <v.icon className="text-accent mb-4" size={26} strokeWidth={1.5} />
                  <h3 className="font-heading font-semibold text-foreground mb-2">{v.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{v.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>


      {/* Partnerships */}
      <section className="py-20 md:py-28">
        <div className="container max-w-5xl">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-14 leading-tight">
              Collaborations built
              <br />on trust
            </h2>
          </FadeIn>

          {/* First partnership with image */}
          <FadeIn delay={0.1}>
            <div className="grid md:grid-cols-2 gap-10 md:gap-14 pb-12 mb-12 border-b border-border items-start">
              <div>
                <h3 className="font-heading font-bold text-xl md:text-2xl text-foreground mb-2">{partnerships[0].name}</h3>
                <div className="flex items-center gap-3 mb-6">
                  <img src={willowLakeLogo} alt="Willowlake Environmental Ltd." className="h-10 w-auto mix-blend-multiply" />
                  <p className="text-accent text-sm font-heading">{partnerships[0].partners}</p>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">{partnerships[0].description}</p>
                {partnerships[0].origin && (
                  <p className="text-muted-foreground leading-relaxed mb-6">{partnerships[0].origin}</p>
                )}
                {partnerships[0].motto && (
                  <blockquote className="bg-accent/10 px-6 py-4">
                    <p className="text-foreground font-heading text-lg italic">"{partnerships[0].motto}"</p>
                  </blockquote>
                )}
              </div>
              <div className="img-reveal rounded overflow-hidden">
                <img
                  src={collaborationImg}
                  alt="Team collaboration on construction site"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
            </div>
          </FadeIn>

          {/* Second partnership */}
          <FadeIn delay={0.2}>
            <div>
              <h3 className="font-heading font-bold text-xl md:text-2xl text-foreground mb-2">{partnerships[1].name}</h3>
              <p className="text-accent text-sm font-heading mb-6">{partnerships[1].partners}</p>
              <p className="text-muted-foreground leading-relaxed mb-4">{partnerships[1].description}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted py-10 md:py-12">
        <div className="container text-center">
          <FadeIn>
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
              Interested in partnering with us?
            </h2>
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

export default FirstNations;
