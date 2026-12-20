import { site } from "@/content/site";
import { CurrentYear } from "./current-year";
import { ExternalLink } from "./links";

const link = "inline-flex min-h-11 items-center transition-colors hover:text-accent";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-x-8 gap-y-2 py-8 text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © <CurrentYear buildYear={new Date().getFullYear()} /> {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-7">
          <li>
            <ExternalLink href={site.github} className={link}>
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.linkedin} className={link}>
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
