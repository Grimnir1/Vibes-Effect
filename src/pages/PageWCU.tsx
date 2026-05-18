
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


export default function PageWCU() {
    return (
        <main className="bg-white text-blue-700">
            <SEO
                title="Why Chose Us - Professional Photography Services"
                description="Vibes Effect Media offers professional photography services in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage. Where Stories Find Their Vibe."
                keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
                url="/portfolio"
                structuredData={structuredData}
            />

            <Hero title="Why You Chose Us" description="Beyond the frame, Into the emotion" />
            {/* Feature Pillar 1: Meaning (Asymmetric Left) */}
            <section className="grid grid-cols-1 max-w-7xl mx-auto items-center gap-8 px-6 mb-24 md:grid-cols-12 md:px-20">
                <div className="md:col-span-7">
                    <img
                        className="w-full aspect-4/5 object-cover"
                        alt="Tea festival moment"
                        src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834091/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-10_dvzava.jpg"
                    />
                </div>
                <div className="md:col-span-5 md:pl-12">
                    <span className="block mb-3 text-xs font-medium uppercase tracking-[0.22em] text-blue-700">01 / Intentionality</span>
                    <h2 className="mb-5 text-3xl font-semibold leading-tight tracking-tight text-blue-700 md:text-5xl">We Focus on Meaning</h2>
                    <p className="border-l-2 border-slate-300 pl-6 text-base italic leading-8 text-slate-600 md:text-lg">
                        "We do not simply take photographs. We capture emotions, connections, and moments that truly matter."
                    </p>
                </div>
            </section>



            <section className="px-6 mb-24 md:px-20">
                <div className="grid grid-cols-1  max-w-7xl mx-auto gap-8 md:grid-cols-12">
                    {/* Pillar 2: Timeless Visual Assets */}
                    <div className="md:col-span-8 flex min-h-125 flex-col justify-between bg-slate-50 p-8 md:p-12">
                        <div>
                            <span className="block mb-3 text-xs font-medium uppercase tracking-[0.22em] text-blue-700">02 / Longevity</span>
                            <h2 className="mb-5 text-3xl font-semibold leading-tight tracking-tight text-blue-700 md:text-5xl">We Create Timeless Visual Assets</h2>
                            <p className="max-w-md text-base leading-8 text-slate-600 md:text-lg">Our photographs go beyond social media. They become memories, brand assets, legacy pieces, and stories that continue to speak over time.</p>
                        </div>
                        <div className="mt-10">
                            <img
                                className="h-64 w-full object-cover"
                                alt="Photography equipment"
                                src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834099/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-151_rvuwcg.jpg"
                            />
                        </div>
                    </div>
                    {/* Pillar 3: Experience */}
                    <div className="md:col-span-4 flex flex-col justify-center bg-[#071b44] p-8 text-white md:p-12">
                        <span className="block mb-3 text-xs font-medium uppercase tracking-[0.22em] text-sky-200">03 / Connection</span>
                        <h2 className="mb-5 text-2xl font-semibold leading-tight tracking-tight text-white md:text-4xl">We Value Experience</h2>
                        <p className="mb-8 text-sm leading-7 text-white/80 md:text-base">We create an enjoyable and comfortable experience that allows our clients to feel confident, relaxed, and fully present.</p>
                        <div className="h-px w-12 bg-sky-200"></div>
                    </div>
                    {/* Pillar 4: Details */}
                    <div className="md:col-span-6 bg-[#f3efe7] p-8 md:p-12">
                        <img
                            className="mb-5 aspect-square w-full object-cover"
                            alt="Detail shot"
                            src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834103/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-18_hj4crh.jpg"
                        />
                        <span className="block mb-3 text-xs font-medium uppercase tracking-[0.22em] text-blue-700">04 / Precision</span>
                        <h2 className="mb-3 text-2xl font-semibold leading-tight tracking-tight text-blue-700 md:text-3xl">Attention to Details</h2>
                        <p className="text-sm leading-7 text-slate-600 md:text-base">We understand that the most meaningful moments are often the smallest and quietest ones.</p>
                    </div>
                    {/* Pillar 5: Professional Delivery */}
                    <div className="md:col-span-6 relative group overflow-hidden">
                        <img
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            alt="Professional delivery"
                            src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790573/VIB_4656_ua6b8g.jpg"
                        />
                        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-[#071b44]/90 via-[#071b44]/35 to-transparent p-8 md:p-12 text-white">
                            <span className="block mb-3 text-xs font-medium uppercase tracking-[0.22em] text-sky-200">05 / Excellence</span>
                            <h2 className="mb-5 text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">We Deliver Professionally</h2>
                            <p className="max-w-xl text-sm leading-7 text-white/80 md:text-lg">From communication to final delivery, we approach every project with excellence, structure, and professionalism.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 px-6 text-blue-700 py-24 md:px-20">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-12 text-center">
                        <span className="block mb-3 text-xs font-medium uppercase tracking-[0.2em] text-blue-700">Testimonials</span>
                        <h2 className="text-3xl font-semibold tracking-tight text-blue-700 md:text-5xl">What Our Clients Say</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        {testimonials.map((testimonial, index) => (
                            <div className="flex flex-col justify-between border-l border-slate-300/60 p-10" key={index}>
                                <p className="mb-8 text-sm md:text-2xl italic leading-9 text-blue-700 md:text-2xl">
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

            <Quote2 />

            <CTA />
        </main >
    )
}