import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ImageGallery from "../components/ImageGallery";
import ProcessAccordion from "../components/ProcessAccordion";
import CTA from "../components/CTA";
import SEO from "../components/SEO";
import { PAGE_META } from "../lib/seoMeta";
import { createFaqStructuredData } from "../lib/siteMeta";

const productionSteps = [
    {
        title: "PLAN",
        description: "We discuss your event schedule, priorities, key people, must-have moments, and shot list so our team knows exactly what matters most.",
    },
    {
        title: "Capture",
        description: "Our team arrives prepared and professionally documents planned photographs, important program moments, event details, and authentic interactions as everything unfolds.",
    },
    {
        title: "dELIVER",
        description: "Your final images are carefully edited, clearly organized, and delivered through an easy-to-access online gallery according to the agreed schedule.",
    },
];

const Faq = [
    {
        title: "How much does corporate event photography cost?",
        description: "Corporate event photography pricing depends on the event length, number of photographers, location, schedule, and required deliverables. Vibes Effect Media provides a clear, customized proposal outlining the coverage, travel, turnaround time, and final gallery so you understand exactly what is included before booking.",
    },
    {
        title: "What is corporate event photography?",
        description: "Corporate event photography is professional coverage of conferences, galas, award ceremonies, retreats, company celebrations, and other business gatherings. It combines candid storytelling with planned photographs to document the people, branding, important moments, and overall experience for marketing, communications, social media, and internal use.",
    },
    {
        title: "How many photos will we receive after our event?",
        description: "The number of photographs delivered depends on the event length, schedule, activities, and number of photographers providing coverage. Rather than promising an arbitrary total, we focus on delivering a complete, carefully edited collection that documents the important people, details, and moments without unnecessary duplicates.",
    },
    {
        title: "How quickly are event photos delivered?",
        description: "Final event photographs are typically delivered within five business days. Your images will be professionally edited, clearly organized, and delivered through an easy-to-access online gallery. Faster turnaround or same-day selections may be available when requested before the event and included in your proposal.",
    },
    {
        title: "Do you travel for corporate events?",
        description: "Yes, Vibes Effect Media provides corporate event photography in Abuja and nationwide. Our team regularly travels to photograph multi-day conferences, leadership retreats, corporate celebrations, association events, and nonprofit gatherings, with all necessary travel expenses clearly outlined in your proposal before booking.",
    },
    {
        title: "How far in advance should we book a corporate event photographer?",
        description: "You should book your corporate event photographer as soon as your date, location, and general schedule are confirmed. Four to eight weeks is typically sufficient for smaller events, while large conferences, multi-day programs, and events requiring multiple photographers should ideally be booked several months ahead.",
    },
    {
        title: "Can you cover events of any size?",
        description: "Yes, our team can scale coverage for small executive gatherings, large conferences, and multi-day corporate events. We determine the appropriate number of photographers based on your schedule, venue layout, simultaneous sessions, attendance, and must-have moments so every important area receives proper coverage.",
    },
    {
        title: "Who owns the rights to the photos?",
        description: "Your photography agreement will clearly explain the ownership and permitted usage of your final images. Corporate clients generally receive usage rights for approved marketing, social media, public relations, websites, and internal communications, while the photographer retains the underlying copyright unless different terms are negotiated in advance.",
    },
];

export default function PhotographyPage() {
    return (
        <>
            <SEO meta={PAGE_META.photography} structuredData={createFaqStructuredData(Faq)} />
            <Hero title="Corporate Event Photography"  backgroundUrl="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283627/NBC_75-35-compressed_d5n0gr.webp" />
            <section>
                <div className="mx-auto mt-7 md:mt-18 text-center text-blue-700 max-w-6xl p-5">
                    {/* <h1 className="text-header-lg max-w-5xl mx-auto mb-10">Corporate Event</h1> */}
                    <span className="flex items-center mb-10 justify-center text-center gap-2">Vibes Effect Media provides professional corporate event photography for companies, associations, and nonprofits, capturing galas, award nights, leadership retreats, and company celebrations. Our team blends seamlessly into each event to document authentic interactions while staying ready for planned portraits, presentations, and key moments. Your corporate event photographer arrives prepared, works professionally, and delivers polished images that reflect the experience.</span>

                    <Link
                        to="/contact"
                        className="inline-flex min-w-56 items-center justify-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-[11px] font-extrabold uppercase tracking-[0.3em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#078fc5]"
                    >
                        Get a quote <ArrowUpRight size={16} strokeWidth={2} />
                    </Link>
                </div>
            </section>
            <section className="mx-auto mb-5 md:mb-20 py-20">
                <h1 className="text-header-lg text-center text-blue-700  m-10">Events We Cover</h1>
                <div className="grid p-1 md:p-4 grid-cols-3">
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-top object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283625/NBC_75-2-compressed_hiak1p.webp" alt="Event and conference recap video" />
                        <h2 className="text-xs md:text-lg  mb-2">Conferences & Events</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283626/NBC_75-8-compressed_mkprwj.webp" alt="Testimonial and explainer video" />
                        <h2 className="text-xs md:text-lg  mb-2">Retreats & Corporate Experiences</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239442/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-36_wktopl-compressed_ru8xyi.webp" alt="Interview and announcement video" />
                        <h2 className="text-xs md:text-lg  mb-2">Product Launches & Grand Openings</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283627/NBC_75-13-compressed_opxtoh.webp" alt="Brand and milestone video" />
                        <h2 className="text-xs md:text-lg  mb-2">Holiday & Celebration Parties</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790263377/VIB_4656_s2iyso-compressed_kald6k.webp" alt="Interview and announcement video" />
                        <h2 className="text-xs md:text-lg  mb-2">Charity & Fundraising Events</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover object-top" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790601921/SOMEA_EVENT_2026_22_-compressed_lwka7x.webp" alt="Brand and milestone video" />
                        <h2 className="text-xs md:text-lg  mb-2">Awards Ceremonies & Galas</h2>
                    </div>
                </div>
            </section>
            <section className="mx-auto /max-w-7xl">
                <h1 className="text-header-lg text-center mb-10">Recent Corporate Photography Work</h1>
                <ImageGallery />
            </section>
            <section className="mx-auto p-5 max-w-7xl">
                            <h1 className="text-header-lg text-center mb-10">What You Can Expect</h1>
                            <span className="flex flex-col gap-4 max-w-3xl mx-auto">
                                <h6 className="text-lg ">Dependable corporate event coverage designed around your schedule, priorities, and final image needs.</h6>
                                <p >A professional team that works efficiently around your event schedule</p>
                                <p>A balanced mix of authentic candid moments and planned photographs</p>
                                <p>Clearly organized online galleries delivered on time</p>
                                <p>Polished images ready for marketing, social media, press, and internal communications</p>
                            </span>
                        </section>
            
                        <section className="mx-auto max-w-5xl px-5 py-20">
                            <h1 className="text-header-lg mb-10">How We Work</h1>
                            <ProcessAccordion steps={productionSteps} />
                        </section>
                        <section className="mx-auto max-w-5xl px-5 py-20">
                            <h1 className="text-header-lg text-center mb-10">Frequently Asked Questions</h1>
                            <ProcessAccordion steps={Faq} />
            
                        </section>
                        <CTA />
        </>
  );
}