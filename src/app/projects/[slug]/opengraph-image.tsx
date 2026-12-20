import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Project name, summary and the layers it is built from";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return renderOgImage({ title: project.name, text: project.summary, layers: project.layers });
}
