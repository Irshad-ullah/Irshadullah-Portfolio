"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Screenshot } from "@/content/projects";
import { BrowserFrame, PhoneFrame } from "./frames";

type Props = { screenshots: Screenshot[]; frame: "browser" | "phone"; projectName: string };

const controlButton =
  "grid size-11 shrink-0 place-items-center rounded-lg border border-line bg-surface transition-colors hover:border-accent hover:text-accent";

/** First image full width, then pairs, then a row of three on large screens. */
function browserSpan(index: number, isLast: boolean) {
  if (index === 0) return "sm:col-span-6";
  if (index < 5) return "sm:col-span-3";
  return isLast ? "sm:col-span-6 lg:col-span-2" : "sm:col-span-3 lg:col-span-2";
}

function browserSizes(index: number) {
  if (index === 0) return "(min-width: 1184px) 1118px, 94vw";
  if (index < 5) return "(min-width: 1184px) 546px, (min-width: 640px) 46vw, 92vw";
  return "(min-width: 1184px) 356px, (min-width: 1024px) 31vw, 92vw";
}

export function Gallery({ screenshots, frame, projectName }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : screenshots[index];
  const isPhone = frame === "phone";
  const Frame = isPhone ? PhoneFrame : BrowserFrame;

  function open(next: number) {
    setIndex(next);
    dialogRef.current?.showModal();
  }

  function step(by: number) {
    setIndex((value) =>
      value === null ? value : (value + by + screenshots.length) % screenshots.length,
    );
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") step(-1);
    else if (event.key === "ArrowRight") step(1);
    else return;
    event.preventDefault();
  }

  function onBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }

  return (
    <>
      <ul
        className={
          isPhone
            ? "grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 md:gap-x-7"
            : "grid gap-x-6 gap-y-8 sm:grid-cols-6"
        }
      >
        {screenshots.map((shot, i) => (
          <li
            key={shot.caption}
            className={isPhone ? undefined : browserSpan(i, i === screenshots.length - 1)}
          >
            <button
              type="button"
              onClick={() => open(i)}
              className="group flex h-full w-full flex-col text-left"
            >
              <span className="sr-only">Enlarge screenshot: </span>
              <Frame className="w-full transition-colors group-hover:border-accent">
                <Image
                  src={shot.image}
                  alt={shot.alt}
                  sizes={
                    isPhone
                      ? "(min-width: 1184px) 246px, (min-width: 768px) 21vw, 43vw"
                      : browserSizes(i)
                  }
                  className="h-auto w-full"
                />
              </Frame>
              <span className={`flex w-full items-start justify-between gap-3 pt-3 leading-snug font-medium ${isPhone ? "" : "mt-auto"}`}>
                {shot.caption}
                <Maximize2
                  className="mt-0.5 size-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                  aria-hidden
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`${projectName} screenshots`}
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={onBackdropClick}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-text backdrop:bg-[#0b1020]/85"
      >
        {current && index !== null && (
          <div className="flex max-h-[96dvh] w-[min(96vw,86rem)] flex-col gap-3 rounded-xl border border-line bg-bg p-3 sm:p-4">
            <div className="flex items-center justify-between gap-4">
              <p aria-live="polite" className="flex flex-wrap gap-x-3 pl-1 leading-snug font-semibold">
                {current.caption}
                <span className="font-normal whitespace-nowrap text-muted">
                  {index + 1} of {screenshots.length}
                </span>
              </p>
              <button
                type="button"
                className={controlButton}
                onClick={() => dialogRef.current?.close()}
              >
                <X className="size-5" aria-hidden />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <Image
              key={current.caption}
              src={current.image}
              alt={current.alt}
              loading="eager"
              sizes={
                isPhone ? "(min-width: 640px) 380px, 80vw" : "(min-width: 1400px) 1340px, 94vw"
              }
              className={
                isPhone
                  ? "mx-auto h-[calc(96dvh-9.5rem)] w-auto max-w-full rounded-lg object-contain"
                  : "h-auto max-h-[calc(96dvh-9.5rem)] w-full rounded-lg object-contain"
              }
            />
            <div className="flex justify-center gap-3">
              <button type="button" className={controlButton} onClick={() => step(-1)}>
                <ChevronLeft className="size-5" aria-hidden />
                <span className="sr-only">Previous screenshot</span>
              </button>
              <button type="button" className={controlButton} onClick={() => step(1)}>
                <ChevronRight className="size-5" aria-hidden />
                <span className="sr-only">Next screenshot</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
