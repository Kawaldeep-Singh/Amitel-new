import { ArrowRight, Building2, Cable, Globe, Server } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DELIVERY, journeyCopy, RESPONSE_TIME } from "@/data/home";

const stationIcons = [Building2, Cable, Server, Globe];

export function DataJourney() {
  return (
    <section id="journey" className="bg-amitel-bg py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader eyebrow={journeyCopy.eyebrow} title={journeyCopy.title} />

        <div className="relative mt-10 space-y-6 before:absolute before:inset-y-8 before:left-2 before:w-0.5 before:bg-amitel-red/25 sm:mt-12 md:space-y-8 md:before:left-1/2 md:before:-translate-x-1/2">
          {journeyCopy.stations.map((station, index) => {
            const imageColumn = index % 2 === 0 ? "md:col-start-1" : "md:col-start-3";
            const textColumn = index % 2 === 0 ? "md:col-start-3" : "md:col-start-1";
            const StationIcon = stationIcons[index];

            return (
              <article
                key={station.title}
                className="relative ml-8 grid min-w-0 gap-5 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm md:ml-0 md:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] md:items-stretch md:gap-0 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none"
              >
                <span aria-hidden="true" className="absolute -left-[41px] top-6 z-10 flex size-9 items-center justify-center rounded-full border-4 border-white bg-amitel-red text-white shadow-md shadow-amitel-red/20 md:left-1/2 md:top-1/2 md:size-11 md:-translate-x-1/2 md:-translate-y-1/2">
                  <StationIcon size={16} strokeWidth={2.25} className="md:hidden" />
                  <StationIcon size={18} strokeWidth={2.25} className="hidden md:block" />
                </span>

                <ImageOrPlaceholder
                  src={station.image}
                  alt={station.alt}
                  className={`h-52 min-w-0 rounded-2xl md:row-start-1 md:h-72 md:rounded-3xl md:shadow-sm ${imageColumn}`}
                  imageClassName="transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 767px) 80vw, 42vw"
                />

                <div className={`min-w-0 px-1 pb-2 md:row-start-1 md:flex md:h-72 md:flex-col md:justify-center md:rounded-3xl md:border md:border-slate-200/80 md:bg-white md:px-10 md:py-8 md:shadow-sm ${textColumn}`}>
                  <span className="font-mono text-xs font-bold tracking-wider text-amitel-red">0{index + 1} / 04</span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-amitel-ink sm:text-2xl">{station.title}</h3>
                  <p className="mt-3 max-w-md whitespace-pre-line text-sm leading-7 text-slate-600">{station.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 sm:mt-12 md:items-center md:text-center">
          <Button href="#feasibility">{journeyCopy.cta}<ArrowRight size={16} aria-hidden="true" /></Button>
          <p className="text-xs font-medium text-slate-500">{journeyCopy.feasibilityTiming} {RESPONSE_TIME}, {journeyCopy.installationTiming} {DELIVERY}</p>
        </div>
      </Container>
    </section>
  );
}
