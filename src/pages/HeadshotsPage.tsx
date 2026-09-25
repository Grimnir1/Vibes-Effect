import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ImageGallery2 from "../components/ImageGallery2";
import ProcessAccordion from "../components/ProcessAccordion";
import CTA from "../components/CTA";
import SEO from "../components/SEO";
import { PAGE_META } from "../lib/seoMeta";
import { createFaqStructuredData } from "../lib/siteMeta";

const productionSteps = [
    {
        title: "PLAN",
        description: "We confirm the available space, event schedule, expected attendance, branding options, and delivery needs so the headshot experience runs smoothly.",
    },
    {
        title: "Capture",
        description: "Our team sets up and manages the booth, keeps the line moving, and guides each attendee through posing and expression.",
    },
    {
        title: "dELIVER",
        description: "Attendees receive their professionally edited images on-site or the same day, with photos organized in an easy-to-access branded gallery when needed.",
    },
];

const Faq = [
    {
        title: "How much do event headshots cost?",
        description: "Event headshot pricing depends on the event length, expected attendance, number of headshot stations, staffing, branding, travel, and delivery method. Vibes Effect Media provides a customized proposal that clearly outlines the complete setup, coverage time, attendee experience, and final image delivery before booking.",
    },
    {
        title: "What is an event headshot booth?",
        description: "An event headshot booth is a professional photography setup installed directly inside a conference, trade show, meeting, or corporate event. It includes professional lighting, a backdrop, camera equipment, an experienced photographer, and an efficient delivery system so attendees can receive polished headshots during the event.",
    },
    {
        title: "How many people can you photograph at an event?",
        description: "The number of attendees photographed depends on the event schedule, booth traffic, image-selection process, and number of active headshot stations. We can scale the setup and staffing for smaller leadership gatherings or high-volume conferences where hundreds of attendees may need to be photographed efficiently. Ultimately, if our headshot station is open, we can shoot an ‘unlimited’ number of people.",
    },
    {
        title: "How quickly do attendees receive their headshots?",
        description: "Attendees can receive their professionally edited headshots on-site instantly. Images may be delivered individually through text, email, QR code, or a branded online gallery, giving each attendee a simple way to access and download their photograph straight to their phone or computer",
    },
    {
        title: "How much space does a headshot station need?",
        description: "A headshot station typically requires at least a 10 by 10 foot space, although additional space may be recommended for equipment, attendee lines, image selection, or multiple stations. We review your venue layout beforehand and confirm the exact footprint, power access, setup time, and placement requirements.",
    },
    {
        title: "Can the headshots and backdrop be branded for our event?",
        description: "Yes, branding can be incorporated into the headshot experience through custom backdrops, digital backgrounds, gallery design, image overlays, signage, and sponsor recognition. Available options depend on your event goals and production timeline, so branding requirements should be confirmed during the planning stage.",
    },
    {
        title: "Do you travel for conference headshots?",
        description: "Yes, Vibes Effect Media provides conference headshots in Abuja and at events nationwide. Our team travels with the necessary photography, lighting, and delivery equipment to create a consistent professional experience, with transportation, lodging, and other travel expenses clearly included in your proposal.",
    },
    {
        title: "How do attendees receive and download their photos?",
        description: "Attendees can receive their headshots through text message, email, QR code, or a secure online gallery. We select the delivery method during planning based on your event size, attendee flow, branding needs, and privacy requirements, making the process fast and easy to navigate.",
    },
];


export default function HeadshotsPage() {
    return (
        <>
            <SEO meta={PAGE_META.headshots} structuredData={createFaqStructuredData(Faq)} />
            <Hero title="Event Headshots" backgroundUrl="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790283627/NBC_75-35-compressed_d5n0gr.webp" />
            <section>
                <div className="mx-auto mt-7 md:mt-18 text-center text-blue-700 max-w-6xl p-5">
                    {/* <h1 className="text-header-lg max-w-5xl mx-auto mb-10">Corporate Event</h1> */}
                    <span className="flex items-center mb-10 justify-center text-center gap-2">Vibes Effect Media provides event headshots by setting up a professional headshot booth directly at your event or conference, so attendees receive a polished, professionally edited headshot the same day. Our on-site headshots are ideal for conferences, association meetings, trade shows, and corporate events looking to offer attendees a valuable, high-impact experience they can use immediately.</span>

                    <Link
                        to="/contact"
                        className="inline-flex min-w-56 items-center justify-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-[11px] font-extrabold uppercase tracking-[0.3em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#078fc5]"
                    >
                        Get a quote <ArrowUpRight size={16} strokeWidth={2} />
                    </Link>
                </div>
            </section>

            <section className="mx-auto p-5 max-w-7xl">
                <h1 className="text-header-lg text-center mb-10">What We Bring To Your Event</h1>
                <span className="flex flex-col gap-4 max-w-3xl mx-auto">
                    <h6 className="text-lg ">We provide everything needed to create a smooth, professional headshot experience for your attendees.</h6>
                    <p>A polished headshot booth with professional lighting, backdrop, and camera equipment</p>
                    <p>An experienced photographer to guide each person through posing and expression</p>
                    <p>An organized headshot station designed to keep lines moving efficiently</p>
                    <p>Fast on-site or same-day delivery of professionally edited images</p>
                    <p>Custom-branded galleries and attendee delivery options when needed</p>
                </span>
            </section>

            <section>
                <h1 className="text-header-lg text-center text-blue-700  m-10">A Fit for any event</h1>
                <div className="grid p-1 gap-1 md:p-4 grid-cols-2 md:grid-cols-4">
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261647/new_ieqsvr-compressed_bh4tmw.webp" alt="Event and conference recap video" />
                        <h2 className="text-xs md:text-lg  mb-2">Conferences and Conventions</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790240519/VIB_6133_ff017t-compressed_lk3i0k.webp" alt="Testimonial and explainer video" />
                        <h2 className="text-xs md:text-lg  mb-2">Association Annual Meetings</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239449/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-48_vtzdmj-compressed_anorre.webp" alt="Interview and announcement video" />
                        <h2 className="text-xs md:text-lg  mb-2">Trade Shows</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790241169/DAY_1_PRADO_POWER_2026_RETREAT_4_xzv55n-compressed_piwkat.webp" alt="Brand and milestone video" />
                        <h2 className="text-xs md:text-lg  mb-2">Corporate Away Days</h2>
                    </div>
                    
                </div>
            </section>


            <section className="mx-auto py-15 /max-w-7xl">
                <h1 className="text-header-lg text-center mb-10">Recent Corporate Photography Work</h1>
                <ImageGallery2 />
            </section>
            <section className="mx-auto py-20 p-5 max-w-7xl">
                <h1 className="text-header-lg text-center mb-10">A Popular Perk For Attendees</h1>
                <span className="flex flex-col gap-4 max-w-3xl mx-auto">
                    <h6 className="text-lg ">An on-site headshot experience gives attendees immediate value while supporting your event and organization.</h6>
                    <p>1. A polished, practical takeaway attendees can use long after the event</p>
                    <p>2. A professional, consistent look across your team, leadership, or membership</p>
                    <p>3. An engaging activation that draws traffic to a booth, sponsor, or exhibit</p>
                    <p>4. Updated profile photos without scheduling a separate studio appointment</p>
                </span>
            </section>
            

            <section className="mx-auto max-w-5xl px-5 py-20">
                <h1 className="text-header-lg mb-10">How It Works</h1>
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