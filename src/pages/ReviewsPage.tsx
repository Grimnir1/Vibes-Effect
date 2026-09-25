import CTA from "../components/CTA";
import SEO from "../components/SEO";
import { PAGE_META } from "../lib/seoMeta";


export default function ReviewsPage() {

    const reviews = [
        {
            text: "Awesome work. You are very good at what you do. You displayed professionalism at every stage - negotiation, the shoot itself, customer experience, post shoot service. I'll definitely be recommending your services and I'll also be a repeat customer! Well-done, Mr. Edward and Team!",
            author: "— Victor Ogunsesan"
        },
        {
            text: "Dear Vibeseffect, Thank you for your excellent work during the Prado Power Retreat! The quality of the pictures truly captured the essence of the event, and we appreciate your professionalism and attention to detail. Thank you again for your great work! Warm regards,",
            author: "— Dr. Alex Tamunomiegbam, Prado Power"
        },
        {
            text: "Dear Vibeseffect Team, Thank you for your excellent work on shooting our HalHad Foundation documentary. The quality of the footage truly captured the essence of our mission, and we appreciate your professionalism and attention to detail throughout the project. Thank you again for your outstanding work! Warm regards,",
            author: "— Amb. Halimat Hadi, Halhad Foundation"
        },
        {
            text: "I admire your determination, seriousness and passion for your profession. God always rewards people with these attributes.",
            // author: "— A satisfied client"
        }
        // {
        //     text: "Awesome work. You are very good at what you do. You displayed professionalism at every stage - negotiation, the shoot itself, customer experience, post shoot service. I'll definitely be recommending your services and I'll also be a repeat customer! Well-done, Mr. Edward and Team!",
        //     author: ""
        // }
    ];

    return (
        <section className="bg-[#f5f5f5] max-w-7xl/ mx-auto">
            <SEO meta={PAGE_META.reviews} />
            <div className="mx-auto mt-14 md:mt-20 max-w-6xl p-5 border-b border-blue-700">
                <h1 className="text-header-lg text-center text-blue-700">Read Raves & Reviews From Our Past Clients</h1>
            </div>
            <div className="mx-auto max-w-4xl px-5 pb-16 pt-4 md:px-8">
                {/* <div className="space-y-8"> */}
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-white mb-5 text-center rounded-2xl p-5">
                            <span className="text-header border/ ">{review.text}</span>
                            <p className="text-center border/ p-5">{review.author}</p>
                        </div>
                    ))}
                </div>
            {/* </div> */}
            <CTA />
        </section>
    );
}