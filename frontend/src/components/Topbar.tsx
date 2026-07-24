import { BellIcon } from "@heroicons/react/24/outline";

export default function Topbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-800 bg-slate-900 px-8">
      <div>
        <h2 className="text-xl font-semibold text-white">
          AWS Cloud Operations
        </h2>

        <p className="text-sm text-slate-400">
          Production environment overview
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="View notifications"
          className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <BellIcon className="h-5 w-5" />
        </button>

        <div className="text-right">
          <p className="text-sm font-medium text-white">Alasdair MacDonald</p>
          <p className="text-xs text-slate-400">Cloud Operations Engineer</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 font-bold text-white">
          AM
        </div>
      </div>
    </header>
  );
}