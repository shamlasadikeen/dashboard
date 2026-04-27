"use client";

import CountUp from "react-countup";

type StatCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
};

export default function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <div className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-900 text-white transition group-hover:scale-110 dark:bg-white dark:text-gray-900">
          {icon}
        </div>

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-500/10 dark:text-green-400">
          {trend}
        </span>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>

      <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
        {title === "Revenue" && "$"}
        {title === "Growth" && "+"}
        <CountUp end={Number(value)} duration={2} separator="," />
        {title === "Growth" && "%"}
      </h2>
    </div>
  );
}