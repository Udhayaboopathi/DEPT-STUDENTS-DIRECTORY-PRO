"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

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
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-6">
          <Link href="/all" className="font-semibold text-gray-900 text-lg">
            Dept Students Directory
          </Link>
          <div className="hidden md:flex items-center gap-2">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className="relative px-2 py-1 text-sm font-medium text-gray-700 hover:text-gray-900">
                  {link.label}
                  {active && (
                    <motion.span layoutId="nav-underline" className="absolute left-0 right-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-500 via-green-500 to-orange-500" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <form onSubmit={onSubmit} className="flex items-center gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search by name or domain..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full md:w-80 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button type="submit" className="rounded-lg bg-gray-900 text-white px-3 py-2 text-sm hover:bg-gray-800">Search</button>
        </form>

        <div className="md:hidden flex items-center gap-2">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={`text-sm px-2 py-1 rounded ${pathname === link.href ? "bg-gray-900 text-white" : "text-gray-700 border border-gray-200"}`}>
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
