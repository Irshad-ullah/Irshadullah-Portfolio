import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { MessageFlow } from "./flow-diagram";
import { BrowserFrame, PhoneFrame } from "./frames";
import { Icon } from "./icon";
import { LayerStrip } from "./layer-strip";
import { ExternalLink } from "./links";
import { Reveal } from "./reveal";

const card =
  "h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent sm:p-8";

export function Projects() {
  const [main, movie, chat, meal] = projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="shell py-16 md:py-24">
      <h2 id="projects-title" className="text-4xl font-bold md:text-5xl">
        Projects
      </h2>
      <div className="mt-10 grid gap-6 xl:grid-cols-12">
        <Reveal className="min-w-0 xl:col-span-12">
          <MainCard project={main} />
        </Reveal>
        <Reveal className="min-w-0 xl:col-span-6">
          <PhoneCard project={movie} />
        </Reveal>
        <Reveal className="min-w-0 xl:col-span-6">
          <DiagramCard project={chat} />
        </Reveal>
        <Reveal className="min-w-0 xl:col-span-12">
          <SmallCard project={meal} />
        </Reveal>
      </div>
    </section>
  );
}

type CardProps = { project: Project };

function CardHeading({ project, large = false }: CardProps & { large?: boolean }) {
  return (
    <>
      <h3 className={large ? "text-4xl font-bold md:text-5xl" : "text-2xl font-bold md:text-3xl"}>
        {project.name}
      </h3>
      <p className="mt-2 text-muted">{project.type}</p>
      <p className={`mt-4 max-w-[38rem] text-lg ${large ? "md:text-xl md:leading-normal" : ""}`}>
        {project.summary}
      </p>
    </>
  );
}

function Highlights({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.slice(0, 3).map((item) => (
        <li key={item} className="flex gap-2.5">
          <Check className="mt-1 size-4 shrink-0 text-muted" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

function CardLinks({ project, className = "" }: CardProps & { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-7 gap-y-1 ${className}`}>
      <Link
        href={`/projects/${project.slug}`}
        className="group inline-flex min-h-11 items-center gap-2 font-semibold text-accent"
      >
        <span className="group-hover:underline group-hover:underline-offset-4">
          Case study<span className="sr-only">: {project.name}</span>
        </span>
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
      <ExternalLink
        href={project.github}
        className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-accent"
      >
        <Icon name="github" className="size-4" />
        <span>
          GitHub<span className="sr-only">: {project.name}</span>
        </span>
      </ExternalLink>
    </div>
  );
}

function MainCard({ project }: CardProps) {
  const shot = project.screenshots[0];
  return (
    <article className={card}>
      <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-10">
        <div className="flex flex-col">
          <CardHeading project={project} large />
          <Highlights items={project.highlights} className="mt-6" />
          <CardLinks project={project} className="mt-6" />
        </div>
        <BrowserFrame className="self-center">
          <Image
            src={shot.image}
            alt={shot.alt}
            sizes="(min-width: 1184px) 590px, (min-width: 1024px) 52vw, 92vw"
            className="h-auto w-full"
          />
        </BrowserFrame>
      </div>
      <div className="mt-8 border-t border-line pt-8">
        <LayerStrip layers={project.layers} name={project.name} />
      </div>
    </article>
  );
}

function PhoneCard({ project }: CardProps) {
  const shot = project.screenshots[0];
  return (
    <article className={`${card} flex flex-col`}>
      <div className="grid gap-8 sm:grid-cols-[1fr_auto]">
        <div>
          <CardHeading project={project} />
          <Highlights items={project.highlights} className="mt-6" />
        </div>
        <PhoneFrame className="w-40 self-start sm:w-52">
          <Image
            src={shot.image}
            alt={shot.alt}
            sizes="(min-width: 640px) 196px, 148px"
            className="h-auto w-full"
          />
        </PhoneFrame>
      </div>
      <div className="mt-7">
        <LayerStrip layers={project.layers} name={project.name} />
      </div>
      <CardLinks project={project} className="mt-6 xl:mt-auto xl:pt-6" />
    </article>
  );
}

function DiagramCard({ project }: CardProps) {
  return (
    <article className={`${card} flex flex-col`}>
      <CardHeading project={project} />
      <div className="mt-6">
        <MessageFlow showCaption={false} />
      </div>
      <Highlights items={project.highlights} className="mt-6" />
      <div className="mt-7">
        <LayerStrip layers={project.layers} name={project.name} />
      </div>
      <CardLinks project={project} className="mt-6 xl:mt-auto xl:pt-6" />
    </article>
  );
}

function SmallCard({ project }: CardProps) {
  const shot = project.screenshots[0];
  return (
    <article
      className={`${card} grid gap-8 sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_1.2fr] lg:gap-10`}
    >
      <PhoneFrame className="w-32 self-start">
        <Image src={shot.image} alt={shot.alt} sizes="116px" className="h-auto w-full" />
      </PhoneFrame>
      <div className="flex flex-col">
        <CardHeading project={project} />
        <CardLinks project={project} className="mt-4 lg:mt-auto" />
      </div>
      <div className="sm:col-span-2 lg:col-span-1">
        <LayerStrip layers={project.layers} name={project.name} />
        <Highlights items={project.highlights} className="mt-7" />
      </div>
    </article>
  );
}
