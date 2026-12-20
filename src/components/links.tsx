import type { ComponentProps, ReactNode } from "react";
import { Download } from "lucide-react";
import { site } from "@/content/site";

export const buttonStyles = {
  primary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-medium text-on-accent transition-opacity hover:opacity-90",
  secondary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 py-2.5 font-medium text-text transition-colors hover:border-accent hover:text-accent",
};

/** Link to another site. Opens in a new tab and says so to screen readers. */
export function ExternalLink({ children, ...props }: ComponentProps<"a"> & { children: ReactNode }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function CvButton({
  label = "Download CV",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  if (!site.cv.enabled) return null;
  return (
    <a
      href={site.cv.href}
      download={site.cv.fileName}
      className={`${buttonStyles.secondary} ${className}`}
    >
      <Download className="size-4" aria-hidden />
      {label}
    </a>
  );
}
