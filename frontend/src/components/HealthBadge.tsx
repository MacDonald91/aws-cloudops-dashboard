type HealthStatus =
  | "Healthy"
  | "Running"
  | "Warning"
  | "Critical"
  | "Stopped";

interface HealthBadgeProps {
  status: HealthStatus;
}

const statusStyles: Record<HealthStatus, string> = {
  Healthy: "bg-emerald-500/10 text-emerald-400",
  Running: "bg-sky-500/10 text-sky-400",
  Warning: "bg-amber-500/10 text-amber-400",
  Critical: "bg-red-500/10 text-red-400",
  Stopped: "bg-slate-700 text-slate-300",
};

export default function HealthBadge({ status }: HealthBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      <span className="mr-2 h-2 w-2 rounded-full bg-current" />

      {status}
    </span>
  );
}