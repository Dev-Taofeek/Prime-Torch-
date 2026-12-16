"use client";
import { useState } from "react";
export default function Table({ cols, initial, add, action }: { cols: string[]; initial: string[][]; add?: string; action?: [string, string] }) {
  const [rows, setRows] = useState(initial);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const found = rows.filter((r) => r.join(" ").toLowerCase().includes(q.toLowerCase()));
  const pageCount = Math.max(1, Math.ceil(found.length / 5));
  return <div className="panel">
    <div className="flex flex-wrap gap-2"><input className="field max-w-xs" placeholder="Search" aria-label="Search" value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} />{add && <button className="btn" onClick={() => setOpen(true)}>{add}</button>}</div>
    <div className="overflow-x-auto"><table className="mt-4 w-full whitespace-nowrap text-left text-sm"><thead className="bg-mist"><tr>{cols.map((c) => <th key={c} className="p-3">{c}</th>)}{action && <th />}</tr></thead>
      <tbody>{found.slice(page * 5, page * 5 + 5).map((r) => <tr key={r[0]} className="border-b border-deep/10">{r.map((v, n) => <td key={n} className="p-3">{v}</td>)}{action && <td><button className="font-semibold text-deep disabled:opacity-40" disabled={r[r.length - 1] === action[1]} onClick={() => setRows(rows.map((x) => x === r ? [...x.slice(0, -1), action[1]] : x))}>{action[0]}</button></td>}</tr>)}</tbody></table></div>
    {!found.length && <p className="p-4">No matching records. Try another search.</p>}
    <div className="mt-3 flex items-center gap-4 text-sm"><button disabled={!page} className="disabled:opacity-40" onClick={() => setPage(page - 1)}>Previous</button>Page {page + 1} of {pageCount}<button disabled={page + 1 >= pageCount} className="disabled:opacity-40" onClick={() => setPage(page + 1)}>Next</button></div>
    {open && <div className="fixed inset-0 z-30 grid place-items-center bg-ink/40 p-4" role="dialog" aria-modal="true" aria-label={add}><form className="panel max-h-full w-full max-w-md space-y-3 overflow-y-auto" onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); setRows([cols.map((c) => String(d.get(c))), ...rows]); setOpen(false); setPage(0); setQ(""); }}>
      <h2 className="font-bold">{add}</h2>{cols.map((c, n) => <label key={c} className="block text-sm">{c}<input name={c} required className="field mt-1" defaultValue={n === 0 && c === "Student ID" ? `PT/2027/${String(43 + rows.length).padStart(4, "0")}` : ""} /></label>)}
      <button className="btn">Save</button> <button type="button" className="btn ghost" onClick={() => setOpen(false)}>Cancel</button></form></div>}
  </div>;
}
