import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyles } from "@/components/links";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
};

export default function NotFound() {
  return (
    <div className="shell py-24 md:py-36">
      <h1 className="text-5xl font-bold md:text-6xl">Page not found</h1>
      <p className="mt-5 max-w-[34rem] text-lg text-muted">
        There is nothing at this address. The projects and contact details are on the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={buttonStyles.primary}>
          Go to the home page
        </Link>
        <Link href="/#projects" className={buttonStyles.secondary}>
          View projects
        </Link>
      </div>
    </div>
  );
}
