import Link from "next/link";
import { BookOpen, Blocks, GraduationCap, Flame } from "lucide-react";
import { Headline } from "@/components/content";
import { Header, Footer } from "@/components/site";
const stages = [{ n: "Nursery", a: "Ages 2 to 5", t: "Gentle routines, play and early language.", I: Blocks }, { n: "Primary", a: "Ages 6 to 11", t: "Confident reading, numeracy and discovery.", I: BookOpen }, { n: "Secondary", a: "Ages 12 to 17", t: "Depth, discipline and examination readiness.", I: GraduationCap }];
const bands: [string, [string, string][]][] = [
  ["Why families choose Prime Torch", [["Attentive teaching", "Teachers follow each learner's progress and share it with parents."], ["Academic standards", "Regular assessment, feedback and revision support."], ["Character", "Respect, responsibility and service in daily school life."]]],
  ["Life at school", [["Facilities", "Library, laboratories, ICT room and safe play areas."], ["Activities", "Debate, coding, music, football and athletics."], ["Achievements", "Sample highlight: regional science quiz finalists."]]],
  ["News and upcoming events", [["Second term resumes", "11 January 2027"], ["Inter-house sports", "22 January 2027"], ["Science exhibition", "12 February 2027"]]],
  ["From our parents (sample)", [["Mrs. Bello", "My daughter now looks forward to school every morning."], ["Mr. Okafor", "The teacher feedback helps us support study at home."], ["Mrs. Lawal", "Warm staff and clear communication."]]],
];
export default function Home() {
  return <><Header /><main>
    <section className="bg-deep text-white"><div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[3fr_2fr]">
      <div><h1 className="text-4xl font-extrabold leading-tight md:text-6xl"><Headline /></h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-mist">Prime Torch is a Nursery, Primary and Secondary school where careful teaching and good character grow together.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/admissions" className="btn ghost">Apply for admission</Link><Link href="/about" className="btn ring-1 ring-white/50">Explore our school</Link></div></div>
      <div className="grid aspect-[4/5] place-items-center rounded-t-full bg-rich" aria-hidden><Flame className="size-40" strokeWidth={1} /></div>
    </div></section>
    <section className="mx-auto max-w-6xl px-5 py-16"><h2 className="text-3xl font-bold">One school, three stages</h2>
      <div className="mt-8 grid md:grid-cols-3">{stages.map(({ n, a, t, I }) => <Link href="/academics" key={n} className="border-t-4 border-deep p-6 hover:bg-mist"><I className="text-deep" /><h3 className="mt-4 text-xl font-bold">{n}</h3><p className="text-sm text-rich">{a}</p><p className="mt-2">{t}</p></Link>)}</div></section>
    <section className="bg-mist px-5 py-16"><blockquote className="mx-auto max-w-3xl text-center"><p className="text-2xl font-semibold leading-10">“We want every child to leave us able to think clearly, act kindly and keep learning.”</p><footer className="mt-4 text-deep">The Principal’s welcome (sample)</footer></blockquote></section>
    {bands.map(([h, items]) => <section key={h} className="mx-auto max-w-6xl px-5 py-12"><h2 className="text-2xl font-bold">{h}</h2><div className="mt-6 grid gap-6 md:grid-cols-3">{items.map(([a, b]) => <div key={a} className="border-l-2 border-rich pl-4"><h3 className="font-bold text-deep">{a}</h3><p className="mt-1 leading-7">{b}</p></div>)}</div></section>)}
    <section className="mx-auto my-12 max-w-6xl bg-deep px-8 py-12 text-white"><h2 className="text-3xl font-bold">Admissions are open for 2027/2028</h2><Link href="/admissions" className="btn ghost mt-6">Apply for admission</Link></section>
  </main><Footer /></>;
}
