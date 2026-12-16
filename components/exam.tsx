"use client";
import { useEffect, useState } from "react";
import { useStored } from "@/lib/store";
const bank: [string, string, string[]][] = [["Mathematics", "Solve 3x + 5 = 20.", ["3", "5", "8", "15"]], ["Mathematics", "What is 15% of 200?", ["15", "20", "30", "35"]], ["English", "Choose the synonym of “rapid”.", ["slow", "swift", "late", "calm"]], ["English", "She ___ to school daily.", ["go", "goes", "going", "gone"]], ["Physics", "What is the SI unit of force?", ["joule", "watt", "newton", "pascal"]], ["Physics", "Speed is distance divided by", ["mass", "time", "force", "area"]]];
export default function Exam() {
  const [custom] = useStored<string[][]>("questions", []);
  const [mins] = useStored("minutes", 10);
  const [qs, setQs] = useState<typeof bank>([]);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [marked, setMarked] = useState<number[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [confirm, setConfirm] = useState(false);
  const [done, setDone] = useState(false);
  const live = qs.length > 0 && !done;
  useEffect(() => {
    if (!live) return;
    const end = Date.now() + mins * 60000;
    const t = setInterval(() => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(s); if (!s) setDone(true); }, 500);
    const hide = () => { if (document.hidden) setLog((l) => [...l, `Tab switched at ${new Date().toLocaleTimeString()}`]); };
    document.addEventListener("visibilitychange", hide);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", hide); };
  }, [live]);
  if (done) return <div className="panel" role="status"><h2 className="text-xl font-bold">Examination submitted</h2><p>You answered {Object.keys(ans).length} of {qs.length} questions. {log.length} tab switches were logged.</p></div>;
  if (!qs.length) return <div className="panel"><h2 className="text-xl font-bold">Mock examination</h2><p className="my-3">{bank.length + custom.length} questions, {mins} minutes. Questions are shuffled. Leaving the tab is logged; this cannot fully prevent cheating. The paper submits when time ends.</p><button className="btn" onClick={() => { setLeft(mins * 60); setQs([...bank, ...custom.map((c): [string, string, string[]] => [c[0], c[1], c.slice(2, 6)])].sort(() => Math.random() - 0.5)); }}>Start examination</button></div>;
  const [subject, q, opts] = qs[i];
  return <div className="grid gap-4 lg:grid-cols-[1fr_16rem]"><div className="panel">
    <div className="flex justify-between text-sm font-semibold text-deep"><span>{subject}, question {i + 1} of {qs.length}</span><span role="timer" className="rounded-lg bg-ink px-4 py-2 font-mono text-xl text-white">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</span></div>
    <progress className="mt-2 w-full accent-deep" value={Object.keys(ans).length} max={qs.length} />
    <fieldset className="mt-4"><legend className="text-lg font-bold">{q}</legend>{opts.map((o, x) => <label key={o} className="mt-3 flex gap-3 rounded-md border border-deep/15 p-3 cursor-pointer items-center transition hover:border-deep has-checked:border-deep has-checked:bg-mist"><input type="radio" name="o" checked={ans[i] === o} onChange={() => setAns({ ...ans, [i]: o })} className="sr-only peer" /><span className="grid size-8 shrink-0 place-items-center rounded-full bg-mist font-bold text-deep peer-checked:bg-deep peer-checked:text-white peer-focus-visible:ring-2">{"ABCD"[x]}</span>{o}</label>)}</fieldset>
    <p className="mt-2 text-xs" aria-live="polite">{ans[i] ? "Answer saved (simulated)" : "Not answered"}</p>
    <div className="mt-4 flex flex-wrap gap-2"><button className="btn ghost" disabled={!i} onClick={() => setI(i - 1)}>Previous</button><button className="btn ghost" disabled={i === qs.length - 1} onClick={() => setI(i + 1)}>Next</button><button className="btn ghost" onClick={() => setMarked(marked.includes(i) ? marked.filter((m) => m !== i) : [...marked, i])}>{marked.includes(i) ? "Unmark" : "Mark for review"}</button><button className="btn" onClick={() => confirm ? setDone(true) : setConfirm(true)}>{confirm ? "Confirm submission" : "Submit"}</button></div></div>
    <aside className="panel"><div className="grid grid-cols-6 gap-2 lg:grid-cols-3">{qs.map((_, n) => <button key={n} onClick={() => setI(n)} className={`rounded-md border p-2 text-sm ${marked.includes(n) ? "border-amber-500 bg-amber-100" : ans[n] ? "bg-deep text-white" : ""} ${n === i ? "ring-2 ring-rich" : ""}`}>{n + 1}</button>)}</div><p className="mt-3 text-xs">Purple is answered, amber is marked.</p><h3 className="mt-4 font-bold">Activity log</h3>{log.length ? log.map((l) => <p key={l} className="text-xs">{l}</p>) : <p className="text-xs">No activity flagged.</p>}</aside>
  </div>;
}
