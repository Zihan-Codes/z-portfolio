import { CodeXml } from "lucide-react";
import { TechnologyBrandIcon } from "./technology-brand-icon";
import { technologyIcons } from "./technology-icons";

export function TechnologyIcon({ name, size = 20 }: { name: string; size?: number }) {
  const mark = Object.hasOwn(technologyIcons, name) ? technologyIcons[name] : undefined;

  if (mark?.kind === "image") {
    return (
      <TechnologyBrandIcon
        key={name}
        src={mark.src}
        size={size}
        monochrome={mark.monochrome ?? false}
        className={mark.lightBackground ? "dark:rounded-sm dark:bg-white" : undefined}
        fallback={<CodeXml size={size} className="shrink-0 text-primary" aria-hidden="true" />}
      />
    );
  }

  const Icon = mark?.kind === "component" ? mark.Icon : CodeXml;
  return <Icon size={size} className="shrink-0 text-primary" aria-hidden="true" />;
}
