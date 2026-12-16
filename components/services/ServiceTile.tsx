import {
  Bot,
  Layout,
  type LucideIcon,
  Search,
  Smartphone,
  Target,
  Workflow,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Layout,
  Search,
  Target,
  Smartphone,
  Bot,
  Workflow,
};

type Props = {
  num: string;
  icon: string;
  title: string;
  description: string;
  isProduct?: boolean;
};

export default function ServiceTile({
  num,
  icon,
  title,
  description,
  isProduct,
}: Props) {
  const Icon = iconMap[icon] ?? Layout;

  return (
    <>
      <span className="font-mono text-xs uppercase tracking-wider text-faint">
        {num}
      </span>

      <div className="mt-4 flex items-center gap-3">
        <Icon className="h-6 w-6 text-amber" aria-hidden />
        <h3 className="font-fraunces text-2xl font-medium leading-tight tracking-tight text-text">
          {title}
        </h3>
      </div>

      {isProduct && (
        <span className="absolute right-7 top-7 rounded-full bg-amber px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#1A1303]">
          Our product
        </span>
      )}

      <p className="font-hanken mt-3 leading-relaxed text-dim">{description}</p>
    </>
  );
}
