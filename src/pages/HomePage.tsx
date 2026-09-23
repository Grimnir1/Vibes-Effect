import Hero from "../components/Hero1";
import CTA from "../components/CTA";
import HomeServices from "../components/HomeServices";
import VideoGallery from "../components/VideoGallery";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";



export default function HomePage() {
    return (
        <>
            <Hero />
            <section className="py-12 md:py-20 px-4 md:px-20 text-blue-700 mx-auto max-w-4xl">
                {/* <h1 className="text-header text-blue-700 text-center/">Corparate photography and Event coverage, Handled by professionals</h1>
                <p>Vibes Effect Media covers corporate events, summits and conferences, providing video and photography services for companies, associations, and nonprofits. We show up with a crew that knows how to stay out of the way, communicate before the event instead of during it, and turn footage around on a schedule you can put in front of a client. You run the event. We handle the camera.</p> */}
                <h1 className="text-header text-blue-700  text-center/">Corporate Event Media, Handled by One Team</h1>
                <p className="">Vibes Effect Media Ltd is an Abuja video production and photography team covering corporate events and conferences for associations, nonprofits, and companies. With experienced professionals, clear communication, and dependable turnaround times, we ensure every keynote, connection, and important moment is captured properly, so you can stay focused on delivering a successful event.</p>
            </section>
            <HomeServices />
            <section className="py-12 md:py-20 px-4 max-w-7xl md:px-20 text-blue-700 mx-auto">
                <div className="mx-auto pb-10 ">
                    <h2 className="text-header text-center text-blue-700">Recent Video Work</h2>
                    <p className="text-center">Vibes Effect Media is a Abuja based video production company creating polished event, conference, brand, and interview films for organizations nationwide.</p>
                </div>
                <VideoGallery />
            </section>
            <section className="py-12 md:py-20 px-4 max-w-7xl md:px-20 /text-blue-700 mx-auto">
                <div className="mx-auto pb-10 ">
                    <h2 className="text-header text-center text-blue-700">One Team For Video and Photography</h2>
                    <p className="text-center">Simplify your event coverage by trusting one experienced team to handle every visual detail.</p>
                </div>
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <img className="" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778834103/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-18_hj4crh.jpg" alt="" />
                        <p className="flex p-4 items-center justify-center text-center  md:text-2xl">Video, photography, interviews, and headshots handled together</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <img className="md:order-2" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778834104/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-19_nv9oek.jpg" alt="" />
                        <p className="flex p-4 md:order-1 items-center justify-center text-center md:text-2xl">One reliable point of contact from planning through delivery</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778799453/DAY_1_PRADO_POWER_2026_RETREAT_6_ghfhvr.jpg" alt="" />
                        <p className="flex p-4 items-center justify-center text-center md:text-2xl">A consistent, professional look across every deliverable</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <img className="md:order-2" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790076281/new_ieqsvr.jpg" alt="" />
                        <p className="flex md:order-1 p-4 items-center justify-center text-center md:text-2xl">Fewer vendors and less to coordinate on event day</p>
                    </div>
                </div>
                
            </section>

            <section className="py-12 md:py-20 px-4 max-w-7xl md:px-20 text-blue-700 mx-auto">
                <div className="mx-auto pb-10 items-center justify-center flex flex-col gap-4">
                    <h2 className="text-header text-center text-blue-700">Simple, Clear Pricing</h2>
                    <p className="text-center text-sm">Our pricing is built around your event schedule, coverage needs, team size, and final deliverables. You’ll receive a clear, customized proposal outlining exactly what’s included—so there are no hidden fees, confusing packages, or last-minute surprises.</p>
                    
                    <Link
            to="/contact"
            className="inline-flex min-w-56 items-center justify-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-[11px] font-extrabold uppercase tracking-[0.3em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#078fc5]"
          >
            Get a quote <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
                    
                </div>
            </section>

            <section className="max-w-7xl mx-auto">
                <h1 className="text-header text-center text-blue-700">How We Work</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5">
                    <span>
                        <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790156502/NBC_75-41-compressed_trsvpi.jpg" alt="" />
                        <h1 className="text-header text-blue-700">PLAN</h1>
                        <p>We discuss your goals, event schedule, priority moments, and final deliverables so everyone knows exactly what needs to be captured.</p>
                    </span>
                    <span>
                        <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790156497/NBC_75-18-compressed_hdfnkg.jpg" alt="" />
                        <h1 className="text-header text-blue-700">CAPTURE</h1>
                        <p>Our team arrives prepared, works professionally with your staff, and adapts quickly when schedules, locations, or coverage needs change.</p>
                    </span>
                    <span>
                        <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790156507/NBC_75-compressed_mfm2xe.jpg" alt="" />
                        <h1 className="text-header text-blue-700">DELIVER</h1>
                        <p>Your final photos and videos are carefully edited, clearly organized, and delivered on time through an easy-to-access online gallery.</p>
                    </span>
                </div>
            </section>
            <section className="py-12 md:py-20 px-4 max-w-7xl/ md:px-20 text-blue-700 mx-auto">
                <div className="mx-auto pb-10 items-center justify-center flex flex-col gap-4">
                    <h2 className="text-header text-center text-blue-700">Trusted & Insured</h2>
                    <p className="text-center text-sm">Trusted by associations, nonprofits, and companies to professionally capture events across the country.</p>
                    <p className="text-center text-sm">Vibes Effect Media is fully insured for corporate photography, video production, conferences, and private events.</p>

                    <div className="grid grid-cols-7 gap-2 items-center justify-center">
                        <img src="/NBC.png" alt="" />
                        <img src="/Afenoid.png" alt="" />
                        <img src="/kindle.png" alt="" />
                        <img src="/teafEST.png" alt="" />
                        <img src="/pradoPower.png" alt="" />
                        <img src="/Recap.png" alt="" />
                        <img src="/hh.jpg" alt="" />
                    </div>
                </div>
            </section>

            <CTA />
        </>
    );
}