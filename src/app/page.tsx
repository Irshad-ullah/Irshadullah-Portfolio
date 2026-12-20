import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/project-cards";
import { About, Contact, Skills } from "@/components/sections";
import { about, site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  description: site.intro,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  affiliation: { "@type": "CollegeOrUniversity", name: about.education.school },
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
