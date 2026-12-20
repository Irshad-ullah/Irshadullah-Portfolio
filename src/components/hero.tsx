import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { PhoneFrame } from "./frames";
import { Icon } from "./icon";
import { LayerNode, LayerText } from "./layer-strip";
import { buttonStyles, CvButton, ExternalLink } from "./links";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="shell grid items-center gap-14 pt-12 pb-12 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:pb-16"
    >
      <div>
        <h1
          id="hero-title"
          className="text-[clamp(3.25rem,2rem+5.6vw,6rem)] leading-[0.95] font-bold tracking-[-0.04em]"
        >
          {site.name}
        </h1>
        <p className="mt-6 text-xl font-semibold sm:text-2xl">{site.title}</p>
        <p className="mt-4 max-w-[34rem] text-lg text-muted">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className={buttonStyles.primary}>
            View projects
            <ArrowDown className="size-4" aria-hidden />
          </a>
          <CvButton />
        </div>
        <ul className="mt-5 flex gap-6">
          <li>
            <ExternalLink href={site.github} className={profileLink}>
              <Icon name="github" /> GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.linkedin} className={profileLink}>
              <Icon name="linkedin" /> LinkedIn
            </ExternalLink>
          </li>
        </ul>
      </div>
      <HeroVisual />
    </section>
  );
}

const profileLink =
  "inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-accent";

/** The layer strip at full size: MovieApp's real screen, API and data. */
function HeroVisual() {
  const project = getProject("movieapp");
  if (!project) return null;
  const [screen, api, data] = project.layers;
  const shot = project.screenshots[0];

  return (
    <figure className="max-w-[30rem] lg:w-full lg:justify-self-end">
      <div className="flex items-start">
        <PhoneFrame className="w-[46%] max-w-[250px] shrink-0">
          <Image
            src={shot.image}
            alt={shot.alt}
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 238px, (min-width: 560px) 210px, 42vw"
            className="h-auto w-full"
          />
        </PhoneFrame>

        <div className="mt-[18%] grid grid-cols-[auto_auto_1fr] grid-rows-[auto_7rem_auto]">
          <span
            aria-hidden
            className="relative mt-5 h-px w-6 bg-accent [--travel:1.5rem] sm:w-14 sm:[--travel:3.5rem]"
          >
            <span className="pulse pulse-x -top-[3.5px] -left-1" />
          </span>
          <LayerNode icon={api.icon} />
          <LayerText layer={api} className="row-span-2 pt-1.5 pl-3 sm:pl-4" />
          <span
            aria-hidden
            className="relative col-start-2 row-start-2 w-px justify-self-center bg-accent [--travel:7rem]"
          >
            <span className="pulse pulse-y -top-1 -left-[3.5px]" />
          </span>
          <span className="col-start-2 row-start-3">
            <LayerNode icon={data.icon} />
          </span>
          <LayerText layer={data} className="col-start-3 row-start-3 pt-1.5 pl-3 sm:pl-4" />
        </div>
      </div>
      <figcaption className="mt-4 text-muted">
        <span className="font-semibold text-text">{project.name}</span>, from its {screen.tech[0]}{" "}
        screen to its database
      </figcaption>
    </figure>
  );
}
