"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Ico from "./xicons";
import { LOGO, LOGO_W, LOGO_H } from "./logoData";

export const links = [
  { href: "/", label: "হোম" },
  { href: "/jobs", label: "চাকরি" },
  { href: "/cv-service", label: "CV তৈরি" },
  { href: "/news", label: "নিউজ" },
  { href: "/results", label: "রেজাল্ট" },
  { href: "/mcq", label: "MCQ পরীক্ষা" },
  { href: "/articles", label: "আর্টিকেল" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";
  const on = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className="xhdr">
      <div className="wrap xbar">
        <Link href="/" className="xlogo" aria-label="BDNursingJobs হোম">
          <img src={LOGO} width={LOGO_W} height={LOGO_H} alt="BDNursingJobs" />
        </Link>
        <nav className="xnav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={on(l.href) ? "on" : ""}>{l.label}</Link>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 8 }}>
          <Link href="/jobs" className="xsrch" aria-label="চাকরি খুঁজুন"><Ico name="search" size={20} /></Link>
          <button className="xburger" aria-label="মেনু" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="24" height="24" viewBox="0 0 26 26" aria-hidden="true">
              <path d={open ? "M5 5l16 16M21 5L5 21" : "M3 6h20M3 13h20M3 20h20"} stroke="#B0006D" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <nav className={open ? "xmnav open" : "xmnav"} onClick={() => setOpen(false)}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={on(l.href) ? "on" : ""}>{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
