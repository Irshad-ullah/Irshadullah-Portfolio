"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type Status = "idle" | "copied" | "failed";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: Status = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      next = "failed";
    }
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  const StatusIcon = status === "copied" ? Check : Copy;

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 min-w-36 items-center justify-center gap-2 rounded-lg border border-line bg-bg px-4 font-medium transition-colors hover:border-accent hover:text-accent"
      >
        <StatusIcon className="size-4" aria-hidden />
        {status === "copied" ? "Copied" : "Copy email"}
      </button>
      <span role="status" className={status === "failed" ? "text-muted" : "sr-only"}>
        {status === "copied" && "Email address copied"}
        {status === "failed" && "Couldn't copy. Please select the address instead."}
      </span>
    </>
  );
}
