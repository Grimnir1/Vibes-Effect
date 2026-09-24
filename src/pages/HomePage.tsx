import Hero from "../components/Hero1";
import CTA from "../components/CTA";
import HomeServices from "../components/HomeServices";
import VideoGallery from "../components/VideoGallery";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";



export default function HomePage() {
    return (
        <>
            <Hero />
            <section className="py-12 md:py-20 px-4 md:px-20 text-blue-700 mx-auto max-w-4xl">
                {/* <h1 className="text-header-lg text-blue-700 text-center/">Corparate photography and Event coverage, Handled by professionals</h1>
                <p>Vibes Effect Media covers corporate events, summits and conferences, providing video and photography services for companies, associations, and nonprofits. We show up with a crew that knows how to stay out of the way, communicate before the event instead of during it, and turn footage around on a schedule you can put in front of a client. You run the event. We handle the camera.</p> */}
                <h1 className="text-header-lg text-blue-700  text-center/">Corporate Event Media, Handled by One Team</h1>
                <p className="">Vibes Effect Media Ltd is an video production and photography team covering corporate events and conferences for associations, nonprofits, and companies. With experienced professionals, clear communication, and dependable turnaround times, we ensure every keynote, connection, and important moment is captured properly, so you can stay focused on delivering a successful event.</p>
            </section>
            <HomeServices />
            <section className="py-12 md:py-20 px-4 max-w-7xl md:px-20 text-blue-700 mx-auto">
                <div className="mx-auto pb-10 ">
                    <h2 className="text-header-lg text-center text-blue-700">Recent Video Work</h2>
                    <p className="text-center">Vibes Effect Media is a Abuja based video production company creating polished event, conference, brand, and interview films for organizations nationwide.</p>
                </div>
                <VideoGallery />
            </section>
            <section className="py-12 md:py-20 px-4 max-w-7xl md:px-20 /text-blue-700 mx-auto">
                <div className="mx-auto pb-10 ">
                    <h2 className="text-header-lg text-center text-blue-700">One Team For Video and Photography</h2>
                    <p className="text-center">Simplify your event coverage by trusting one experienced team to handle every visual detail.</p>
                </div>
                <div>
                    <div className="grid h-114 grid-cols-1 grid-rows-[360px_96px] md:h-105 md:grid-cols-2 md:grid-rows-1">
                        <img className="h-full w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239464/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-180_zlmra1-compressed_ivqjik.webp" alt="Nigerian International Tea Festival event coverage" />
                        <p className="flex h-full items-center justify-center p-4 text-center md:text-2xl">Video, photography, interviews, and headshots handled together</p>
                    </div>
                    <div className="grid h-114 grid-cols-1 grid-rows-[360px_96px] md:h-105 md:grid-cols-2 md:grid-rows-1">
                        <img className="h-full w-full object-cover md:order-2" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239441/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-19_nv9oek-compressed_df1tk1.webp" alt="Nigerian International Tea Festival team coverage" />
                        <p className="flex h-full items-center justify-center p-4 text-center md:order-1 md:text-2xl">One reliable point of contact from planning through delivery</p>
                    </div>
                    <div className="grid h-114 grid-cols-1 grid-rows-[360px_96px] md:h-105 md:grid-cols-2 md:grid-rows-1">
<img className="h-full w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790241160/DAY_1_PRADO_POWER_2026_RETREAT_11_v2gdnr-compressed_el1xar.webp" alt="Prado Power retreat event coverage" />
                        
                        <p className="flex h-full items-center justify-center p-4 text-center md:text-2xl">A consistent, professional look across every deliverable</p>
                    </div>
                    <div className="grid h-114 grid-cols-1 grid-rows-[360px_96px] md:h-105 md:grid-cols-2 md:grid-rows-1">
                        <img className="h-full w-full object-cover md:order-2" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778081241/tea2_arvxno.webp" alt="Tea festival event coverage" />
                        <p className="flex h-full items-center justify-center p-4 text-center md:order-1 md:text-2xl">Fewer vendors and less to coordinate on event day</p>
                    </div>
                </div>
                
            </section>

            <section className="py-12 md:py-20 px-4 max-w-7xl md:px-20 text-blue-700 mx-auto">
                <div className="mx-auto pb-10 items-center justify-center flex flex-col gap-4">
                    <h2 className="text-header-lg text-center text-blue-700">Simple, Clear Pricing</h2>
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
                <h1 className="text-header-lg text-center text-blue-700">How We Work</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5">
                    <span>
                        <img className="h-64 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261618/NBC_75-40_lbxzdf-compressed_cuow4u.webp" alt="Event planning consultation" />
                        <h1 className="text-header text-blue-700">PLAN</h1>
                        <p>We discuss your goals, event schedule, priority moments, and final deliverables so everyone knows exactly what needs to be captured.</p>
                    </span>
                    <span>
                        <img className="h-64 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261601/NBC_75-18-compressed_hdfnkg-compressed_l9ktqc.webp" alt="Vibes Effect team capturing an event" />
                        <h1 className="text-header text-blue-700">CAPTURE</h1>
                        <p>Our team arrives prepared, works professionally with your staff, and adapts quickly when schedules, locations, or coverage needs change.</p>
                    </span>
                    <span>
                        <img className="h-64 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261606/NBC_75-24_nlsd0w-compressed_s39qgy.webp" alt="Delivered corporate event photography" />
                        <h1 className="text-header text-blue-700">DELIVER</h1>
                        <p>Your final photos and videos are carefully edited, clearly organized, and delivered on time through an easy-to-access online gallery.</p>
                    </span>
                </div>
            </section>
            <section className="py-12 md:py-20 px-4 max-w-7xl/ md:px-20 text-blue-700 mx-auto">
                <div className="mx-auto pb-10 items-center justify-center flex flex-col gap-4">
                    <h2 className="text-header-lg text-center text-blue-700">Trusted & Insured</h2>
                    <p className="text-center text-sm">Trusted by associations, nonprofits, and companies to professionally capture events across the country.</p>
                    <p className="text-center text-sm">Vibes Effect Media is fully insured for corporate photography, video production, conferences, and private events.</p>

                    <div className="grid grid-cols-5 max-w-7xl mx-auto gap-2 items-center justify-center">
                        <img src="/NBC.png" alt="NBC client logo" />
                        <img src="/Afenoid.png" alt="Afenoid client logo" />
                        <img src="/kindle.png" alt="Kindle client logo" />
                        <img src="/teafEST.png" alt="Nigerian International Tea Festival client logo" />
                        <img src="/pradoPower.png" alt="Prado Power client logo" />
                        <img src="/Recap.png" alt="Recap client logo" />
                        <img src="/hh.jpg" alt="HH client logo" />
                        <img src="/levene.jpg" alt="Levene client logo" />
                        <img src="/nnpc.png" alt="NNPC client logo" />

                    </div>
                </div>
            </section>

            <section className="py-12 md:py-20  px-4 max-w-7xl md:px-20 text-blue-700/ mx-auto">
                <h2 className="text-header-lg mb-10 text-center text-blue-700">Frequently Asked Questions</h2>
                <div className="mx-auto pb-10 items-start justify-center flex flex-col gap-4">
                    <h1 className="text-header text-blue-700">How much does video production cost?</h1>
                    <p>Video production costs vary based on the length of coverage, crew size, equipment, travel, editing, and final deliverables. Vibes Effect Media provides a clear, customized proposal based on your event schedule and goals, so you know exactly what is included before booking.</p>
                </div>
                <div className="mx-auto pb-10 items-start justify-center flex flex-col gap-4">
                <h1 className="text-header text-blue-700">What does a video production company do?</h1>
                <p>A video production company plans, captures, edits, and delivers professional video content for businesses and organizations. Vibes Effect Media produces conference recaps, corporate interviews, testimonials, brand films, event highlights, and supporting photography designed for marketing, communications, social media, and future promotions.</p>
                </div>
                <div className="mx-auto pb-10 items-start justify-center flex flex-col gap-4">
                    <h1 className="text-header text-blue-700">Do you offer both video and photography for the same event?</h1>
                    <p>Yes, we provide video and photography coverage through one coordinated team. We can handle event photography, recap videos, interviews, professional headshots, and other visual needs together—giving you one point of contact and a consistent look across every final deliverable.</p>
                </div>
                <div className="mx-auto pb-10 items-start justify-center flex flex-col gap-4">
                    <h1 className="text-header text-blue-700">How far in advance should we book your team?</h1>
                    <p>We recommend booking as soon as your event dates and location are confirmed. Four to eight weeks is typically enough for smaller events, while large conferences and multi-day productions should ideally be booked several months in advance to secure the right team and equipment.</p>
                </div>
                <div className="mx-auto pb-10 items-start justify-center flex flex-col gap-4">
                    <h1 className="text-header text-blue-700">Do you travel outside Abuja for events?</h1>
                    <p>Yes, Vibes Effect Media provides corporate photography and video production nationwide. Our team regularly travels from Abuja to cover conferences, corporate events, private gatherings, interviews, and headshot experiences across the country, with all necessary travel costs clearly outlined in your proposal.</p>
                </div>
                <div className="mx-auto pb-10 items-start justify-center flex flex-col gap-4">
                    <h1 className="text-header text-blue-700">How long does it take to receive our final video and photos?</h1>
                    <p>Final event photos are typically delivered within five business days, while completed videos are generally delivered within fourteen business days. Your exact delivery schedule will be confirmed before the event and may vary depending on the project size, number of deliverables, and revision requirements.</p>
                </div>
                <div className="mx-auto pb-10 items-start justify-center flex flex-col gap-4">
                    <h1 className="text-header text-blue-700">What types of corporate video do you produce?</h1>
                    <p>We produce conference recap videos, corporate interviews, customer testimonials, brand films, event highlight videos, promotional content, training videos, and social media clips. Each project is planned around your audience, communication goals, preferred platforms, and the specific story you need to tell.</p>
                </div>
                {/* <div className="mx-auto pb-10 items-start justify-center flex flex-col gap-4">
                    <h1 className="text-header text-blue-700">Are you insured for corporate and event shoots?</h1>
                    <p>Yes, Vibes Effect Media is fully insured for corporate photography, video production, conferences, and private events. We can provide a certificate of insurance when required by your company, venue, event planner, or production partner before the scheduled event.</p>
                </div> */}

            </section>
            <CTA />
        </>
    );
}
