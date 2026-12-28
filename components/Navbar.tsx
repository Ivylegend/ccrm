"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "@/public/ccrm-logo.jpeg";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Programs", path: "/programs" },
  { label: "Gallery", path: "/gallery" },
  { label: "Resources", path: "/resources" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = navItems.map((item) => {
    const current = pathname === item.path;
    return (
      <Link
        key={item.path}
        href={item.path}
        onClick={() => setOpen(false)}
        aria-current={current ? "page" : undefined}
        className={cn(
          "border-b-4 px-1 py-2 font-display text-lg font-medium text-ccrm-blue transition-colors",
          current ? "border-ccrm-yellow" : "border-transparent hover:border-ccrm-blue/25"
        )}
      >
        {item.label}
      </Link>
    );
  });

  return (
    <header className="sticky top-0 z-40 border-b border-ccrm-blue/10 bg-white">
      <nav aria-label="Main" className="wrap flex items-center justify-between py-2.5">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Image src={Logo} alt="CCRM home" className="h-[4.5rem] w-auto" priority />
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {links}
          <Link href="/donate" className="btn btn-sun ml-2" aria-current={pathname === "/donate" ? "page" : undefined}>
            Donate
          </Link>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/donate" className="btn btn-sun px-5" onClick={() => setOpen(false)}>
            Donate
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full p-3 text-ccrm-blue"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-b border-ccrm-blue/10 bg-white shadow-lg lg:hidden">
          <div className="wrap flex flex-col items-start gap-1 py-5">{links}</div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
