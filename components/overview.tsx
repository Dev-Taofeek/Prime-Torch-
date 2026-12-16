"use client";
import { Area, AreaChart, Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BookOpen, CalendarCheck, ClipboardList, Users } from "lucide-react";
const icons = [Users, CalendarCheck, ClipboardList, BookOpen];
const events: Record<number, string> = { 11: "Term resumes", 18: "Mock exams begin", 22: "Inter-house sports" };
export default function Overview({ name, stats, scores, att, nav, go }: { name: string; stats: [string, string][]; scores: [string, number][]; att: number; nav: string[]; go: (v: string) => void }) {
  const actions = ["Examination", "Create Examination", "Assignments", "Students", "Results", "Messages", "Attendance", "Announcements", "Timetable"].filter((n) => nav.includes(n)).slice(0, 4);
  const trend = [-4, 1, -2, 2, 0].map((d, i) => ({ day: ["Mon", "Tue", "Wed", "Thu", "Fri"][i], rate: Math.min(100, att + d) }));
  return <>
    <div className="rounded-2xl bg-gradient-to-r from-deep to-rich p-6 text-white"><h2 className="serif text-2xl md:text-3xl">Welcome back, {name}</h2><p className="mt-1 text-sm">First Term, 2026/2027. Here is today at a glance.</p>
      <div className="mt-4 flex flex-wrap gap-2">{actions.map((a) => <button key={a} onClick={() => go(a)} className="rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-deep">{a}</button>)}</div></div>
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{stats.map(([l, v], i) => { const I = icons[i % 4]; return <div key={l} className="panel flex flex-wrap items-center gap-3 !rounded-xl"><span className="rounded-lg bg-mist p-3 text-deep"><I className="size-5" /></span><div><p className="text-xs">{l}</p><p className="text-xl font-extrabold">{v}</p></div></div>; })}</div>
    <div className="grid gap-4 xl:grid-cols-3">
      <div className="panel h-72 min-w-0 xl:col-span-2"><p className="font-bold">Attendance this week (sample)</p><ResponsiveContainer width="100%" height="90%"><AreaChart data={trend}><XAxis dataKey="day" /><YAxis domain={[60, 100]} width={32} /><Tooltip /><Area dataKey="rate" stroke="#5426A8" strokeWidth={3} fill="#e5dafa" /></AreaChart></ResponsiveContainer></div>
      <div className="panel h-72 min-w-0"><p className="font-bold">Attendance {att}%</p><ResponsiveContainer width="100%" height="90%"><PieChart><Pie data={[{ name: "Present", v: att }, { name: "Absent", v: 100 - att }]} dataKey="v" innerRadius={60} outerRadius={85}><Cell fill="#5426A8" /><Cell fill="#e5dafa" /></Pie><Tooltip /></PieChart></ResponsiveContainer></div>
      <div className="panel h-72 min-w-0 xl:col-span-2"><p className="font-bold">Subject performance (sample)</p><ResponsiveContainer width="100%" height="90%"><BarChart data={scores.map(([subject, score]) => ({ subject, score }))}><XAxis dataKey="subject" /><YAxis domain={[0, 100]} width={32} /><Tooltip /><Bar dataKey="score" fill="#7546C8" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
      <div className="panel"><p className="font-bold">January 2027</p><div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs">{["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <b key={i}>{d}</b>)}{Array.from({ length: 36 }, (_, i) => i - 4).map((d) => <span key={d} title={events[d]} className={`rounded-md py-1.5 ${events[d] ? "bg-deep font-bold text-white" : ""}`}>{d > 0 ? d : ""}</span>)}</div>{Object.entries(events).map(([d, e]) => <p key={d} className="mt-2 text-xs">{d} Jan: {e}</p>)}</div>
    </div></>;
}
