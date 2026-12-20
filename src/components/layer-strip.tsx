import type { Layer } from "@/content/projects";
import { Icon } from "./icon";

/** The square node used for every layer, also in the hero. */
export function LayerNode({ icon }: { icon: Layer["icon"] }) {
  return (
    <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-lg border border-accent bg-surface text-accent">
      <Icon name={icon} className="size-5" />
    </span>
  );
}

export function LayerText({
  layer,
  className = "",
  listClassName = "",
}: {
  layer: Layer;
  className?: string;
  listClassName?: string;
}) {
  return (
    <div className={className}>
      <p className="leading-snug font-semibold">{layer.label}</p>
      <ul
        className={`mt-1 flex flex-wrap gap-x-4 font-mono text-sm leading-relaxed text-muted ${listClassName}`}
      >
        {layer.tech.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </div>
  );
}

/** Container width at which the strip turns horizontal. Four layers need more room. */
const threeLayers = {
  list: "@md:auto-cols-fr @md:grid-flow-col",
  item: "@md:flex-col @md:gap-3 @md:pb-0",
  line: "@md:top-5 @md:left-0 @md:h-px @md:w-full",
  text: "@md:pt-0 @md:pr-4",
  tech: "@md:block",
};
const fourLayers: typeof threeLayers = {
  list: "@2xl:auto-cols-fr @2xl:grid-flow-col",
  item: "@2xl:flex-col @2xl:gap-3 @2xl:pb-0",
  line: "@2xl:top-5 @2xl:left-0 @2xl:h-px @2xl:w-full",
  text: "@2xl:pt-0 @2xl:pr-4",
  tech: "@2xl:block",
};

/**
 * The signature element: a project's real layers joined by a line.
 * It runs left to right when its container is wide enough and stacks when not.
 */
export function LayerStrip({ layers, name }: { layers: Layer[]; name: string }) {
  const wide = layers.length > 3 ? fourLayers : threeLayers;
  return (
    <div className="@container">
      <ol
        aria-label={`Layers of ${name}, from screen to data`}
        className={`grid ${wide.list}`}
      >
        {layers.map((layer) => (
          <li
            key={layer.label}
            className={`group/layer relative flex gap-4 pb-6 last:pb-0 ${wide.item}`}
          >
            <span
              aria-hidden
              className={`absolute top-0 left-5 h-full w-px bg-accent group-last/layer:hidden ${wide.line}`}
            />
            <LayerNode icon={layer.icon} />
            <LayerText
              layer={layer}
              className={`pt-1.5 ${wide.text}`}
              listClassName={wide.tech}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
