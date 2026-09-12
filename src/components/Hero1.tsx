import { ArrowUpRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const heroImage = "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780437298/BOVI-NO-STRINGS-ATTACHED-EVENT-_103_1_gzxcqu.jpg";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-end overflow-hidden bg-[#071422] text-white">
      <img
        src={heroImage}
        alt="Vibes Effect Media documenting a live event"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#071422]/18" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#071422]/15 via-transparent to-[#071422]/72" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-20 pt-36 text-center sm:px-8 sm:pb-24 lg:pb-28">
        <p className="mb-5 hidden md:block text-[10px] font-bold uppercase tracking-[0.28em] text-white/90 sm:text-[11px]">
          Vibes Effect Media · Abuja, Nigeria
        </p>
        <h1 className="max-w-5xl text-xl font-black leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Video Production &amp;<br className="hidden sm:block" /> Event Photography
        </h1>

        <div className="mt-8 flex w-full max-w-xl flex-col justify-center gap-3 sm:flex-row sm:gap-5">
          <Link
            to="/contact"
            className="inline-flex min-w-56 items-center justify-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-[11px] font-extrabold uppercase tracking-[0.3em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#078fc5]"
          >
            Get a quote <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
          <a
            href="tel:+2348141984085"
            className="inline-flex min-w-56 items-center justify-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-[11px] font-extrabold uppercase tracking-[0.3em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#078fc5]"
          >
            Book a call <Phone size={15} strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}
