"use client";
import { useState } from "react";
import { log, save, useStored } from "@/lib/store";
export const Headline = () => <>{useStored("headline", "Light the way to a lifetime of learning.")[0]}</>;
export function News() {
  const [news] = useStored<string[][]>("news", []);
  return <>{news.map((n, i) => <p key={i} className="border-b border-deep/10 py-4"><b className="text-deep">{n[0]}</b> {n[1]}</p>)}</>;
}
export function Gallery() {
  const [images] = useStored<string[]>("gallery", []);
  return images.length ? <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{images.map((s, i) => <img key={i} src={s} alt={`School gallery ${i + 1}`} className="aspect-square w-full object-cover" />)}</div> : <p>No photographs have been added yet.</p>;
}
export function AdmissionNote() {
  return <p className="mb-6 rounded-md bg-mist p-4">{useStored("admission", "Applications for 2027/2028 are open.")[0]}</p>;
}
export function Editor() {
  const [headline, setHeadline] = useStored("headline", "Light the way to a lifetime of learning.");
  const [note, setNote] = useStored("admission", "Applications for 2027/2028 are open.");
  const [images, setImages] = useStored<string[]>("gallery", []);
  const [error, setError] = useState("");
  return <div className="panel space-y-4">
    <label className="block text-sm">Homepage headline<input className="field mt-1" value={headline} onChange={(e) => setHeadline(e.target.value)} /></label>
    <label className="block text-sm">Admission notice<input className="field mt-1" value={note} onChange={(e) => setNote(e.target.value)} /></label>
    <label className="block text-sm">Gallery image (under 500 KB)<input type="file" accept="image/*" className="field mt-1" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; if (f.size > 500000) return setError("Choose an image under 500 KB."); const r = new FileReader(); r.onload = () => { if (setImages([...images, String(r.result)])) { setError(""); log("Added gallery image"); } else setError("Browser storage is full."); }; r.readAsDataURL(f); }} /></label>
    <p role="alert" className="text-sm text-red-700">{error}</p><p className="text-sm">{images.length} gallery images. Changes show on the website in this browser.</p>
    <button className="btn ghost" onClick={() => { save("gallery", []); log("Cleared gallery"); }}>Clear gallery</button>
  </div>;
}
