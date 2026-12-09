"use client";
import Link from "next/link";
import { useState } from "react";

export const links = [
  { href: "/jobs", label: "চাকরি" },
  { href: "/cv-service", label: "CV তৈরি" },
  { href: "/news", label: "নিউজ" },
  { href: "/results", label: "রেজাল্ট" },
  { href: "/mcq", label: "ফ্রি MCQ পরীক্ষা" },
  { href: "/articles", label: "আর্টিকেল" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="hdr">
      <div className="wrap hbar">
        <Link href="/" className="logo" aria-label="BDNursingJobs হোম">
          <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
            <circle cx="23" cy="23" r="20" fill="none" stroke="#B0006D" strokeWidth="4" />
            <circle cx="23" cy="13" r="5" fill="#B0006D" />
            <path d="M13 33c0-6 4-10 10-10s10 4 10 10z" fill="#B0006D" />
          </svg>
          <span>BDNURSINGJOBS</span>
        </Link>
        <nav className="nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={l.href === "/cv-service" ? "navcta" : ""}>
              {l.label}
            </Link>
          ))}
        </nav>
        <button className="burger" aria-label="মেনু" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <path d={open ? "M5 5l16 16M21 5L5 21" : "M3 6h20M3 13h20M3 20h20"} stroke="#B0006D" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <nav className={open ? "mnav open" : "mnav"} onClick={() => setOpen(false)}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={l.href === "/cv-service" ? "cta" : ""}>{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
