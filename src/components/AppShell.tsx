import { Link, NavLink } from "react-router-dom";
import type { PropsWithChildren } from "react";
import { GoogleTranslateWidget } from "@/components/GoogleTranslateWidget";
import { SoundToggle } from "@/components/SoundToggle";

export const AppShell = ({ children }: PropsWithChildren) => (
  <div className="min-h-screen stadium-grid">
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
      <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-white/10 bg-stadium-800/80 px-5 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-display text-3xl uppercase tracking-[0.22em] text-accent-gold">
            IPL Oracle
          </Link>
          <span className="hidden rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-teal-200 sm:inline-flex">
            Entropy Engine
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <nav className="flex items-center gap-2 text-sm text-slate-300">
            {[
              { label: "Home", to: "/" },
              { label: "Play", to: "/play" },
              { label: "Result", to: "/result" },
              { label: "About", to: "/about" }
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 transition ${
                    isActive ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <GoogleTranslateWidget />
          <SoundToggle />
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  </div>
);


