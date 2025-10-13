"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/all", label: "All" },
  { href: "/msc-cs", label: "M.Sc CS" },
  { href: "/mca", label: "MCA" },
  { href: "/msc-ds", label: "M.Sc DS" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [q, setQ] = useState<string>(searchParams.get("q") ?? "");

  useEffect(() => {
    setQ(searchParams.get("q") ?? "");
  }, [searchParams]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (q) params.set("q", q);
    else params.delete("q");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-gray-200">
      <nav className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-3">
        {/* Logo and Title */}
        <div className="flex items-center justify-between mb-3 md:mb-0">
          <Link href="/all" className="flex items-center gap-2 font-semibold text-gray-900 text-base sm:text-lg">
            <img 
              src="https://www.periyaruniversity.ac.in/Need/images/logo.JPG" 
              alt="Periyar University Logo" 
              className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
            />
            <span className="hidden sm:inline">Dept Students Directory</span>
            <span className="sm:hidden">Directory</span>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Navigation Links - Mobile and Desktop */}
          <div className="flex flex-wrap items-center gap-1 md:gap-2">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className={`relative text-xs md:text-sm px-2 py-1 rounded transition-colors font-medium ${
                    active 
                      ? "bg-gray-900 text-white" 
                      : "text-gray-700 bg-gray-100 hover:bg-gray-200 md:bg-transparent md:hover:text-gray-900"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span 
                      layoutId="nav-underline" 
                      className="hidden md:block absolute left-0 right-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-500 via-green-500 to-orange-500" 
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Search Form - Mobile Responsive */}
          <form onSubmit={onSubmit} className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search students..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="flex-1 md:w-80 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button type="submit" className="rounded-lg bg-gray-900 text-white px-3 py-2 text-sm hover:bg-gray-800 whitespace-nowrap">
              <span className="hidden sm:inline">Search</span>
              <span className="sm:hidden">🔍</span>
            </button>
          </form>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;