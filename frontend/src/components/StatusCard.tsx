type Status = "Operational" | "Warning" | "Critical";

interface StatusCardProps {
  name: string;
  service: string;
  status: Status;
  responseTime: string;
}

const statusStyles: Record<Status, string> = {
  Operational: "bg-emerald-500/10 text-emerald-400",
  Warning: "bg-amber-500/10 text-amber-400",
  Critical: "bg-red-500/10 text-red-400",
};

export default function StatusCard({
  name,
  service,
  status,
  responseTime,
}: StatusCardProps) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{service}</p>
          <h3 className="mt-1 font-semibold text-white">{name}</h3>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
        >
          {status}
        </span>
      </div>

      <div className="mt-5 border-t border-slate-800 pt-4">
        <p className="text-xs text-slate-500">Average response time</p>
        <p className="mt-1 text-lg font-semibold text-white">{responseTime}</p>
      </div>
    </article>
  );
}