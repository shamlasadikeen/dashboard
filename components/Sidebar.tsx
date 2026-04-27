import {
  BarChart3,
  LayoutDashboard,
  Package,
  Settings,
  Users,
} from "lucide-react";

const links = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Users", icon: Users },
  { name: "Analytics", icon: BarChart3 },
  { name: "Products", icon: Package },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 border-r border-white/10 bg-[#050816] p-6 text-white md:block">
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-xl font-bold">
            S
          </div>

          <div>
            <h2 className="text-xl font-bold">ModernDash</h2>
            <p className="text-xs text-gray-400">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <a
              key={link.name}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                link.active
                  ? "bg-white text-gray-950 shadow-lg"
                  : "text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={20} />
              {link.name}
            </a>
          );
        })}
      </nav>

      <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm font-semibold">Upgrade Plan</p>
        <p className="mt-2 text-xs leading-6 text-gray-400">
          Get more analytics, reports and dashboard widgets.
        </p>

        <button className="mt-4 w-full rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-gray-950 transition hover:bg-gray-200">
          Upgrade
        </button>
      </div>
    </aside>
  );
}