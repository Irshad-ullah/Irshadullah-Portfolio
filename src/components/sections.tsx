import { MapPin } from "lucide-react";
import { about, contact, site } from "@/content/site";
import { alsoLearned, skillGroups } from "@/content/skills";
import { CopyEmail } from "./copy-email";
import { Icon } from "./icon";
import { buttonStyles, CvButton, ExternalLink } from "./links";
import { Reveal } from "./reveal";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-y border-line bg-surface py-16 md:py-24"
    >
      <Reveal className="shell">
        <h2 id="skills-title" className="text-4xl font-bold md:text-5xl">
          Skills
        </h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {skillGroups.map((group) => (
            <div key={group.name} className="grid gap-3 py-5 md:grid-cols-[13rem_1fr] md:gap-8">
              <h3 className="text-lg leading-relaxed font-semibold">{group.name}</h3>
              <ul className="flex flex-wrap gap-x-7 gap-y-3 md:pt-0.5">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="inline-flex items-center gap-2.5">
                    <Icon name={skill.icon} className="size-5 shrink-0 text-muted" />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-3 text-muted md:grid-cols-[13rem_1fr] md:gap-8">
          <h3 className="leading-relaxed font-medium">Also learned</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {alsoLearned.map((skill) => (
              <li key={skill.name} className="inline-flex items-center gap-2">
                <Icon name={skill.icon} className="size-4 shrink-0" />
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

const inlineLink = "text-link inline-flex min-h-11 items-center font-medium";

export function About() {
  const { education, certification, problemSolving } = about;
  return (
    <section id="about" aria-labelledby="about-title" className="shell py-16 md:py-24">
      <Reveal className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <h2 id="about-title" className="text-4xl font-bold md:text-5xl">
            About
          </h2>
          <div className="mt-8 max-w-[36rem] space-y-5 text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="space-y-8 lg:pt-3">
          <div>
            <h3 className="text-xl font-bold">Education</h3>
            <p className="mt-3 font-medium">{education.degree}</p>
            <p className="text-muted">{education.school}</p>
            <p className="text-muted">{education.note}</p>
          </div>
          <div className="border-t border-line pt-8">
            <h3 className="text-xl font-bold">Certification</h3>
            <p className="mt-3 font-medium">{certification.name}</p>
            <p className="text-muted">{certification.issuer}</p>
            <p className="text-muted">{certification.note}</p>
            <p className="mt-1 flex flex-wrap gap-x-6">
              <ExternalLink href={certification.verifyUrl} className={inlineLink}>
                Verify certificate
              </ExternalLink>
              <ExternalLink href={certification.pdf} className={inlineLink}>
                View certificate PDF
              </ExternalLink>
            </p>
          </div>
          <div className="border-t border-line pt-8">
            <h3 className="text-xl font-bold">Problem solving</h3>
            <p className="mt-3 font-medium">{problemSolving.name}</p>
            <p className="text-muted">{problemSolving.note}</p>
            <p className="mt-1">
              <ExternalLink href={problemSolving.url} className={inlineLink}>
                See solutions on GitHub
              </ExternalLink>
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line bg-surface py-16 md:py-24"
    >
      <Reveal className="shell">
        <h2 id="contact-title" className="text-4xl font-bold md:text-5xl">
          {contact.heading}
        </h2>
        <p className="mt-5 max-w-[34rem] text-lg text-muted">{contact.text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${site.email}`}
            className="text-link inline-flex min-h-11 items-center text-[clamp(1.125rem,0.7rem+2.1vw,2rem)] font-semibold tracking-tight"
          >
            {site.email}
          </a>
          <CopyEmail email={site.email} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ExternalLink href={site.linkedin} className={buttonStyles.secondary}>
            <Icon name="linkedin" className="size-4" /> LinkedIn
          </ExternalLink>
          <ExternalLink href={site.github} className={buttonStyles.secondary}>
            <Icon name="github" className="size-4" /> GitHub
          </ExternalLink>
          <CvButton />
        </div>
        <p className="mt-8 flex items-center gap-2 text-muted">
          <MapPin className="size-5" strokeWidth={1.75} aria-hidden />
          {site.location}
        </p>
      </Reveal>
    </section>
  );
}
