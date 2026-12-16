"use client";
import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Logo } from "@/components/site";
import Exam from "@/components/exam";
import Table from "@/components/table";
const roles = {
  Student: { who: "Daniel Adeyemi, SS2", login: "PT/2027/0042", nav: ["Dashboard", "Examination", "Results", "Announcements"] },
  Teacher: { who: "Mrs. Grace Williams", login: "PT/STAFF/015", nav: ["Dashboard", "Assignments", "Submissions", "Announcements"] },
  Parent: { who: "Mr. Adeyemi", login: "parent@example.com", nav: ["Dashboard", "Results", "Attendance", "Announcements"] },
  Administrator: { who: "Super Administrator", login: "admin@example.com", nav: ["Dashboard", "Students", "Results approval", "Attendance", "Announcements"] },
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
  return <div className="panel"><button className="btn" disabled={rows.length > next.length} onClick={() => setRows([...rows, next[rows.length - 1]])}>Simulate next scan</button>{[...rows].reverse().map((r) => <p key={r} className={`mt-2 border-l-4 p-2 ${r.includes("failed") ? "border-red-600" : r.includes("pending") || r.includes("late") ? "border-amber-500" : "border-green-600"}`}>{r}</p>)}</div>;
}
export default function Portal() {
  const [role, setRole] = useState<Role>("Student");
  const [signedIn, setSignedIn] = useState(false);
  const [view, setView] = useState("Dashboard");
  const [kid, setKid] = useState(Object.keys(kids)[0]);
  const data = kids[role === "Parent" ? kid : Object.keys(kids)[0]];
  const results = data.scores.map(([s, n]) => [s, `${n}%`, n >= 80 ? "A" : "B"]);
  if (!signedIn) return <main className="grid min-h-screen place-items-center bg-mist p-4"><form className="panel w-full max-w-md space-y-4" onSubmit={(e) => { e.preventDefault(); setSignedIn(true); }}>
    <Logo /><p className="text-sm">Demonstration sign-in. No real accounts or passwords.</p>
    <div className="grid grid-cols-2 gap-2">{(Object.keys(roles) as Role[]).map((r) => <button type="button" key={r} aria-pressed={r === role} className={`btn ${r === role ? "" : "ghost"}`} onClick={() => setRole(r)}>{r}</button>)}</div>
    {role === "Student" && <label className="block text-sm">Class<input className="field mt-1" readOnly value="SS2" /></label>}
    <label className="block text-sm">{role === "Student" || role === "Teacher" ? "School ID" : "Email"}<input className="field mt-1" readOnly value={roles[role].login} /></label>
    <label className="block text-sm">Password<input key={role} type="password" className="field mt-1" defaultValue="demo1234" required /></label>
    <button className="btn w-full">Sign in as {role}</button></form></main>;
  return <MotionConfig reducedMotion="user"><div className="min-h-screen bg-mist/50 md:grid md:grid-cols-[15rem_1fr]">
    <aside className={`p-4 ${role === "Administrator" ? "bg-deep text-white" : "bg-white"}`}><p className="font-extrabold">PRIME TORCH</p><nav className="mt-4 flex gap-1 overflow-x-auto md:flex-col">{roles[role].nav.map((n) => <button key={n} onClick={() => setView(n)} className={`whitespace-nowrap rounded-md px-3 py-2 text-left text-sm ${view === n ? "bg-rich text-white" : ""}`}>{n}</button>)}<button className="px-3 py-2 text-left text-sm underline" onClick={() => { setSignedIn(false); setView("Dashboard"); }}>Switch account</button></nav></aside>
    <motion.main key={role + view + kid} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-w-0 space-y-4 p-4 md:p-8">
      <div className="flex flex-wrap justify-between gap-3"><div><h1 className="text-2xl font-bold">{view}</h1><p className="text-sm">{roles[role].who}. Demo data, First Term 2026/2027.</p></div>
        {role === "Parent" && <select aria-label="Child" className="field w-auto" value={kid} onChange={(e) => setKid(e.target.value)}>{Object.keys(kids).map((k) => <option key={k}>{k}</option>)}</select>}</div>
      {view === "Dashboard" && <><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats[role].map(([l, v]) => <div key={l} className="panel"><p className="text-sm">{l}</p><p className="mt-1 text-2xl font-bold text-deep">{role === "Parent" && l === "Upcoming exams" && kid.startsWith("Esther") ? "1" : v}</p></div>)}</div>
        <div className="panel h-72"><p className="font-bold">{role === "Teacher" || role === "Administrator" ? "Subject averages (sample)" : `Subject performance, attendance ${data.att}%`}</p><ResponsiveContainer width="100%" height="90%"><BarChart data={data.scores.map(([subject, score]) => ({ subject, score }))}><XAxis dataKey="subject" /><YAxis domain={[0, 100]} width={32} /><Tooltip /><Bar dataKey="score" fill="#5426A8" /></BarChart></ResponsiveContainer></div></>}
      {view === "Examination" && <Exam />}
      {view === "Results" && <Table key={kid} cols={["Subject", "Score", "Grade"]} initial={results} />}
      {view === "Assignments" && <Table cols={["Title", "Class", "Due date"]} add="Create assignment" initial={[["Quadratic equations", "SS2", "15 Jan 2027"], ["Vectors", "SS3", "20 Jan 2027"]]} />}
      {view === "Submissions" && <Table cols={["Student", "Assignment", "Status"]} action={["Mark as graded", "Graded"]} initial={[["Daniel Adeyemi", "Quadratic equations", "Awaiting grade"], ["Ada Okafor", "Vectors", "Awaiting grade"]]} />}
      {view === "Students" && <Table cols={["Student ID", "Name", "Class", "Parent"]} add="Register student" initial={[["PT/2027/0042", "Daniel Adeyemi", "SS2", "Mr. Adeyemi"], ["PT/2027/0043", "Esther Adeyemi", "Primary 5", "Mr. Adeyemi"], ["PT/2027/0044", "Tolu Bello", "JSS1", "Mrs. Bello"], ["PT/2027/0045", "Ada Okafor", "SS1", "Mr. Okafor"], ["PT/2027/0046", "Musa Lawal", "Primary 2", "Mrs. Lawal"], ["PT/2027/0047", "Ife Ojo", "Nursery 2", "Mrs. Ojo"]]} />}
      {view === "Results approval" && <Table cols={["Class", "Subject", "Status"]} action={["Publish", "Published"]} initial={[["SS2", "Mathematics", "Pending"], ["SS1", "English", "Pending"], ["Primary 5", "Science", "Pending"]]} />}
      {view === "Attendance" && (role === "Administrator" ? <Feed /> : <Table key={kid} cols={["Date", "Morning", "Afternoon"]} initial={[["14 Dec", "Present 7:42", "Present"], ["11 Dec", kid.startsWith("Esther") ? "Present 7:50" : "Late 8:11", "Present"], ["10 Dec", "Present 7:38", "Present"]]} />)}
      {view === "Announcements" && <div className="panel space-y-3"><p>Second term resumes on 11 January 2027.</p><p>Mock examinations begin on 18 January 2027.</p></div>}
    </motion.main></div></MotionConfig>;
}
