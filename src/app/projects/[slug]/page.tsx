import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { MessageFlow, PipelineFlow } from "@/components/flow-diagram";
import { Gallery } from "@/components/gallery";
import { Icon } from "@/components/icon";
import { LayerStrip } from "@/components/layer-strip";
import { buttonStyles, ExternalLink } from "@/components/links";
import { Reveal } from "@/components/reveal";
import { getNextProject, getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.name} case study`;
  const path = `/projects/${project.slug}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: `${title} | ${site.name}`,
      description: project.summary,
    },
  };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-12 md:py-16">
      <Reveal className="grid gap-6 lg:grid-cols-[16rem_1fr] lg:gap-12">
        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
        <div className="min-w-0">{children}</div>
      </Reveal>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  const facts = [
    { label: "Type", value: project.type },
    { label: "Platform", value: project.platform },
    { label: "Dates", value: project.dates },
  ];

  return (
    <article className="shell">
      <header className="pt-6 pb-12 md:pt-10 md:pb-16">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center gap-2 font-medium text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4" aria-hidden /> All projects
        </Link>
        <h1 className="mt-5 text-[clamp(2.75rem,1.6rem+5vw,5rem)] leading-none font-bold tracking-[-0.035em]">
          {project.name}
        </h1>
        <p className="mt-6 max-w-[42rem] text-xl leading-normal md:text-2xl md:leading-normal">
          {project.summary}
        </p>
        <ExternalLink href={project.github} className={`mt-8 ${buttonStyles.primary}`}>
          <Icon name="github" className="size-4" /> View on GitHub
        </ExternalLink>

        <div className="mt-12 rounded-2xl border border-line bg-surface p-5 sm:p-8">
          <LayerStrip layers={project.layers} name={project.name} />
        </div>

        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-muted">{fact.label}</dt>
              <dd className="font-medium">{fact.value}</dd>
            </div>
          ))}
          <div className="sm:col-span-3">
            <dt className="text-muted">Stack</dt>
            <dd>
              <ul className="mt-1 grid gap-x-8 gap-y-2 md:grid-cols-2">
                {project.stack.map((group) => (
                  <li key={group.label}>
                    <span className="font-semibold">{group.label}:</span> {group.items.join(", ")}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </header>

      <Section title="The problem">
        <p className="max-w-[40rem] text-lg md:text-xl md:leading-relaxed">{project.problem}</p>
      </Section>

      <Section title="How it works">
        <ul className="max-w-[40rem] space-y-7">
          {project.howItWorks.map((step) => (
            <li key={step.title}>
              <h3 className="text-lg leading-snug font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-muted">{step.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {project.diagrams && (
        <>
          <Section title="Message flow">
            <MessageFlow />
          </Section>
          <Section title="Test pipeline">
            <PipelineFlow />
          </Section>
        </>
      )}

      <Section title="Highlights">
        <ul className="max-w-[40rem] space-y-3 text-lg">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-3">
              <Check className="mt-1.5 size-5 shrink-0 text-muted" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {project.screenshots.length > 0 && (
        <section className="border-t border-line py-12 md:py-16">
          <Reveal>
            <h2 className="text-2xl font-bold md:text-3xl">Screenshots</h2>
            <div className="mt-8">
              <Gallery
                screenshots={project.screenshots}
                frame={project.frame}
                projectName={project.name}
              />
            </div>
          </Reveal>
        </section>
      )}

      <nav
        aria-label="Project links"
        className="flex flex-col gap-8 border-t border-line py-12 sm:flex-row sm:items-center sm:justify-between md:py-16"
      >
        <Link href={`/projects/${next.slug}`} className="group">
          <span className="block text-muted">Next project</span>
          <span className="mt-1 inline-flex items-center gap-3 text-3xl font-bold tracking-tight transition-colors group-hover:text-accent md:text-4xl">
            {next.name}
            <ArrowRight
              className="size-7 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </Link>
        <ExternalLink
          href={project.github}
          className={`self-start sm:self-auto ${buttonStyles.secondary}`}
        >
          <Icon name="github" className="size-4" /> {project.name} on GitHub
        </ExternalLink>
      </nav>
    </article>
  );
}
