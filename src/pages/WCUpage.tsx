import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { PAGE_META } from "../lib/seoMeta";

export default function WCUpagePage() {
    return (
        <section>
            <SEO meta={PAGE_META.whyChooseUs} />
            <div className="mx-auto mt-14 md:mt-36 max-w-6xl p-5">
                <h1 className="text-header-lg max-w-5xl mx-auto mb-10">12 Reasons You Should Choose Vibes Effect Media.</h1>
                <span>Planning a conference or corporate event is challenging, but finding the right photography and videography team shouldn’t be. Here are 12 reasons why Vibes Effect Media is the perfect choice for your event:</span>
            </div>

            <div className="mx-auto max-w-6xl px-5 pb-16 pt-4 md:px-8">
                <ul className="space-y-5 list-disc pl-6 md:pl-8 text-[1.05rem] leading-relaxed text-[#1d1d1d] marker:text-[#111111]">
                    <li>
                        <strong>Nationwide Service:</strong> From Abuja to Lagos, we travel to capture your event wherever it’s happening.
                    </li>
                    <li>
                        <strong>A Partner, Not Just a Vendor:</strong> We’re more than a media team—we’re an extension of your team, dedicated to making your event a success.
                    </li>
                    <li>
                        <strong>Your Peace of Mind:</strong> When you hire Vibes Effect Media, you’re not just getting a media team—you’re gaining a partner who is as invested in your event’s success as much, if not more than you are.
                    </li>
                    <li>
                        <strong>Simple, Transparent Pricing:</strong> Our pricing is straightforward and easy to understand. No confusing packages or surprise charges—just clarity and value.
                    </li>
                    <li>
                        <strong>Fast Turnaround Times:</strong> Need your media quickly? We deliver edited photos and videos faster than most companies, helping you keep your post-event momentum.
                    </li>
                    <li>
                        <strong>Dedicated to Professionalism:</strong> Our team is punctual, prepared, and addressed appropriately for every event, ensuring a seamless experience for you and your attendees.
                    </li>
                    {/* <li>
                        <strong>Over 13 Years of Experience:</strong> With more than a decade of expertise, we’ve seen it all and know how to adapt to any event setting, delivering stunning results every time.
                    </li> */}
                    <li>
                        <strong>Tailored Monthly Retainer Packages:</strong> For clients who host multiple events, our retainer packages simplify billing and provide consistent, top-tier service you can rely on year-round.
                    </li>
                    <li>
                        <strong>Adaptability to Event Flow:</strong> From keynote presentations to breakout sessions, we anticipate and capture key moments without disrupting the flow of your event.
                    </li>
                    <li>
                        <strong>Expertly Documented Branding Opportunities:</strong> We highlight your brand’s presence at the event, from signage to sponsor activations, enhancing your marketing and promotional efforts.
                    </li>
                    <li>
                        <strong>High-Quality Results:</strong> From crisp photos to dynamic, engaging videos, we deliver polished content that exceeds expectations and helps you stand out.
                    </li>
                    <li>
                        <strong>Built-In Event Expertise:</strong> We understand the unique needs of associations, nonprofits, and corporations, making us the perfect fit for conferences, fundraisers, and other professional gatherings.
                    </li>
                </ul>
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