import type { ComponentType, SVGProps } from "react";

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  change?: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export default function MetricCard({
  title,
  value,
  description,
  change,
  icon: Icon,
}: MetricCardProps) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>

          <p className="mt-3 text-3xl font-bold text-white">{value}</p>
        </div>

        <div className="rounded-lg bg-sky-500/10 p-3">
          <Icon className="h-6 w-6 text-sky-400" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-slate-500">{description}</p>

        {change && (
          <span className="text-xs font-medium text-emerald-400">
            {change}
          </span>
        )}
      </div>
    </article>
  );
}