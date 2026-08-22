import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowLeft, ChevronRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageSEO from "@/components/PageSEO";
import NotFound from "@/pages/NotFound";
import { detailedServices, getServiceBySlug, SERVICE_AREAS } from "@/data/services";
import heroBridge from "@/assets/hero-bridge.jpg";

const SITE_URL = "https://rcsest.ca";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFound />;
  }

  const { detail, title, icon: Icon, points } = service;
  const canonical = `${SITE_URL}/services/${service.slug}`;

  const otherServices = detailedServices.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageSEO
        title={detail.seoTitle}
        description={detail.seoDescription}
        keywords={detail.seoKeywords}
        canonical={canonical}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "name": title,
              "serviceType": detail.seoTitle,
              "description": detail.seoDescription,
              "url": canonical,
              "provider": {
                "@type": "Organization",
                "name": "Rockwood Civil Solutions",
                "url": SITE_URL,
              },
              "areaServed": SERVICE_AREAS,
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
                { "@type": "ListItem", "position": 2, "name": "Services", "item": `${SITE_URL}/services` },
                { "@type": "ListItem", "position": 3, "name": title, "item": canonical },
              ],
            },
          ],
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
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex items-center gap-2 text-sm text-primary-foreground/60 font-heading">
                <li>
                  <Link to="/services" className="hover:text-accent transition-colors">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={14} />
                </li>
                <li className="text-primary-foreground/80">{detail.eyebrow}</li>
              </ol>
            </nav>
            <div className="divider-amber mb-4" />
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground leading-tight max-w-3xl">
              {title}
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Lead + capability list */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
            {/* Capability list */}
            <FadeIn className="md:col-span-4 md:sticky md:top-28" direction="left">
              <div className="w-14 h-14 flex items-center justify-center border border-border mb-6">
                <Icon size={26} strokeWidth={1.5} className="text-accent" />
              </div>
              <h2 className="font-heading font-bold text-foreground text-lg mb-6">
                What this covers
              </h2>
              <ul className="space-y-0">
                {points.map((point, i) => (
                  <li
                    key={point}
                    className={`flex items-start gap-3 py-4 ${
                      i !== points.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <span className="mt-2 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    <span className="text-muted-foreground leading-relaxed text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>

            {/* Body */}
            <div className="md:col-span-7 md:col-start-6">
              {detail.lead.map((paragraph, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <p className="text-foreground text-lg md:text-xl leading-relaxed mb-6 last:mb-0">
                    {paragraph}
                  </p>
                </FadeIn>
              ))}

              <div className="mt-14 space-y-12">
                {detail.sections.map((section, i) => (
                  <FadeIn key={section.heading} delay={0.05 + i * 0.03}>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-5 leading-tight">
                        {section.heading}
                      </h2>
                      {section.body.map((paragraph, pi) => (
                        <p
                          key={pi}
                          className="text-muted-foreground leading-relaxed mb-4 last:mb-0"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related project experience */}
      {detail.relatedProjects.length > 0 && (
        <section className="section-cream py-20 md:py-28">
          <div className="container">
            <FadeIn>
              <span className="text-accent font-heading text-sm font-semibold uppercase tracking-widest">
                Project Experience
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-14">
                Where this work has been done
              </h2>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-x-16">
              {detail.relatedProjects.map((project, i) => (
                <FadeIn key={project.id} delay={i * 0.08}>
                  <Link
                    to={`/projects#${project.id}`}
                    className="group block py-6 border-b border-border"
                  >
                    <h3 className="font-heading font-bold text-foreground text-lg mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.detail}
                    </p>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="py-20 md:py-28">
        <div className="container">
          <FadeIn>
            <span className="text-accent font-heading text-sm font-semibold uppercase tracking-widest">
              More Services
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3 mb-12">
              Other disciplines
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12">
            {otherServices.map((other, i) => (
              <FadeIn key={other.slug} delay={i * 0.05}>
                <Link
                  to={other.linkTo}
                  className="group flex items-start gap-4 py-5 border-b border-border"
                >
                  <other.icon
                    size={22}
                    strokeWidth={1.5}
                    className="text-accent flex-shrink-0 mt-0.5"
                  />
                  <span className="font-heading font-semibold text-foreground group-hover:text-accent transition-colors leading-snug">
                    {other.title}
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2}>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-accent font-heading font-semibold text-sm uppercase tracking-wider mt-12 hover:gap-3 transition-all"
            >
              <ArrowLeft size={16} /> All services
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted py-10 md:py-12 relative overflow-hidden">
        <div className="container relative text-center">
          <FadeIn>
            <div className="divider-amber mx-auto mb-4" />
            <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3 leading-tight">
              Need this on your <span className="text-accent">next project?</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-6 text-sm">
              Tell us what stage the work is at and we will tell you where we can help.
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

export default ServiceDetail;
