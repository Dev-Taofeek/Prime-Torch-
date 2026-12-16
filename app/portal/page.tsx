"use client";
import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Logo } from "@/components/site";
import Exam from "@/components/exam";
import Table from "@/components/table";
import { Editor } from "@/components/content";
import { modules } from "@/lib/modules";
import { log, useStored } from "@/lib/store";
const roles = {
  Student: { who: "Daniel Adeyemi, SS2", login: "PT/2027/0042", nav: "Dashboard|My Profile|My Subjects|Examination|Online Tests|Assignments|Results|Attendance Records|Timetable|Learning Materials|Announcements|Messages|Calendar|Settings" },
  Teacher: { who: "Mrs. Grace Williams", login: "PT/STAFF/015", nav: "Dashboard|My Classes|My Students|My Subjects|Create Examination|Online Tests|Assignments|Grade Submissions|Results Management|Attendance Records|Learning Materials|Teacher Feedback|Messages|Announcements|Timetable|Settings" },
  Parent: { who: "Mr. Adeyemi", login: "parent@example.com", nav: "Dashboard|My Children|Results|Attendance Records|Assignments|Teacher Feedback|Timetable|Calendar|Announcements|Messages|Notifications|Settings" },
  Administrator: { who: "Super Administrator", login: "admin@example.com", nav: "Dashboard|Students|Teacher Management|Parent Management|Class Management|Subject Management|Academic Sessions|Examination Management|Results Management|Attendance|Attendance Records|Timetable|Assignments|Announcements|Calendar|Reports|User Permissions|Settings|Audit Logs|Website Content|News" },
};
type Role = keyof typeof roles;
const kids: Record<string, { att: number; scores: [string, number][] }> = {
  "Daniel Adeyemi (SS2)": { att: 94, scores: [["Maths", 82], ["English", 76], ["Physics", 71], ["Biology", 85]] },
  "Esther Adeyemi (Primary 5)": { att: 97, scores: [["Maths", 90], ["English", 88], ["Science", 84], ["Civics", 92]] },
};
const stats: Record<Role, [string, string][]> = {
  Student: [["Average score", "78.5%"], ["Attendance", "94%"], ["Pending assignments", "3"], ["Next exam", "Maths, 18 Jan"]],
  Teacher: [["Classes", "3"], ["Students", "96"], ["To grade", "14"], ["Upcoming exams", "2"]],
  Parent: [["Linked children", "2"], ["Upcoming exams", "3"], ["New results", "4"], ["Unread messages", "1"]],
  Administrator: [["Students", "642"], ["Teachers", "48"], ["Parents", "511"], ["Classes", "24"]],
};
function Feed() {
  const [rows, setRows] = useState(["Daniel Adeyemi, SS2: verified 7:42 am"]);
  const next = ["Esther Adeyemi, Primary 5: verified 7:45 am", "Tolu Bello, JSS1: late 8:12 am", "Unknown finger: verification failed", "Ada Okafor, SS1: pending review"];
  return <div className="panel"><p className="mb-3 text-sm">Scanned {rows.length}, late {rows.filter((r) => r.includes("late")).length}, failed {rows.filter((r) => r.includes("failed")).length}, pending {rows.filter((r) => r.includes("pending")).length}</p><button className="btn" disabled={rows.length > next.length} onClick={() => setRows([...rows, next[rows.length - 1]])}>Simulate next scan</button>{[...rows].reverse().map((r) => <p key={r} className={`mt-2 border-l-4 p-2 ${r.includes("failed") ? "border-red-600" : r.includes("pending") || r.includes("late") ? "border-amber-500" : "border-green-600"}`}>{r}</p>)}</div>;
}
export default function Portal() {
  const [role, setRole] = useState<Role>("Student");
  const [signedIn, setSignedIn] = useState(false);
  const [view, setView] = useState("Dashboard");
  const [menu, setMenu] = useState(false);
  const [minutes, setMinutes] = useStored("minutes", 10);
  const [audit] = useStored<string[][]>("audit", []);
  const [kid, setKid] = useState(Object.keys(kids)[0]);
  const data = kids[role === "Parent" ? kid : Object.keys(kids)[0]];
  const results = data.scores.map(([s, n]) => [s, `${n}%`, n >= 80 ? "A" : "B"]);
  if (!signedIn) return <main className="grid min-h-screen place-items-center bg-mist p-4"><form className="panel w-full max-w-md space-y-4" onSubmit={(e) => { e.preventDefault(); setSignedIn(true); log(`${role} signed in (demo)`); }}>
    <Logo /><p className="text-sm">Demonstration sign-in. No real accounts or passwords.</p>
    <div className="grid grid-cols-2 gap-2">{(Object.keys(roles) as Role[]).map((r) => <button type="button" key={r} aria-pressed={r === role} className={`btn ${r === role ? "" : "ghost"}`} onClick={() => setRole(r)}>{r}</button>)}</div>
    {role === "Student" && <label className="block text-sm">Class<input className="field mt-1" readOnly value="SS2" /></label>}
    <label className="block text-sm">{role === "Student" || role === "Teacher" ? "School ID" : "Email"}<input className="field mt-1" readOnly value={roles[role].login} /></label>
    <label className="block text-sm">Password<input key={role} type="password" className="field mt-1" defaultValue="demo1234" required /></label>
    <button className="btn w-full">Sign in as {role}</button></form></main>;
  return <MotionConfig reducedMotion="user"><div className="min-h-screen bg-mist/50 md:grid md:grid-cols-[15rem_1fr]">
    <aside className={`p-4 ${role === "Administrator" ? "bg-deep text-white" : "bg-white"}`}><p className="font-extrabold">PRIME TORCH</p><button className="mt-2 underline md:hidden" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? "Close menu" : "Menu"}</button><nav className={`${menu ? "flex" : "hidden"} mt-4 flex-col gap-1 md:flex`}>{roles[role].nav.split("|").map((n) => <button key={n} onClick={() => { setView(n); setMenu(false); }} className={`whitespace-nowrap rounded-md px-3 py-2 text-left text-sm ${view === n ? "bg-rich text-white" : ""}`}>{n}</button>)}<button className="px-3 py-2 text-left text-sm underline" onClick={() => { setSignedIn(false); setView("Dashboard"); }}>Switch account</button></nav></aside>
    <motion.main key={role + view + kid} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-w-0 space-y-4 p-4 md:p-8">
      <div className="flex flex-wrap justify-between gap-3"><div><h1 className="text-2xl font-bold">{view}</h1><p className="text-sm">{roles[role].who}. Demo data, First Term 2026/2027.</p></div>
        {role === "Parent" && <select aria-label="Child" className="field w-auto" value={kid} onChange={(e) => setKid(e.target.value)}>{Object.keys(kids).map((k) => <option key={k}>{k}</option>)}</select>}</div>
      {view === "Dashboard" && <><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats[role].map(([l, v]) => <div key={l} className="panel"><p className="text-sm">{l}</p><p className="mt-1 text-2xl font-bold text-deep">{role === "Parent" && l === "Upcoming exams" && kid.startsWith("Esther") ? "1" : v}</p></div>)}</div>
        <div className="panel h-72"><p className="font-bold">{role === "Teacher" || role === "Administrator" ? "Subject averages (sample)" : `Subject performance, attendance ${data.att}%`}</p><ResponsiveContainer width="100%" height="90%"><BarChart data={data.scores.map(([subject, score]) => ({ subject, score }))}><XAxis dataKey="subject" /><YAxis domain={[0, 100]} width={32} /><Tooltip /><Bar dataKey="score" fill="#5426A8" /></BarChart></ResponsiveContainer></div></>}
      {view === "Examination" && <Exam />}
      {view === "Results" && <><Table key={kid} id={`results:${kid}`} cols={["Subject", "Score", "Grade"]} initial={results} /><button className="btn" onClick={() => window.print()}>Print report card</button></>}
      {modules[view] && (() => { const m = modules[view]; const child = role === "Parent" ? kid.split(" ")[0] : role === "Student" ? "Daniel" : ""; const personal = ["Attendance Records", "Teacher Feedback"].includes(view) && child; return <Table key={role + view + kid} id={personal ? `${view}:${child}` : view} cols={m.cols} initial={personal ? m.rows.filter((r) => r[0].startsWith(child)) : m.rows} add={m.by?.includes(role) ? m.add : undefined} edit={m.edit?.includes(role)} />; })()}
      {view === "Students" && <Table id="students" cols={["Student ID", "Name", "Class", "Parent"]} add="Register student" edit initial={[["PT/2027/0042", "Daniel Adeyemi", "SS2", "Mr. Adeyemi"], ["PT/2027/0043", "Esther Adeyemi", "Primary 5", "Mr. Adeyemi"], ["PT/2027/0044", "Tolu Bello", "JSS1", "Mrs. Bello"]]} />}
      {view === "Create Examination" && <><label className="panel block text-sm">Duration in minutes<input type="number" min={1} max={180} className="field mt-1" value={minutes} onChange={(e) => setMinutes(Math.max(1, Number(e.target.value)))} /></label><Table id="questions" cols={["Subject", "Question", "A", "B", "C", "D", "Marks", "Class", "Date"]} add="Add question" edit initial={[]} /></>}
      {view === "My Children" && <div className="grid gap-3 md:grid-cols-2">{Object.keys(kids).map((k) => <button key={k} className="panel text-left" aria-pressed={k === kid} onClick={() => setKid(k)}><b>{k}</b><p>Attendance {kids[k].att}%</p></button>)}</div>}
      {view === "Website Content" && <Editor />}
      {view === "News" && <Table id="news" cols={["Title", "Story"]} add="Publish news" edit initial={[]} />}
      {view === "Audit Logs" && <div className="panel space-y-2 text-sm">{audit.length ? audit.map((a, i) => <p key={i}>{a[0]}: {a[1]}</p>) : <p>No activity recorded yet.</p>}</div>}
      {view === "Reports" && <div className="panel h-72"><ResponsiveContainer><BarChart data={[["Mon", 94], ["Tue", 92], ["Wed", 95], ["Thu", 91], ["Fri", 89]].map(([day, rate]) => ({ day, rate }))}><XAxis dataKey="day" /><YAxis domain={[0, 100]} /><Tooltip /><Bar dataKey="rate" name="Attendance %" fill="#7546C8" /></BarChart></ResponsiveContainer></div>}
    </motion.main></div></MotionConfig>;
}
