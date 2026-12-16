import Link from "next/link";
import { ArrowRight, Award, BookOpen, Blocks, FlaskConical, GraduationCap, Music, ShieldCheck, Trophy, Lightbulb, Users } from "lucide-react";
import { Header, Footer } from "@/components/site";
import { heroImage } from "@/lib/photo";
import { Headline } from "@/components/content";
const pillars = [[Award, "Academic excellence", "Clear goals and regular feedback"], [ShieldCheck, "Safe and caring", "Every child is known"], [Lightbulb, "Curious minds", "Science, arts and technology"], [Users, "Character", "Respect and responsibility"]] as const;
const stages = [{ n: "Nursery", h: "/nursery", a: "Ages 2 to 5", t: "Gentle routines, play and early language.", I: Blocks, c: "bg-mist" }, { n: "Primary", h: "/primary", a: "Ages 6 to 11", t: "Confident reading, numeracy and discovery.", I: BookOpen, c: "bg-rich text-white" }, { n: "Secondary", h: "/senior-secondary", a: "Ages 12 to 17", t: "Depth, discipline and examination readiness.", I: GraduationCap, c: "bg-deep text-white" }];
const life = [[FlaskConical, "Laboratories and ICT", "Hands-on science and computing."], [Trophy, "Sports and achievement", "Athletics, football and quiz teams."], [Music, "Arts and clubs", "Music, debate, press and coding."]] as const;
const news = [["11 Jan", "Second term resumes"], ["22 Jan", "Inter-house sports"], ["12 Feb", "Science exhibition"]];
const quotes = [["Mrs. Bello", "My daughter now looks forward to school every morning."], ["Mr. Okafor", "The teacher feedback helps us support study at home."], ["Mrs. Lawal", "Warm staff and clear communication."]];
export default function Home() {
  return <><Header /><main>
    <section className="relative flex min-h-[100svh] flex-col justify-end text-white" style={heroImage("linear-gradient(0deg,rgba(33,11,74,.96) 0%,rgba(33,11,74,.15) 45%),linear-gradient(90deg,rgba(33,11,74,.94) 20%,rgba(84,38,168,.2) 75%)")}>
      <div className="rise mx-auto w-full max-w-6xl px-5 pb-8 pt-32">
        <p className="flex items-center gap-3 text-sm text-mist"><span className="h-0.5 w-10 bg-[#c9aef7]" />A brighter start for every child</p>
        <h1 className="serif mt-4 max-w-2xl text-5xl leading-[1.02] md:text-7xl"><Headline /></h1>
        <p className="mt-5 max-w-lg text-lg leading-8 text-mist">Nurturing confident learners through academic excellence, good character and careful teaching.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/admissions" className="btn ghost">Apply for admission <ArrowRight className="size-4" /></Link><Link href="/about" className="btn border border-white/60 !bg-white/10 backdrop-blur">Explore our school <ArrowRight className="size-4" /></Link></div>
        <div className="mt-12 grid grid-cols-2 gap-5 rounded-2xl border border-white/20 border-b-[#c9aef7] bg-[#210b4a]/60 p-5 backdrop-blur-md lg:grid-cols-4">{pillars.map(([I, h, t]) => <div key={h} className="flex flex-col gap-3 sm:flex-row sm:items-center"><span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#c9aef7] text-[#c9aef7]"><I className="size-5" /></span><div><h2 className="text-sm font-bold">{h}</h2><p className="text-xs text-mist">{t}</p></div></div>)}</div>
      </div></section>
    <section className="mx-auto max-w-6xl px-5 py-20"><h2 className="serif text-4xl">One school, three stages</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{stages.map(({ n, h, a, t, I, c }) => <Link key={n} href={h} className={`group flex min-h-72 flex-col justify-end rounded-2xl p-7 transition hover:-translate-y-2 hover:shadow-xl ${c}`}><I className="mb-auto size-12" strokeWidth={1.25} /><h3 className="serif text-3xl">{n}</h3><p className="text-sm opacity-80">{a}</p><p className="mt-3">{t}</p><ArrowRight className="mt-4 transition group-hover:translate-x-2" /></Link>)}</div></section>
    <section className="bg-mist px-5 py-20"><div className="mx-auto max-w-6xl"><h2 className="serif text-4xl">Life beyond the classroom</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{life.map(([I, h, t]) => <Link href="/school-life" key={h} className="rounded-xl bg-white p-6 transition hover:shadow-lg"><I className="size-8 text-rich" /><h3 className="mt-4 font-bold">{h}</h3><p className="mt-1">{t}</p></Link>)}</div></div></section>
    <blockquote className="mx-auto max-w-3xl px-5 py-20 text-center"><p className="serif text-3xl leading-snug text-deep">“We want every child to leave us able to think clearly, act kindly and keep learning.”</p><footer className="mt-4">The Principal’s welcome (sample)</footer></blockquote>
    <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 md:grid-cols-2"><div><h2 className="serif text-3xl">News and events</h2>{news.map(([d, t]) => <Link href="/news" key={t} className="mt-3 flex items-center gap-4 border-b border-deep/10 pb-3"><span className="w-20 rounded-lg bg-deep py-3 text-center text-sm font-bold text-white">{d}</span>{t}</Link>)}</div>
      <div><h2 className="serif text-3xl">From parents (sample)</h2>{quotes.map(([n, q]) => <figure key={n} className="mt-3 rounded-xl border border-deep/10 p-4"><p>“{q}”</p><figcaption className="mt-1 text-sm font-bold text-deep">{n}</figcaption></figure>)}</div></section>
    <section className="bg-deep px-5 py-16 text-center text-white"><h2 className="serif text-4xl">Admissions are open for 2027/2028</h2><Link href="/admissions" className="btn ghost mt-6">Apply for admission</Link></section>
  </main><Footer /></>;
}
