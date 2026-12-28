import Image from "next/image";
import cutout from "@/public/images/ibnu-cutout.webp";
import { profile } from "../../data";
import { MotionSlot } from "../motion/motion-slot";

export function Hero() {
  return (
    <section className="mx-3 -mt-14 overflow-hidden rounded-[2rem] bg-coal text-white sm:mx-5">
      <div className="@container relative mx-auto grid max-w-6xl px-5 pt-28 sm:px-8 lg:min-h-[min(38rem,calc(100svh-7rem))] lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[1fr_auto] lg:pt-24">
        <div className="motion-safe:animate-enter lg:self-center lg:pb-6">
          <p className="flex items-center gap-2.5 text-sm font-medium sm:text-base">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-flame" />
            {profile.role} di {profile.location}
          </p>
          <p className="mt-4 max-w-md text-2xl leading-[1.12] font-semibold tracking-[-0.035em] text-balance text-white/55 sm:text-4xl">
            Saya membuat <span className="text-white">sistem informasi berbasis web</span>, dari database
            sampai antarmukanya.
          </p>
          <a
            href="#proyek"
            className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-coal transition hover:-translate-y-0.5 hover:bg-peach"
          >
            Lihat proyek
          </a>
        </div>

        <div className="relative mx-auto mt-8 w-full max-w-[19rem] sm:max-w-[27rem] self-end lg:mt-0 lg:-mb-10">
          <MotionSlot
            name="orbit"
            className="absolute! inset-x-0 top-1/2 aspect-square -translate-y-1/2 mask-b-from-70% mask-b-to-82% motion-safe:animate-enter"
          />
          <Image
            src={cutout}
            alt="Potret Ibnu Nurdiyansa mengenakan jas biru dan dasi hitam"
            sizes="(min-width: 640px) 480px, 85vw"
            preload
            className="relative mx-auto block h-auto w-[86%] mask-x-from-88% mask-x-to-100% mask-b-from-62% mask-b-to-96% motion-safe:animate-enter"
          />
          <a
            href="#kontak"
            className="absolute bottom-[34%] left-0 z-20 grid size-20 place-items-center rounded-full bg-brick text-center text-sm leading-tight font-semibold transition hover:scale-105 sm:size-24"
          >
            Hubungi
            <br />
            saya
          </a>
        </div>

        <h1 className="relative z-10 -mt-10 pointer-events-none text-[min(15.5cqw,6.5rem)] leading-[0.8] font-extrabold tracking-[-0.03em] uppercase font-stretch-75% lg:col-span-2 lg:mt-0 lg:text-[min(11cqw,7.5rem)] lg:leading-[0.76] lg:whitespace-nowrap">
          <span className="block lg:inline">Ibnu</span> <span className="block lg:inline">Nurdiyansa</span>
        </h1>
      </div>
    </section>
  );
}
