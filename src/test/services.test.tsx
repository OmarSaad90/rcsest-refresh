import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { services, detailedServices, getServiceBySlug, SERVICE_AREAS } from "@/data/services";
import ServiceDetail from "@/pages/ServiceDetail";

const root = resolve(__dirname, "../..");
const sitemap = readFileSync(resolve(root, "public/sitemap.xml"), "utf-8");
const projectsSource = readFileSync(resolve(root, "src/pages/Projects.tsx"), "utf-8");

const renderSlug = (slug: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/services/${slug}`]}>
        <Routes>
          <Route path="/services/:slug" element={<ServiceDetail />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>
  );

describe("services data", () => {
  it("gives every detailed service a unique slug", () => {
    const slugs = detailedServices.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("points each detailed service link at its own route", () => {
    for (const service of detailedServices) {
      expect(service.linkTo).toBe(`/services/${service.slug}`);
    }
  });

  it("routes the First Nations card to the existing dedicated page", () => {
    const firstNations = services.find((s) => s.title.includes("First Nations"));
    expect(firstNations?.linkTo).toBe("/first-nations");
    expect(firstNations?.slug).toBeUndefined();
  });

  it("returns undefined for an unknown slug", () => {
    expect(getServiceBySlug("does-not-exist")).toBeUndefined();
    expect(getServiceBySlug(undefined)).toBeUndefined();
  });
});

describe("sitemap stays in sync", () => {
  it("lists every service detail page", () => {
    for (const service of detailedServices) {
      expect(sitemap).toContain(`https://rcsest.ca/services/${service.slug}<`);
    }
  });
});

describe("related project anchors", () => {
  it("references project ids that exist on the projects page", () => {
    for (const service of detailedServices) {
      for (const project of service.detail.relatedProjects) {
        expect(projectsSource).toContain(`id: "${project.id}"`);
      }
    }
  });
});

describe("copy style", () => {
  const prose = detailedServices.flatMap((s) => [
    ...s.detail.lead,
    ...s.detail.sections.flatMap((section) => [section.heading, ...section.body]),
    ...s.detail.relatedProjects.map((p) => p.detail),
  ]);

  it("uses no em or en dashes", () => {
    const offenders = prose.filter((p) => /[\u2014\u2013]/.test(p));
    expect(offenders).toEqual([]);
  });

  it("gives every detail page enough substance to rank", () => {
    for (const service of detailedServices) {
      const words = [
        ...service.detail.lead,
        ...service.detail.sections.flatMap((s) => s.body),
      ]
        .join(" ")
        .split(/\s+/).length;
      expect(words, `${service.slug} is too thin`).toBeGreaterThan(200);
    }
  });
});

describe("geographic targeting", () => {
  it("names both Ontario and Canada in every set of keywords", () => {
    for (const service of detailedServices) {
      const kw = service.detail.seoKeywords;
      expect(kw, `${service.slug} keywords`).toMatch(/Ontario/);
      expect(kw, `${service.slug} keywords`).toMatch(/Canada/);
    }
  });

  it("advertises Canada plus the provinces claimed on the About page", () => {
    const names = SERVICE_AREAS.map((a) => a.name);
    expect(names).toContain("Canada");
    expect(names).toContain("Ontario");
    expect(names).toContain("British Columbia");
  });
});

describe("ServiceDetail rendering", () => {
  it.each(detailedServices.map((s) => s.slug))("renders %s", (slug) => {
    renderSlug(slug);
    const service = getServiceBySlug(slug)!;
    expect(
      screen.getByRole("heading", { level: 1, name: service.title })
    ).toBeInTheDocument();
  });

  it("falls back to the not-found page for an unknown slug", () => {
    renderSlug("nonsense");
    expect(screen.getByRole("heading", { level: 1, name: "404" })).toBeInTheDocument();
  });
});
