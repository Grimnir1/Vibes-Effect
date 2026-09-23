import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function FaqPage() {
    return (
        <section>
            <div className="mx-auto mt-14 md:mt-36 max-w-6xl p-5">
                <h1 className="text-header-lg max-w-5xl mx-auto mb-10">Eight Frequently Asked Questions, Answered.</h1>
                {/* <span>Planning a conference or corporate event is challenging, but finding the right photography and videography team shouldn’t be. Here are 12 reasons why Vibes Effect Media is the perfect choice for your event:</span> */}
            </div>

            <div className="mx-auto max-w-6xl px-5 pb-16 pt-4 md:px-8">
                <ol className="space-y-5 pl-6 md:pl-8 text-[1.05rem] leading-relaxed text-[#1d1d1d] marker:text-[#111111]">
                    <li className="pl-1">
                        <strong>What services do you provide?</strong> - Vibes Effect Media offers event and conference photography, event videography, corporate headshots, video production, recap videos, interviews, testimonials, brand content, and live event recording.
                    </li>
                    <li className="pl-1">
                        <strong>Do you travel?</strong> - Yes. Our creative team is available to capture events throughout Nigeria and internationally. Whether your event is in Abuja, Lagos, or elsewhere, we would love to join you.
                    </li>
                    <li className="pl-1">
                        <strong>Do you charge travel fees?</strong> - Travel costs depend on the event location and project requirements. We will clearly outline any applicable transportation, accommodation, and logistics costs in your quote before you book.
                    </li>
                    <li className="pl-1">
                        <strong>Do you offer same-day edits for photos and videos?</strong> - Yes, we can provide same-day edits for select projects, such as event highlights or headshots, upon request. This service is subject to availability and may attract an additional fee.
                    </li>
                    <li className="pl-1">
                        <strong>Do you provide both RAW files and edited deliverables?</strong> - We typically provide fully edited photos and videos as part of our services. RAW files can be made available for an additional fee, which covers their transfer and management.
                    </li>
                    <li className="pl-1">
                        <strong>How long does it take to receive the final photos and videos?</strong> - Photography is usually delivered within 5 business days, while videography typically takes about 2 weeks, depending on the project. We will confirm your delivery timeline during planning.
                    </li>
                    <li className="pl-1">
                        <strong>How far in advance should we book you for our event?</strong> - The sooner, the better. A signed contract and deposit are required to officially reserve your date, and bookings are confirmed on a first-come, first-served basis.
                    </li>
                    <li className="pl-1">
                        <strong>We’re interested in connecting with you. How do we move forward?</strong> - Click “Book Now” below, submit an inquiry through our contact form, and the Vibes Effect Media team will get back to you within 24 hours, usually much sooner. We look forward to meeting your media needs.
                    </li>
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