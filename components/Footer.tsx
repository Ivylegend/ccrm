import Link from "next/link";
import { programPath, programs } from "@/constants/programs";

const pages = [
  { label: "About us", href: "/about" },
  { label: "Our programs", href: "/programs" },
  { label: "Gallery", href: "/gallery" },
  { label: "Resources", href: "/resources" },
  { label: "News", href: "/news" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "Contact", href: "/contact" },
  { label: "Donate", href: "/donate" },
];

const link = "inline-block py-1 underline-offset-4 hover:underline";

const Footer = () => (
  <footer className="on-dark bg-ccrm-blue text-white">
    <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.4fr]">
      <div>
        <p className="font-display text-2xl font-semibold leading-tight">Children&apos;s Creative Resource Ministry</p>
        <p className="mt-3 max-w-sm">
          Dedicated to the salvation and holistic development of children through
          creative programs and resources.
        </p>
      </div>
      <div>
        <h2 className="text-xl">Pages</h2>
        <ul className="mt-3">
          {pages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className={link}>{page.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-xl">Programs</h2>
        <ul className="mt-3">
          {programs.map((program) => (
            <li key={program.slug}>
              <Link href={programPath(program)} className={link}>{program.title}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-xl">Contact</h2>
        <address className="mt-3 space-y-2 not-italic">
          <p>House 43, Road 5, Aho Agbeja Estate, Ajibode, Ibadan, Oyo State, Nigeria</p>
          <p><a href="tel:+2347043454841" className={link}>0704 345 4841</a></p>
          <p><a href="mailto:ccrmjuly2022@gmail.com" className={link}>ccrmjuly2022@gmail.com</a></p>
          <p>
            <a href="https://www.facebook.com/share/1JUd8RDpPk/" target="_blank" rel="noopener noreferrer" className={link}>
              Facebook
            </a>
          </p>
        </address>
      </div>
    </div>
    <div className="wrap pb-8 text-base">
      © {new Date().getFullYear()} Children&apos;s Creative Resource Ministry. All rights reserved.
    </div>
  </footer>
);

export default Footer;
