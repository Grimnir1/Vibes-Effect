import Hero from "../components/Hero"
import SEO from "../components/SEO"
import CTA from "../components/CTA";
import { Quote2 } from "../components/Quote";


const testimonials = [
    {
        quote: "They didn't just take photos; they captured the invisible threads of emotion that connected us that day. Looking back at the gallery feels like reliving the soul of the moment.",
        name: "Wisdom & Esther",
        description: "Wedding Clients"
    },
    {
        quote: "Vibes Effect Media didn't just document our company retreat; they captured the essence of our brand's story. Their ability to weave emotion into every frame made our event unforgettable.",
        name: "Mr. Ope",
        description: "Corporate Event Client"
    },
    {
        quote: "The portraits they created for our team were more than just photos; they were a visual representation of our company's culture and values. Each image told a story that resonated with our clients and employees alike.",
        name: "Afenoid Team",
        description: "Corporate Brand Photgraphy"
    },

]

const videoReviews = [
    {
        videoPath: "/VibesReview.mp4",
        name: "Wisdom & Esther",
        description: "Wedding Photography Client"
    },
    {
        videoPath: "/VibesReview2.mp4",
        name: "Blessing & Samuel",
        description: "Wedding Photography Client"
    },
    // {
    //     videoPath: "/videos/review-3.mp4",
    //     name: "James & Amanda",
    //     description: "Engagement Session"
    // },
]

const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Vibes Effect Media",
    "image": "https://vibeseffectmedia.com/logo.png",
    "description": "Nigeria's premier corporate visual documentation partner, specializing in professional coverage of corporate events, training programs, CSR initiatives, and brand storytelling.",
    "address": {
        "@type": "PostalAddress",
        "addressCountry": "Nigeria"
    },
    "url": "https://vibeseffectmedia.com",
    "telephone": "+234 812 345 6789",
    "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
    },
    "sameAs": [
        "https://www.instagram.com/vibeseffectstudio/profilecard/?igsh=M3NzeG9ienZvbG9k",
        "https://www.linkedin.com/company/vibes-effect-media/",
        "https://x.com/vibes_effects"
    ],
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Corporate Visual Services",
        "itemListElement": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Corporate Events & Conferences",
                    "description": "Professional coverage of board meetings, summits, AGMs, product launches, and corporate conferences with same-day teasers."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Training & Capacity-Building Programs",
                    "description": "Professional training and capacity-building programs for organizations and individuals"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "CSR & Impact Storytelling",
                    "description": "Professional CSR and impact storytelling services for organizations and individuals"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Corporate Headshots",
                    "description": "Professional corporate headshot photography"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Event Photography",
                    "description": "Corporate and social event photography coverage"
                }
            }
        ]
    }
};

export default function Testimonials() {
    return (
        <main>

            <SEO
                title="Testimonials - Professional Photography Services"
                description="Vibes Effect Media offers professional photography services in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage. Where Stories Find Their Vibe."
                keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
                url="/testimonials"
                structuredData={structuredData}
            />

            <Hero title="Client Testimonials" description="Hear what our clients have to say about their experience" />


            <section className="bg-slate-50 px-6 text-blue-700 py-24 md:px-20">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-12 text-center">
                        <span className="header-subtitle">Testimonials</span>
                        <h2 className="text-3xl font-semibold tracking-tight text-blue-700 md:text-5xl">What Our Clients Say</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        {testimonials.map((testimonial, index) => (
                            <div className="flex flex-col justify-between border-l border-slate-300/60 p-10" key={index}>
                                <p className="mb-8 text-md md:text-2xl italic leading-9 text-blue-700 md:text-2xl">
                                    "{testimonial.quote}"
                                </p>
                                <div>
                                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-blue-700">{testimonial.name}</p>
                                    <p className="text-sm text-blue-600">{testimonial.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white px-6 py-24 md:px-20">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12 text-center">
                        <span className="header-subtitle">Video Reviews</span>
                        <h2 className="text-3xl font-semibold tracking-tight text-blue-700 md:text-5xl">Hear From Our Clients</h2>
                        <p className="mt-4 text-lg text-slate-600">Real stories, real emotions - straight from the source</p>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {videoReviews.map((review, index) => (
                            <div key={index} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="relative bg-slate-900 pb-[56.25%]">
                                    <video
                                        className="absolute inset-0 w-full h-full /object-cover"
                                        controls
                                        controlsList="nodownload"
                                    >
                                        <source src={review.videoPath} type="video/mp4" />
                                        Your browser does not support the video tag.
                                    </video>
                                </div>
                                <div className="p-6 bg-slate-50">
                                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">{review.name}</p>
                                    <p className="text-xs text-blue-600 mt-1">{review.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Quote2 />

            <CTA />
        </main>
    )
}