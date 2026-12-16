"use client";
import { useState } from "react";
const fields = ["Applicant full name", "Date of birth", "Parent or guardian name", "Gender", "Home address", "Relationship to applicant", "Phone number", "Email address", "Previous school"];
export default function Apply() {
  const [ref, setRef] = useState("");
  if (ref) return <div className="panel" role="status"><h2 className="text-xl font-bold text-deep">Application received</h2><p className="mt-2">Demo reference {ref}. Nothing was sent or stored.</p><button className="btn ghost mt-4" onClick={() => setRef("")}>Start another</button></div>;
  return <form className="panel grid gap-4 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setRef(`PT-APP-${Date.now().toString().slice(-5)}`); }}>
    {fields.map((f) => <label key={f} className="text-sm font-medium">{f}<input required className="field mt-1" type={f.startsWith("Date") ? "date" : f.startsWith("Email") ? "email" : "text"} /></label>)}
    <label className="text-sm font-medium">Desired class<select className="field mt-1">{["Nursery 1", "Primary 1", "Primary 5", "JSS1", "SS1"].map((c) => <option key={c}>{c}</option>)}</select></label>
    <label className="text-sm font-medium">Birth certificate or last report<input type="file" className="field mt-1" /></label>
    <button className="btn md:col-span-2">Submit application</button>
  </form>;
}
