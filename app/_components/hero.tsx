import Image from "next/image";
import cutout from "@/public/images/ibnu-cutout.webp";
import { profile } from "../data";

export function Hero() {
  return (
    <section className="hero panel-brick rings mx-3 rounded-[2rem] text-white sm:mx-5">
      <div className="hero-grid mx-auto max-w-[80rem] px-5 pt-10 sm:px-10 sm:pt-14">
        <div className="hero-text">
          <p className="hero-step font-medium">
            {profile.role} di {profile.location}
          </p>
          <h1 className="hero-step hero-name display mt-4">
            <span className="block">Ibnu</span> <span className="block">Nurdiyansa</span>
          </h1>
          <p className="hero-step mt-6 max-w-md text-lg leading-relaxed text-pretty sm:text-xl">
            Saya membuat sistem informasi berbasis web, dari database sampai antarmukanya.
          </p>
          <div className="hero-step mt-8 flex flex-wrap gap-3">
            <a href="#proyek" className="btn btn-solid">
              Lihat proyek
            </a>
            <a href="#kontak" className="btn btn-glass">
              Hubungi saya
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <div aria-hidden="true" className="hero-arch" />
          <Image
            src={cutout}
            alt="Potret Ibnu Nurdiyansa mengenakan jas biru dan dasi hitam"
            sizes="(min-width: 640px) 480px, 90vw"
            preload
            className="hero-portrait"
          />
          <p className="hero-card hero-card-left">
            <strong>S.Kom, Teknik Informatika</strong>
            Universitas Pamulang, 2026
          </p>
          <p className="hero-card hero-card-right">
            <strong>Junior Web Developer</strong>
            Sertifikat BNSP, 2025
          </p>
        </div>
      </div>
    </section>
  );
}
