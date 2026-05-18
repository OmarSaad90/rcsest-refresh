import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageSEO from "@/components/PageSEO";
import heroBridge from "@/assets/hero-bridge.jpg";
import peterImg from "@/assets/actual/peter.jpg";
import rodneyImg from "@/assets/actual/rodney.jpg";
import jimmyImg from "@/assets/actual/jimmy.jpg";
import willowLakeLogo from "@/assets/willow-lake-logo.jpg";

const testimonials = [
  {
    quote: "I have had the pleasure of working with John Krasko for the past 15 years and can confidently state that he is both energetic and trustworthy. John is passionate about his estimating skills and treats everyone with respect. He takes the time to visit remote sites across Canada to understand the local geographies and build strong relationships with everyone he meets.",
    name: "Peter Jokinen",
    title: "G.S.C.",
    image: peterImg,
  },
  {
    quote: "John was instrumental in the project development and execution, leading the scope and cost estimate all through preconstruction. His leadership and negotiation skills led directly to the contract award and the overall project success. He is great at sharing his extensive knowledge of civil works, contracts, and general construction methods in a positive way, with all stakeholders.",
    name: "Rodney Mol",
    title: "P.Eng.",
    image: rodneyImg,
  },
  {
    quote: "I first met John Krasko in Yellowknife on a cold day in November 2017. From that day, John and I began a long-term friendship as he provided many members of our community with training and work skills on various projects. John is a trustworthy person who always keeps his word. His kind nature and demeanor are unique attributes, and I would recommend him to anyone in need of consultation on heavy civil projects.",
    name: "Jimmy Mendo",
    title: "President, Willowlake Environmental Ltd.",
    image: jimmyImg,
  },
];

const Testimonials = () => {
  return (
    <>
      <PageSEO
        title="Testimonials"
        description="Client testimonials for Rockwood Civil Solutions. Trusted heavy civil construction consulting endorsed by industry professionals across Canada."
        keywords="construction consulting testimonials, client reviews, heavy civil construction references, trusted construction consultant, John Krasko reviews, Rockwood Civil Solutions testimonials, Canada construction consulting"
        canonical="https://rcsest.ca/testimonials"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Client Testimonials — Rockwood Civil Solutions",
          "url": "https://rcsest.ca/testimonials",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "item": {
                "@type": "Review",
                "author": { "@type": "Person", "name": "Peter Jokinen" },
                "reviewBody": "I have had the pleasure of working with John Krasko for the past 15 years and can confidently state that he is both energetic and trustworthy.",
                "itemReviewed": { "@type": "Organization", "name": "Rockwood Civil Solutions" }
              }
            },
            {
              "@type": "ListItem",
              "position": 2,
              "item": {
                "@type": "Review",
                "author": { "@type": "Person", "name": "Rodney Mol" },
                "reviewBody": "John was instrumental in the project development and execution, leading the scope and cost estimate all through preconstruction.",
                "itemReviewed": { "@type": "Organization", "name": "Rockwood Civil Solutions" }
              }
            },
            {
              "@type": "ListItem",
              "position": 3,
              "item": {
                "@type": "Review",
                "author": { "@type": "Person", "name": "Jimmy Mendo", "jobTitle": "President, Willowlake Environmental Ltd." },
                "reviewBody": "John is a trustworthy person who always keeps his word. I would recommend him to anyone in need of consultation on heavy civil projects.",
                "itemReviewed": { "@type": "Organization", "name": "Rockwood Civil Solutions" }
              }
            }
          ]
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
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground">
              Testimonials
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28">
        <div className="container max-w-5xl">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <div
                className={`py-12 ${
                  i !== testimonials.length - 1 ? "border-b border-border" : ""
                } flex flex-col md:flex-row gap-8 md:gap-12 items-start`}
              >
                {/* Portrait */}
                <div className="shrink-0">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Quote content */}
                <blockquote className="flex-1">
                  <Quote className="text-accent mb-4" size={28} strokeWidth={1} />
                  <p className="text-foreground text-lg md:text-xl leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                  <footer>
                    <div className="divider-amber mb-3" />
                    <cite className="not-italic">
                      <span className="font-heading font-bold text-foreground block">{t.name}</span>
                      <span className="text-muted-foreground text-sm">{t.title}</span>
                    </cite>
                    {t.name === "Jimmy Mendo" && (
                      <img src={willowLakeLogo} alt="Willowlake Environmental Ltd." className="h-8 w-auto mt-3 mix-blend-multiply" />
                    )}
                  </footer>
                </blockquote>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted py-10 md:py-12">
        <div className="container text-center">
          <FadeIn>
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
              Ready to work together?
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 font-heading font-semibold text-sm uppercase tracking-wider hover:bg-amber-dark transition-colors"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
