import { ArrowUpRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";



export default function CTA() {
    return (
        <section className='times CTA text-white flex flex-col justify-center items-center text-center py-12 px-4'>
        <div className=" max-w-4xl flex flex-col justify-center  p-6 items-center text-center">
            <h2 className="text-xl md:text-3xl font-bold ">Need professional coverage for your events?</h2>
            <p className=" text-sm md:text-lg mb-6">Ready to book your session or get a quote? We're just a click away.</p>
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