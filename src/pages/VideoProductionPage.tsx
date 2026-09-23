import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import VideoGallery from "../components/VideoGallery";
import CTA from "../components/CTA";


export default function VideoProductionPage() {
    return (
        <>
            <section>
                <div className="mx-auto mt-14 md:mt-36 text-center text-blue-700 max-w-6xl p-5">
                    <h1 className="text-header-lg max-w-5xl mx-auto mb-10">Corporate Video Production</h1>
                    <span className="flex items-center mb-10 justify-center text-center gap-2">Trulove Studios is a corporate video production team that helps brands tell their story through professional video. We create brand videos, customer testimonials, product launch films, and promotional content designed to connect with audiences and support clear business goals. From planning through final delivery, our corporate video services make the process organized, reliable, and easy to manage.</span>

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
                <div className="grid p-1 md:p-4 grid-cols-2">
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1780441884/BOVI-NO-STRINGS-ATTACHED-EVENT-_103_1_hyyukx.jpg" alt="Event and conference recap video" />
                        <h2 className="text-xs md:text-lg font-bold mb-2">Event & Conference Recap Videos</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778834102/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le.jpg" alt="Testimonial and explainer video" />
                        <h2 className="text-xs md:text-lg font-bold mb-2">Testimonial & Explainer Videos</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790156497/NBC_75-18-compressed_hdfnkg.jpg" alt="Interview and announcement video" />
                        <h2 className="text-xs md:text-lg font-bold mb-2">Interviews & Announcement Videos</h2>
                    </div>
                    <div className="text-center">
                        <img className="h-32 md:h-128 w-full object-cover" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790199224/NBC_75-4_3_aw7vja.jpg" alt="Brand and milestone video" />
                        <h2 className="text-xs md:text-lg font-bold mb-2">Brand & Milestone Videos</h2>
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
                    <h6 className="text-lg font-bold">Professional video should look great—but it should also produce a clear business result.</h6>
                    <p >Builds trust faster by letting people see and hear your story.</p>
                    <p>Creates reusable content for your website, social media, email, and sales campaigns</p>
                    <p>Explains your product, service, or mission clearly and effectively</p>
                    <p>Strengthens your brand with polished, consistent visual storytelling</p>
                </span>
            </section>

            <CTA />
        </>
    );
}