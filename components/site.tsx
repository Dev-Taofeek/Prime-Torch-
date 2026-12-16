"use client";
import Link from "next/link";
import { useState } from "react";
import { Flame, Menu, X } from "lucide-react";
const links = [["About", "/about"], ["Academics", "/academics"], ["School Life", "/school-life"], ["News", "/news"], ["Admissions", "/admissions"], ["Contact", "/contact"]];
export const Logo = () => <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-deep"><Flame aria-hidden />PRIME TORCH</Link>;
export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-20 border-b border-deep/10 bg-white">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
      <Logo />
      <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      <nav className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 text-sm font-medium lg:flex lg:w-auto lg:flex-row lg:items-center`}>
        {links.map(([n, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="hover:text-deep">{n}</Link>)}
        <Link href="/portal" className="btn">School portal</Link>
      </nav>
    </div>
  </header>;
}
export const Footer = () => <footer className="bg-mist px-5 py-12 text-sm">
  <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row"><div><Logo /><p className="mt-2">Nursery, Primary and Secondary education.</p></div>
    <nav className="flex flex-wrap gap-4">{links.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</nav></div>
  <p className="mx-auto mt-8 max-w-6xl opacity-70">Demonstration website. All names, figures and testimonials are sample content.</p>
</footer>;
