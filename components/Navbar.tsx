"use client";

import { useEffect, useState } from "react";
import { Bell, Menu, Moon, Search, Sun } from "lucide-react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    setDark(isDark);
  }

  return (
    <header className="sticky top-0 z-40 flex h-[76px] items-center justify-between border-b border-gray-200/70 bg-white/80 px-5 backdrop-blur-xl dark:border-white/10 dark:bg-[#080b18]/80 md:px-8">
      <div className="flex items-center gap-3">
        <button className="rounded-xl border border-gray-200 p-2 text-gray-600 dark:border-white/10 dark:text-gray-300 md:hidden">
          <Menu size={20} />
        </button>

        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Overview
          </h3>
          <p className="hidden text-xs text-gray-500 dark:text-gray-400 sm:block">
            Welcome back, Admin
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2 dark:border-white/10 dark:bg-white/5 lg:flex">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search dashboard..."
            className="w-56 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400 dark:text-white"
          />
        </div>

        <button className="rounded-2xl border border-gray-200 bg-white p-3 text-gray-600 transition hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10">
          <Bell size={18} />
        </button>

        <button
          onClick={toggleDarkMode}
          className="rounded-2xl bg-gray-900 p-3 text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white">
          S
        </div>
      </div>
    </header>
  );
}