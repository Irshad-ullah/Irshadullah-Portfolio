import {
  CodeXml,
  Compass,
  Database,
  FileText,
  Layers,
  Monitor,
  Network,
  Search,
  Server,
  Smartphone,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { brandPaths } from "./brand-paths";

const generalIcons = {
  monitor: Monitor,
  phone: Smartphone,
  gateway: Waypoints,
  api: Server,
  data: Database,
  state: Layers,
  file: FileText,
  code: CodeXml,
  search: Search,
  embeddings: Network,
  similarity: Compass,
} satisfies Record<string, LucideIcon>;

// LinkedIn is not part of the icon package, so its path lives here.
const linkedinPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z";

export type IconName = keyof typeof generalIcons | keyof typeof brandPaths | "linkedin";

/** Decorative icon. Always pair it with visible or screen-reader text. */
export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  if (name in generalIcons) {
    const General = generalIcons[name as keyof typeof generalIcons];
    return <General className={className} strokeWidth={1.75} aria-hidden />;
  }
  const path = name === "linkedin" ? linkedinPath : brandPaths[name as keyof typeof brandPaths];
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={path} />
    </svg>
  );
}
