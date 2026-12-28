"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/public/ccrm-logo.jpeg";
import { cn } from "@/lib/utils";

const PROGRAMS = "/programs";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Programs", path: PROGRAMS },
  { label: "Resources", path: "/resources" },
  { label: "News", path: "/news" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

interface NavbarProps {
  programs: { title: string; href: string }[];
}

const Navbar = ({ programs }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const closeAll = () => {
    setMenuOpen(false);
    setProgramsOpen(false);
  };

  useEffect(() => {
    if (!menuOpen && !programsOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, programsOpen]);

  const isCurrent = (path: string) => pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));

  const navLink = (item: (typeof navItems)[number]) => (
    <Link
      key={item.path}
      href={item.path}
      onClick={closeAll}
      aria-current={pathname === item.path ? "page" : undefined}
      className={cn(
        "border-b-4 px-1 py-2 font-display text-lg font-medium text-ccrm-blue transition-colors",
        isCurrent(item.path) ? "border-ccrm-yellow" : "border-transparent hover:border-ccrm-blue/25"
      )}
    >
      {item.label}
    </Link>
  );

  const programLinks = (
    <ul>
      {programs.map((program) => (
        <li key={program.href}>
          <Link
            href={program.href}
            onClick={closeAll}
            aria-current={pathname === program.href ? "page" : undefined}
            className="block rounded-xl px-4 py-2.5 font-medium text-ccrm-blue hover:bg-ccrm-mist aria-[current=page]:bg-ccrm-mist"
          >
            {program.title}
          </Link>
        </li>
      ))}
    </ul>
  );

  const toggle = (id: string) => (
    <button
      type="button"
      aria-expanded={programsOpen}
      aria-controls={id}
      aria-label={programsOpen ? "Hide programs" : "Show programs"}
      onClick={() => setProgramsOpen(!programsOpen)}
      className="rounded-full p-2 text-ccrm-blue"
    >
      <ChevronDown size={20} className={cn("transition-transform", programsOpen && "rotate-180")} />
    </button>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-ccrm-blue/10 bg-white">
      <nav aria-label="Main" className="wrap flex items-center justify-between py-2.5">
        <Link href="/" className="shrink-0" onClick={closeAll}>
          <Image src={Logo} alt="CCRM home" className="h-[4.5rem] w-auto" priority />
        </Link>

        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navItems.map((item) =>
            item.path === PROGRAMS ? (
              <div
                key={item.path}
                ref={dropdown}
                className="relative flex items-center"
                onPointerEnter={(e) => e.pointerType === "mouse" && setProgramsOpen(true)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setProgramsOpen(false)}
                onBlur={(e) => !dropdown.current?.contains(e.relatedTarget) && setProgramsOpen(false)}
              >
                {navLink(item)}
                {/* The mouse opens the list on hover; this is for keyboard and touch. */}
                {toggle("programs-menu")}
                {programsOpen && (
                  <div id="programs-menu" className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3">
                    <div className="rounded-3xl border-2 border-ccrm-blue/10 bg-white p-3 shadow-[0_12px_32px_rgba(32,34,107,0.18)]">
                      {programLinks}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              navLink(item)
            )
          )}
          <Link href="/donate" className="btn btn-sun ml-1" aria-current={pathname === "/donate" ? "page" : undefined}>
            Donate
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/donate" className="btn btn-sun px-5" onClick={closeAll}>
            Donate
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="rounded-full p-3 text-ccrm-blue"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-6rem)] overflow-y-auto border-b border-ccrm-blue/10 bg-white shadow-lg lg:hidden"
        >
          <div className="wrap flex flex-col items-start gap-1 py-5">
            {navItems.map((item) =>
              item.path === PROGRAMS ? (
                <div key={item.path} className="w-full">
                  <div className="flex items-center gap-2">
                    {navLink(item)}
                    {toggle("mobile-programs")}
                  </div>
                  {programsOpen && <div id="mobile-programs" className="py-2">{programLinks}</div>}
                </div>
              ) : (
                navLink(item)
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
