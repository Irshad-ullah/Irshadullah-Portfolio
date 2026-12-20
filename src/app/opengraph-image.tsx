import { site } from "@/content/site";
import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = `${site.name}, ${site.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    title: site.name,
    text: site.title,
    layers: [
      { label: "Screen", tech: ["Flutter", "React Native", "React"] },
      { label: "API", tech: ["Node.js", "Express", "FastAPI"] },
      { label: "Data", tech: ["MongoDB", "PostgreSQL", "Firebase"] },
    ],
  });
}
