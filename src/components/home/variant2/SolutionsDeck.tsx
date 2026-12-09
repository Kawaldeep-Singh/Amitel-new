import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { solutionCopy, solutions } from "@/data/home";
import { routes } from "@/lib/routes";

function IsoGlyph() {
  return <svg viewBox="0 0 48 48" className="size-8" fill="none" aria-hidden="true">
    <path d="m24 4 18 10-18 10L6 14 24 4Z" fill="#ff4b55" />
    <path d="M6 14 24 24v19L6 33V14Z" fill="#e51924" />
    <path d="M42 14 24 24v19l18-10V14Z" fill="#b3121b" />
    <path d="m6 24 18 10 18-10" stroke="white" strokeOpacity=".7" />
  </svg>;
}

export function SolutionsDeck() {
  return <section id="solutions" className="bg-blueprint py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader eyebrow={solutionCopy.sectionEyebrow} title={solutionCopy.sectionTitle} action={<Link href={routes.ill} className="inline-flex items-center gap-2 text-sm font-semibold text-amitel-red hover:underline">View all solutions<ArrowUpRight size={16}/></Link>} />
      <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:mt-12 sm:grid-cols-12">
        {solutions.map((solution, index) => <TiltCard key={solution.number} className={`min-w-0 border border-slate-200 bg-white sm:col-span-6 ${index < 3 ? "lg:col-span-4" : "lg:col-span-6"}`}>
          <Link href={solution.href} className="group flex h-full flex-col overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amitel-red">
            <div className="relative">
              <ImageOrPlaceholder src={solution.image} alt={solution.alt} className={index < 3 ? "h-52" : "h-60"} imageClassName="transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw" />
              <span className="absolute -bottom-6 left-5 grid size-14 place-items-center rounded-xl border border-slate-200 bg-white shadow-lg [transform:translateZ(40px)]"><IsoGlyph /></span>
            </div>
            <div className="flex flex-1 flex-col p-6 pt-9">
              <span className="font-mono text-xs font-bold text-amitel-red">{solution.number} / 05</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-amitel-navy">{solution.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{solution.description}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-amitel-red">{solutionCopy.explore}<ArrowUpRight size={16}/></span>
            </div>
          </Link>
        </TiltCard>)}
      </div>
    </Container>
  </section>;
}
