import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/site";
import Link from "next/link";
import { News, Gallery, AdmissionNote } from "@/components/content";
import { heroImage } from "@/lib/photo";
import Apply from "@/components/apply";
import { pages } from "@/lib/pages";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  const [title, intro, blocks] = page;
  return <><Header />
    <div className="px-5 py-24 text-white" style={heroImage("linear-gradient(90deg,rgba(33,11,74,.94),rgba(84,38,168,.6))")}><div className="mx-auto max-w-6xl"><h1 className="serif text-5xl">{title}</h1><p className="mt-3 text-lg">{intro}</p></div></div>
    <main className="mx-auto max-w-6xl px-5 py-14">{slug === "news" && <News />}{slug === "gallery" && <Gallery />}{["about", "academics"].includes(slug) && <nav className="flex flex-wrap gap-3">{(slug === "about" ? ["mission", "leadership", "gallery"] : ["nursery", "primary", "junior-secondary", "senior-secondary"]).map((s) => <Link key={s} className="btn ghost" href={`/${s}`}>{pages[s][0]}</Link>)}</nav>}{slug === "admissions" ? <><AdmissionNote /><Apply /></> : blocks.map(([h, t]) => <section key={h} className="grid gap-2 border-b border-deep/10 py-7 md:grid-cols-3"><h2 className="text-xl font-bold text-deep">{h}</h2><p className="leading-7 md:col-span-2">{t}</p></section>)}</main>
    <Footer /></>;
}
