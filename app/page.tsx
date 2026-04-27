import { DollarSign, ShoppingCart, TrendingUp, Users } from "lucide-react";
import StatCard from "@/components/StatCard";
import DashboardChart from "@/components/DashboardChart";
import RecentOrders from "@/components/RecentOrders";

export default function Home() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
          Admin Dashboard
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
          Business Overview
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Track users, revenue, orders and growth in one clean dashboard.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Users"
          value="12430"
          icon={<Users size={24} />}
          trend="+12.5%"
        />

        <StatCard
          title="Revenue"
          value="45200"
          icon={<DollarSign size={24} />}
          trend="+18.2%"
        />

        <StatCard
          title="Orders"
          value="1240"
          icon={<ShoppingCart size={24} />}
          trend="+7.4%"
        />

        <StatCard
          title="Growth"
          value="18"
          icon={<TrendingUp size={24} />}
          trend="+3.1%"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <DashboardChart />
        <RecentOrders />
      </div>
    </div>
  );
}