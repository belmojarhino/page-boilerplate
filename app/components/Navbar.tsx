"use client";

import Link from "next/link";
import { useThemeStore } from "@/app/stores/theme";
import { FiSun, FiMoon } from "react-icons/fi";

export function Navbar() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <nav className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/80 px-6 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <Link href="/" className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        Boilerplate
      </Link>

      <div className="flex items-center gap-4">
        <Link
          href="/styles"
          className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          Styles
        </Link>

        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          aria-label="Alternar tema"
        >
          {theme === "light" ? <FiMoon size={18} /> : <FiSun size={18} />}
        </button>
      </div>
    </nav>
  );
}
