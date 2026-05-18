import CTA from "../components/CTA";
import Hero from "../components/Hero"
import SEO from '../components/SEO';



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


export default function Service() {
    return (
        <main>
            <SEO
                title="Service - Professional Photography Services"
                description="Vibes Effect Media offers professional photography services in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage. Where Stories Find Their Vibe."
                keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
                url="/services"
                structuredData={structuredData}
            />


            <Hero title="Our Services" description="Preserving Stories that matter" backgroundUrl="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799454/DAY_1_PRADO_POWER_2026_RETREAT_77_thuzja.jpg" />


            <section className="max-w-7xl text-blue-700 mx-auto px-4 sm:px-7 py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
                    <div className="md:col-span-5 p-5 order-2 md:order-1">
                        <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-2 block">01</span>
                        <h2 className="text-4xl md:text-6xl font-serif">Weddings</h2>
                        <p className="mb-10 text-xl">
                            We document weddings, prewedding sessions, anniversaries, and love stories with authenticity, elegance, and emotion, preserving moments couples can relive forever.
                        </p>
                        <a href="/portfolio#weddings" className="flex items-center gap-4 text-deep-navy font-label-md text-label-md tracking-wider uppercase border-b border-outline-variant pb-2 w-fit cursor-pointer hover:border-secondary transition-colors group">
                            View Love Stories
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </a>
                    </div>
                    <div className="md:col-span-7 order-1 md:order-2">
                        <div className="aspect-[4/5] md:aspect-[16/10] overflow-hidden">
                            <img className="w-full h-full object-cover" data-alt="Wedding Image" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790491/WISEST_WEDDING_RECEPTION_PICTURE_143_cfu7mv.jpg" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl text-blue-700 mx-auto px-4 sm:px-7 py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
                    <div className="md:col-span-7">
                        <div className="aspect-[4/5] md:aspect-[16/10] overflow-hidden">
                            <img className="w-full h-full object-cover" data-alt="Portrait" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790575/VIB_4629_axdu7v.jpg" />
                        </div>
                    </div>
                    <div className="md:col-span-5 p-5">
                        <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-2 block">02</span>
                        <h2 className="text-4xl md:text-6xl font-serif">Events</h2>
                        <p className="mb-10 text-xl">
                            We capture corporate events, birthdays, celebrations, conferences, launches, and special gatherings with clean, professional, and story-driven visuals.
                        </p>
                        <a href="/portfolio#events" className="flex items-center gap-4 text-deep-navy font-label-md text-label-md tracking-wider uppercase border-b border-outline-variant pb-2 w-fit cursor-pointer hover:border-secondary transition-colors group">
                            Event Portfolio
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </a>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl text-blue-700 mx-auto px-4 sm:px-7 py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
                    <div className="md:col-span-5 order-2 p-5 md:order-1">
                        <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-2 block">03</span>
                        <h2 className="text-4xl md:text-6xl font-serif">Portraits</h2>
                        <p className="mb-10 text-xl">
                            From professional headshots to personal and creative portraits, we create timeless images that reflect confidence, personality, identity, and professionalism.
                        </p>
                        <a href="/portfolio#portraits" className="flex items-center gap-4 text-deep-navy font-label-md text-label-md tracking-wider uppercase border-b border-outline-variant pb-2 w-fit cursor-pointer hover:border-secondary transition-colors group">
                            View Portrait Gallery
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </a>
                    </div>
                    <div className="md:col-span-7 order-1 md:order-2">
                        <div className="aspect-[4/5] md:aspect-[16/10] overflow-hidden">
                            <img className="w-full h-full object-cover object-center" data-alt="Portrait" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778881161/PP_2026_RETREAT_DAY_2_25_zcjsvd.jpg" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 text-blue-500 bg-gray-100 h-[80dvh] flex items-center justify-center">
                <span className="max-w-4xl p-3 text-center">
                    <h2 className="text-4xl sm:text-6xl font-bold mb-4 font-noto">"Memories may pass, but stories live forever."</h2>
                    <p className="text-sm text-gray-700/ italic font-manrope">A single image can preserve emotion, strengthen memory, communicate identity, and become part of a personal or family legacy. That is why we approach photography with depth, care, and purpose. Because years from now, these moments will matter even more.</p>
                </span>

            </section>

            
            <section className="max-w-7xl text-blue-700 mx-auto px-4 sm:px-7 py-16">
                <div className="text-center md:text-left">
                    <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-2 block">The Journey</span>
                    <h2 className="text-2xl md:text-6xl font-serif font-bold">Client Experience</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-4 max-w-xl">From your first interaction to the final delivery, we ensure a seamless and thoughtful process designed to make you feel seen and valued.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                    <div className="p-8 border-l border-outline-variant bg-white/50">
                        <span className="font-display-lg text-headline-md text-outline-variant block mb-4">01</span>
                        <h3 className="font-headline-md text-headline-md text-deep-navy mb-4">Discovery</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">We start with a consultation to understand your vision, your story, and the intentional moments you want to preserve.</p>
                    </div>
                    <div className="p-8 border-l border-outline-variant bg-white/50">
                        <span className="font-display-lg text-headline-md text-outline-variant block mb-4">02</span>
                        <h3 className="font-headline-md text-headline-md text-deep-navy mb-4">The Session</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">We create a comfortable environment where you can be yourself. We don't just show up with cameras; we show up with intention.</p>
                    </div>
                    <div className="p-8 border-l border-outline-variant bg-white/50">
                        <span className="font-display-lg text-headline-md text-outline-variant block mb-4">03</span>
                        <h3 className="font-headline-md text-headline-md mb-4">The Legacy</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">Meticulous post-production ensures every frame carries meaning, delivered through a professional digital gallery experience.</p>
                    </div>
                </div>
            </section>

            <CTA />

        </main>
    )
}