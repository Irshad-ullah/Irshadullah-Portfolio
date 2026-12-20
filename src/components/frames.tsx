import type { ReactNode } from "react";

type FrameProps = { children: ReactNode; className?: string };

/** Simple phone outline. The screenshot inside is always shown whole. */
export function PhoneFrame({ children, className = "" }: FrameProps) {
  return (
    <span className={`block rounded-[1.4rem] border border-line bg-surface p-1.5 ${className}`}>
      <span className="block overflow-hidden rounded-2xl">{children}</span>
    </span>
  );
}

/** Plain, thin browser frame for desktop screenshots. */
export function BrowserFrame({ children, className = "" }: FrameProps) {
  return (
    <span className={`block overflow-hidden rounded-lg border border-line bg-surface ${className}`}>
      <span aria-hidden className="flex h-6 items-center gap-1.5 border-b border-line px-3">
        <span className="size-1.5 rounded-full bg-line" />
        <span className="size-1.5 rounded-full bg-line" />
        <span className="size-1.5 rounded-full bg-line" />
      </span>
      {children}
    </span>
  );
}
