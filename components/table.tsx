"use client";
import { useState } from "react";
import { log, useStored } from "@/lib/store";
export default function Table({ id, cols, initial, add, edit }: { id: string; cols: string[]; initial: string[][]; add?: string; edit?: boolean }) {
  const [rows, setRows] = useStored(id, initial);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [form, setForm] = useState<number | null>(null);
  const found = rows.map((r, n) => ({ r, n })).filter(({ r }) => r.join(" ").toLowerCase().includes(q.toLowerCase()));
  const pageCount = Math.max(1, Math.ceil(found.length / 6));
  return <div className="panel">
    <div className="flex flex-wrap gap-2"><input className="field max-w-xs" placeholder="Search or filter" aria-label="Search" value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} />{add && <button className="btn" onClick={() => setForm(-1)}>{add}</button>}</div>
    <div className="overflow-x-auto"><table className="mt-4 w-full whitespace-nowrap text-left text-sm"><thead className="bg-mist"><tr>{cols.map((c) => <th key={c} className="p-3">{c}</th>)}{edit && <th />}</tr></thead>
      <tbody>{found.slice(page * 6, page * 6 + 6).map(({ r, n }) => <tr key={n} className="border-b border-deep/10">{cols.map((c, i) => <td key={c} className="p-3">{r[i]}</td>)}{edit && <td><button className="font-semibold text-deep" onClick={() => setForm(n)}>Edit</button></td>}</tr>)}</tbody></table></div>
    {!found.length && <p className="p-4">Nothing here yet. Clear the search or add a record.</p>}
    <div className="mt-3 flex items-center gap-4 text-sm"><button disabled={!page} className="disabled:opacity-40" onClick={() => setPage(page - 1)}>Previous</button>Page {page + 1} of {pageCount}<button disabled={page + 1 >= pageCount} className="disabled:opacity-40" onClick={() => setPage(page + 1)}>Next</button></div>
    {form !== null && <div className="fixed inset-0 z-40 grid place-items-center bg-ink/40 p-4" role="dialog" aria-modal="true"><form className="panel max-h-full w-full max-w-md space-y-3 overflow-y-auto" onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); const row = cols.map((c) => String(d.get(c))); setRows(form < 0 ? [row, ...rows] : rows.map((r, n) => (n === form ? row : r))); log(form < 0 ? `Added to ${id}: ${row.join(", ")}` : `Changed ${id}: ${rows[form].join(", ")} to ${row.join(", ")}`); setForm(null); setPage(0); }}>
      {cols.map((c, i) => <label key={c} className="block text-sm">{c}<input name={c} required className="field mt-1" defaultValue={form >= 0 ? rows[form][i] : c === "Student ID" ? `PT/2027/${String(43 + rows.length).padStart(4, "0")}` : ""} /></label>)}
      <button className="btn">Save</button> <button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancel</button></form></div>}
  </div>;
}
