"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, BookOpen, Calendar, CalendarCheck, ChartColumn, ClipboardList, FileText, Flame, FolderOpen, GraduationCap, History, LayoutDashboard, LogOut, Megaphone, Menu, MessageSquare, PanelLeft, Search, Settings, Shield, Users, X } from "lucide-react";
const rules: [RegExp, typeof Users][] = [[/Dashboard/, LayoutDashboard], [/Attendance/, CalendarCheck], [/Exam|Test/, FileText], [/Result|Report/, ChartColumn], [/Assignment|Submission/, ClipboardList], [/Student|Teacher M|Parent|Children|Profile|My Students/, Users], [/Class/, GraduationCap], [/Subject|Session/, BookOpen], [/Material|Content/, FolderOpen], [/Announce|News/, Megaphone], [/Message|Feedback/, MessageSquare], [/Timetable|Calendar/, Calendar], [/Notification/, Bell], [/Permission/, Shield], [/Audit/, History], [/Setting/, Settings]];
const iconFor = (n: string) => rules.find(([r]) => r.test(n))?.[1] ?? FileText;
export default function Shell({ nav, view, go, who, role, exit, children }: { nav: string[]; view: string; go: (v: string) => void; who: string; role: string; exit: () => void; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [slim, setSlim] = useState(false);
  const alerts = nav.includes("Notifications") ? "Notifications" : "Announcements";
  const tabs = [...nav.slice(0, 1), ...["Examination", "Create Examination", "Results", "Students", "Attendance Records", "Messages", "Announcements"].filter((n) => nav.includes(n))].slice(0, 4);
  const Menu_ = (mini: boolean) => <div className="flex h-full flex-col bg-gradient-to-b from-deep to-[#3b1b7a] p-3 text-white">
    <p className="flex items-center gap-2 px-2 py-3 font-extrabold"><Flame />{!mini && "PRIME TORCH"}</p>
    <nav className="mt-2 flex-1 space-y-1 overflow-y-auto">{nav.map((n) => { const I = iconFor(n); return <button key={n} title={n} aria-label={n} aria-current={view === n ? "page" : undefined} onClick={() => { go(n); setOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${view === n ? "bg-white font-semibold text-deep shadow" : "text-white/85 hover:bg-white/10"}`}><I className="size-4 shrink-0" />{!mini && n}</button>; })}</nav>
    <button onClick={exit} aria-label="Switch account" className="flex items-center gap-3 px-3 py-3 text-sm"><LogOut className="size-4" />{!mini && "Switch account"}</button></div>;
  return <div className="flex min-h-screen bg-[#f8f6fd]">
    <aside className={`sticky top-0 hidden h-screen shrink-0 transition-all duration-300 lg:block ${slim ? "w-[4.5rem]" : "w-64"}`}>{Menu_(slim)}</aside>
    <AnimatePresence>{open && <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
      <motion.button aria-label="Close menu" className="absolute inset-0 bg-ink/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
      <motion.div className="absolute inset-y-0 left-0 w-72" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.28 }}>{Menu_(false)}<button aria-label="Close menu" className="absolute right-3 top-5 text-white" onClick={() => setOpen(false)}><X /></button></motion.div></div>}</AnimatePresence>
    <div className="min-w-0 flex-1 pb-20 lg:pb-0">
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-deep/10 bg-white/90 px-4 py-3 backdrop-blur">
        <button className="rounded-lg p-2 hover:bg-mist lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></button>
        <button className="hidden rounded-lg p-2 hover:bg-mist lg:block" aria-label="Collapse sidebar" onClick={() => setSlim(!slim)}><PanelLeft /></button>
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-mist px-3 py-2 sm:max-w-sm"><Search className="size-4 text-deep" /><input list="pages" placeholder="Go to a page" aria-label="Go to a page" className="w-full min-w-0 bg-transparent text-sm outline-none" onChange={(e) => { if (nav.includes(e.target.value)) { go(e.target.value); e.target.value = ""; } }} /><datalist id="pages">{nav.map((n) => <option key={n} value={n} />)}</datalist></label>
        <button className="relative ml-auto rounded-lg p-2 hover:bg-mist" aria-label={alerts} onClick={() => go(alerts)}><Bell className="size-5" /><span className="absolute right-2 top-1.5 size-2 rounded-full bg-rose-500" /></button>
        <div className="flex items-center gap-2"><span className="grid size-9 place-items-center rounded-full bg-deep text-sm font-bold text-white">{who.replace(/^(Mrs?\.) /, "")[0]}</span><div className="hidden text-xs md:block"><b>{who}</b><p>{role}</p></div></div>
      </header>{children}</div>
    <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-deep/10 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">{tabs.map((n) => { const I = iconFor(n); return <button key={n} onClick={() => go(n)} className={`flex flex-1 flex-col items-center gap-1 py-2 text-[11px] ${view === n ? "font-bold text-deep" : ""}`}><I className="size-5" />{n.split(" ").pop()}</button>; })}</nav>
  </div>;
}
