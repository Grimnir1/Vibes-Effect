import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { PAGE_META } from "../lib/seoMeta";
import { createFaqStructuredData } from "../lib/siteMeta";

const faqs = [
    {
        title: "What services do you provide?",
        description: "Vibes Effect Media offers event and conference photography, event videography, corporate headshots, video production, recap videos, interviews, testimonials, brand content, and live event recording.",
    },
    {
        title: "Do you travel?",
        description: "Yes. Our creative team is available to capture events throughout Nigeria and internationally. Whether your event is in Abuja, Lagos, or elsewhere, we would love to join you.",
    },
    {
        title: "Do you charge travel fees?",
        description: "Travel costs depend on the event location and project requirements. We will clearly outline any applicable transportation, accommodation, and logistics costs in your quote before you book.",
    },
    {
        title: "Do you offer same-day edits for photos and videos?",
        description: "Yes, we can provide same-day edits for select projects, such as event highlights or headshots, upon request. This service is subject to availability and may attract an additional fee.",
    },
    {
        title: "Do you provide both RAW files and edited deliverables?",
        description: "We typically provide fully edited photos and videos as part of our services. RAW files can be made available for an additional fee, which covers their transfer and management.",
    },
    {
        title: "How long does it take to receive the final photos and videos?",
        description: "Photography is usually delivered within 5 business days, while videography typically takes about 2 weeks, depending on the project. We will confirm your delivery timeline during planning.",
    },
    {
        title: "How far in advance should we book you for our event?",
        description: "The sooner, the better. A signed contract and deposit are required to officially reserve your date, and bookings are confirmed on a first-come, first-served basis.",
    },
    {
        title: "We're interested in connecting with you. How do we move forward?",
        description: "Click “Book Now” below, submit an inquiry through our contact form, and the Vibes Effect Media team will get back to you within 24 hours, usually much sooner. We look forward to meeting your media needs.",
    },
];

export default function FaqPage() {
    return (
        <section>
            <SEO meta={PAGE_META.faq} structuredData={createFaqStructuredData(faqs)} />
            <div className="mx-auto mt-14 md:mt-36 max-w-6xl p-5">
                <h1 className="text-header-lg max-w-5xl mx-auto mb-10">Eight Frequently Asked Questions, Answered.</h1>
            </div>

            <div className="mx-auto max-w-6xl px-5 pb-16 pt-4 md:px-8">
                <ol className="space-y-5 pl-6 md:pl-8 text-[1.05rem] leading-relaxed text-[#1d1d1d] marker:text-[#111111]">
                    {faqs.map((faq) => (
                        <li key={faq.title} className="pl-1">
                            <strong>{faq.title}</strong> - {faq.description}
                        </li>
                    ))}
                </ol>
            </div>

            <div className="mx-auto max-w-6xl px-5 pb-16 pt-4 md:px-8 flex justify-center">
                <Link
                    to="/contact"
                    className="inline-flex min-w-56 items-center justify-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-[11px] font-extrabold uppercase tracking-[0.3em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#078fc5]"
                >
                    Book Now <ArrowUpRight size={16} strokeWidth={2} />
                </Link>
            </div>
        </section>
    );
}
