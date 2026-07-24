import StatusCard from "../components/StatusCard";

const services = [
  {
    name: "CloudOps API",
    service: "AWS Lambda",
    status: "Operational" as const,
    responseTime: "82 ms",
  },
  {
    name: "Operations Database",
    service: "Amazon DynamoDB",
    status: "Operational" as const,
    responseTime: "24 ms",
  },
  {
    name: "Frontend Distribution",
    service: "Amazon CloudFront",
    status: "Operational" as const,
    responseTime: "36 ms",
  },
  {
    name: "Authentication Service",
    service: "AWS IAM",
    status: "Warning" as const,
    responseTime: "118 ms",
  },
];

const metrics = [
  { label: "System Availability", value: "99.98%" },
  { label: "Requests Today", value: "24,821" },
  { label: "Successful Deployments", value: "18" },
  { label: "Active Alerts", value: "2" },
];

export default function Dashboard() {
  return (
    <section>
      <div>
        <h1 className="text-3xl font-bold text-white">Operations Dashboard</h1>
        <p className="mt-2 text-slate-400">
          Monitor infrastructure health, deployments and service performance.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-xl border border-slate-800 bg-slate-900 p-5"
          >
            <p className="text-sm text-slate-400">{metric.label}</p>
            <p className="mt-3 text-3xl font-bold text-white">{metric.value}</p>
          </article>
        ))}
      </div>

      <div className="mt-10">
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-white">Service Health</h2>
          <p className="mt-1 text-sm text-slate-400">
            Current status of production cloud services.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <StatusCard key={service.name} {...service} />
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        <article className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-white">
            Recent Deployment
          </h2>

          <div className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Version</span>
              <span className="text-white">v1.4.2</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Environment</span>
              <span className="text-white">Production</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Pipeline</span>
              <span className="text-white">GitHub Actions</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Status</span>
              <span className="text-emerald-400">Successful</span>
            </div>
          </div>
        </article>

        <article className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-white">Active Alerts</h2>

          <div className="mt-5 space-y-4">
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
              <p className="font-medium text-amber-400">
                Authentication latency elevated
              </p>
              <p className="mt-1 text-sm text-slate-400">
                IAM response times exceeded the warning threshold.
              </p>
            </div>

            <div className="rounded-lg border border-sky-500/20 bg-sky-500/5 p-4">
              <p className="font-medium text-sky-400">
                Deployment scheduled
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Production release v1.5.0 scheduled for 18:00.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}