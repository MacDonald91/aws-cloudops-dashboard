import {
  ChartBarIcon,
  CircleStackIcon,
  CloudIcon,
  CodeBracketIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { NavLink } from "react-router-dom";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: ChartBarIcon,
  },
  {
    name: "Infrastructure",
    path: "/infrastructure",
    icon: CloudIcon,
  },
  {
    name: "Monitoring",
    path: "/monitoring",
    icon: CircleStackIcon,
  },
  {
    name: "Deployments",
    path: "/deployments",
    icon: CodeBracketIcon,
  },
  {
    name: "Logs",
    path: "/logs",
    icon: DocumentTextIcon,
  },
  {
    name: "Security",
    path: "/security",
    icon: ShieldCheckIcon,
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 w-64 border-r border-slate-800 bg-slate-950">
      <div className="flex h-20 items-center border-b border-slate-800 px-6">
        <CloudIcon className="h-9 w-9 text-sky-400" />

        <div className="ml-3">
          <h1 className="font-bold text-white">CloudOps</h1>
          <p className="text-xs text-slate-400">AWS Operations Portal</p>
        </div>
      </div>

      <nav className="space-y-2 p-4">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-sky-500/15 text-sky-400"
                  : "text-slate-400 hover:bg-slate-900 hover:text-white"
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}