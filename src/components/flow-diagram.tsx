import type { ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Icon } from "./icon";

function Node({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <span
      className={`flex min-h-14 items-center justify-center gap-2 rounded-lg border bg-surface px-1 py-2 text-center text-sm leading-tight font-semibold sm:px-3 ${
        strong ? "border-accent text-accent" : "border-line"
      }`}
    >
      {children}
    </span>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <span className="relative flex w-6 items-center text-accent @md:w-16">
      <span className="absolute inset-x-0 -top-5 text-center text-sm text-muted">{label}</span>
      <span className="h-px flex-1 bg-accent" />
      <ArrowRight className="-ml-3 size-4 shrink-0" strokeWidth={1.75} />
    </span>
  );
}

/** RealChat: how one message travels. */
export function MessageFlow({ showCaption = true }: { showCaption?: boolean }) {
  return (
    <figure className="@container">
      <div
        aria-hidden
        className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)_auto_minmax(0,1fr)] items-center rounded-lg border border-line bg-bg px-2 py-6 @md:px-6"
      >
        <Node>Sender</Node>
        <Arrow label="1" />
        <Node strong>Socket.IO server</Node>
        <Arrow label="3" />
        <Node>Receiver</Node>
        <span className="relative col-start-3 flex h-12 flex-col items-center justify-self-center text-accent">
          <span className="w-px flex-1 bg-accent" />
          <ArrowDown className="-mt-3 size-4" strokeWidth={1.75} />
          <span className="absolute top-3.5 left-5 text-sm leading-none text-muted">2</span>
        </span>
        <span className="col-start-3">
          <Node>
            <Icon name="mongodb" className="hidden size-4 shrink-0 text-muted @md:block" />
            MongoDB
          </Node>
        </span>
      </div>
      <figcaption className={showCaption ? "mt-3 text-muted" : "sr-only"}>
        A message goes from the sender to the Socket.IO server (1), is saved to MongoDB (2), then
        reaches the receiver (3).
      </figcaption>
    </figure>
  );
}

const pipelineSteps = ["Clone", "Start containers", "Check app", "Selenium tests"];

/** RealChat: the Jenkins pipeline. */
export function PipelineFlow() {
  return (
    <figure className="@container">
      <ol className="grid rounded-lg border border-line bg-bg p-5 @xl:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] @xl:items-center @xl:px-6 @xl:py-8">
        {pipelineSteps.map((step, index) => (
          <li key={step} className="contents">
            {index > 0 && (
              <span aria-hidden className="flex justify-center py-1 text-accent @xl:px-2">
                <ArrowDown className="size-5 @xl:hidden" strokeWidth={1.75} />
                <ArrowRight className="hidden size-5 @xl:block" strokeWidth={1.75} />
              </span>
            )}
            <Node>{step}</Node>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-muted">
        The Jenkins pipeline starts the containers, checks the app responds, then runs the browser
        tests.
      </figcaption>
    </figure>
  );
}
