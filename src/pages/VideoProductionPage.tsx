import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import VideoGallery from "../components/VideoGallery";
import CTA from "../components/CTA";
import ProcessAccordion from "../components/ProcessAccordion";
import SEO from "../components/SEO";
import { PAGE_META } from "../lib/seoMeta";
import { createFaqStructuredData } from "../lib/siteMeta";

const productionSteps = [
    {
        title: "Pre-production",
        description: "We define your goals, develop the concept, plan the interviews, refine the script, and organize the schedule so everyone arrives prepared and the shoot stays on track.",
    },
    {
        title: "Production",
        description: "Our experienced crew captures polished footage, interviews, and supporting visuals with professional equipment and careful attention to your brand, people, and message.",
    },
    {
        title: "Post-production",
        description: "We edit the footage, refine the sound and colour, add titles or branded graphics where needed, and deliver a finished video that is ready for your audience.",
    },
];

const Faq = [
    {
        title: "HOW MUCH DOES CORPORATE VIDEO PRODUCTION COST?",
        description: "Corporate video production costs vary based on the concept, filming days, crew size, locations, equipment, editing, and final deliverables. Vibes Effect Media provides a customized proposal that clearly outlines what is included, allowing you to understand the full investment before production begins.",
    },
    {
        title: "What is corporate video production?",
        description: "Corporate video production is the process of planning, filming, and editing professional video content for a business or organization. It can include brand films, testimonials, product videos, interviews, training content, promotional campaigns, and other videos designed to support specific communication or marketing goals.",
    },
    {
        title: "What types of corporate video can you produce?",
        description: "We produce brand films, customer testimonials, executive interviews, product launches, promotional videos, training content, company profiles, recruitment videos, and social media assets. Each video is developed around your audience, message, business objective, and the platforms where the finished content will be used.",
    },
    {
        title: "How long does it take to produce a corporate video?",
        description: "Most corporate videos take approximately four to eight weeks from initial planning through final delivery. The exact timeline depends on the project’s complexity, filming schedule, number of locations, editing requirements, and how quickly feedback and approvals are provided during pre-production and revisions.",
    },
    {
        title: "What does the corporate video production process involve?",
        description: "The process includes pre-production, production, and post-production. We begin by defining your goals, audience, message, schedule, and creative direction; capture the footage with a professional crew; then handle editing, sound, color, motion graphics, revisions, and final delivery.",
    },
    {
        title: "How much does a brand video cost?",
        description: "The cost of a brand video depends on its creative scope, length, filming locations, crew requirements, interview needs, and post-production complexity. After learning about your goals and intended use, we provide a clear quote covering the recommended production plan and final deliverables.",
    },
    {
        title: "Do you write scripts and handle pre-production?",
        description: "Yes, we can manage scripting and the entire pre-production process. Depending on your project, this may include concept development, interview questions, story structure, location planning, scheduling, shot lists, production logistics, and preparing participants so the filming day runs efficiently.",
    },
    {
        title: " How long should a corporate video be?",
        description: "Most corporate videos should be between one and three minutes, although the ideal length depends on the message, audience, and platform. We can also create shorter social media edits, advertisements, and promotional clips from the main production to give you more usable content.",
    },
];

export default function VideoProductionPage() {
    return (
        <>
            <SEO meta={PAGE_META.videoProduction} structuredData={createFaqStructuredData(Faq)} />
            <section>
                <div className="mx-auto mt-14 md:mt-36 text-center text-blue-700 max-w-6xl p-5">
                    <h1 className="text-header-lg max-w-5xl mx-auto mb-10">Corporate Video Production</h1>
                    <span className="flex items-center mb-10 justify-center text-center gap-2">Vibes Effect Media is a corporate video production team that helps brands tell their story through professional video. We create brand videos, customer testimonials, product launch films, and promotional content designed to connect with audiences and support clear business goals. From planning through final delivery, our corporate video services make the process organized, reliable, and easy to manage.</span>

                    <Link
                        to="/contact"
                        className="inline-flex min-w-56 items-center justify-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-[11px] font-extrabold uppercase tracking-[0.3em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#078fc5]"
                    >
                        Get a quote <ArrowUpRight size={16} strokeWidth={2} />
                    </Link>
                </div>
            </section>

            <section>
                <h1 className="text-header-lg text-center text-blue-700  m-10">The Videos We Produce</h1>
                <div className="grid p-1 md:p-4 gap-3 grid-cols-2">
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover object-top" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790601923/SOMEA_EVENT_2026_46_-compressed_slawon.webp" alt="Event and conference recap video" />
                        <h2 className="text-xs md:text-lg  mb-2">Event & Conference Recap Videos</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239461/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-171_h7qyvf-compressed_vfycpk.webp" alt="Testimonial and explainer video" />
                        <h2 className="text-xs md:text-lg  mb-2">Testimonial & Explainer Videos</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790240519/VIB_6256_tg7ho8-compressed_pjstv5.webp" alt="Interview and announcement video" />
                        <h2 className="text-xs md:text-lg  mb-2">Interviews & Announcement Videos</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261625/NBC_75-9-compressed_jgnhax-compressed_ftfyv7.webp" alt="Brand and milestone video" />
                        <h2 className="text-xs md:text-lg  mb-2">Brand & Milestone Videos</h2>
                    </div>
                </div>
            </section>
            <section className="mx-auto p-5 md:p-20 text-blue-700 max-w-7xl">
                <h1 className="text-header-lg text-center mb-10">Recent Corporate Video Work</h1>
                <VideoGallery />
            </section>


            <section className="mx-auto max-w-7xl">
                <h1 className="text-header-lg text-center mb-10">Video That Does a Job</h1>
                <span className="flex flex-col gap-4 max-w-3xl mx-auto">
                    <h6 className="text-lg ">Professional video should look great—but it should also produce a clear business result.</h6>
                    <p >Builds trust faster by letting people see and hear your story.</p>
                    <p>Creates reusable content for your website, social media, email, and sales campaigns</p>
                    <p>Explains your product, service, or mission clearly and effectively</p>
                    <p>Strengthens your brand with polished, consistent visual storytelling</p>
                </span>
            </section>

            <section className="mx-auto max-w-5xl px-5 py-20">
                <h1 className="text-header-lg mb-10">How We Make Your Video</h1>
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