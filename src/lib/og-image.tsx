import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Layer } from "@/content/projects";

export const ogSize = { width: 1200, height: 630 };

const font = (file: string) => readFile(join(process.cwd(), "assets", file));

/** Share image: a title, a line of text and the layer strip. */
export async function renderOgImage({
  title,
  text,
  layers,
}: {
  title: string;
  text: string;
  layers: Pick<Layer, "label" | "tech">[];
}) {
  const [medium, bold, mono] = await Promise.all([
    font("SchibstedGrotesk-Medium.ttf"),
    font("SchibstedGrotesk-Bold.ttf"),
    font("JetBrainsMono-Medium.ttf"),
  ]);

  const column = Math.min(346, 1040 / layers.length);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#0B1020",
        color: "#F3F6FF",
        fontFamily: "Schibsted",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {title}
        </div>
        <div style={{ marginTop: 32, fontSize: 36, lineHeight: 1.35, color: "#B9C6EA" }}>
          {text}
        </div>
      </div>
      <div style={{ display: "flex" }}>
        {layers.map((layer, index) => (
          <div key={layer.label} style={{ display: "flex", flexDirection: "column", width: column }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{ width: 24, height: 24, borderRadius: 6, border: "3px solid #7DA2FF" }}
              />
              {index < layers.length - 1 && (
                <div style={{ width: column - 24, height: 3, background: "#7DA2FF" }} />
              )}
            </div>
            <div style={{ marginTop: 18, fontSize: 28, fontWeight: 700 }}>{layer.label}</div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 8,
                paddingRight: 12,
                fontSize: 20,
                lineHeight: 1.4,
                fontFamily: "JetBrains",
                color: "#B9C6EA",
              }}
            >
              {layer.tech.map((tech) => (
                <div key={tech}>{tech}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Schibsted", data: medium, weight: 500 },
        { name: "Schibsted", data: bold, weight: 700 },
        { name: "JetBrains", data: mono, weight: 500 },
      ],
    },
  );
}
