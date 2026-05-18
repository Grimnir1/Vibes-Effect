// import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
// import Hero from "../components/Hero";
import CTA from '../components/CTA';
import Hero1 from '../components/Hero1';
// import { LinkButtonBlue } from '../assets/Button';
import HomeServices from '../components/HomeServices';
import WhyChoseUs from '../components/WhyChoseUs';
import Stats from '../components/Stats';
import {Quote} from '../components/Quote';




export default function Home() {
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
    return (

        <section className=''>
            <SEO
                title="Home - Professional Photography Services"
                description="Vibes Effect Media offers professional photography services in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage. Where Stories Find Their Vibe."
                keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
                url="/"
                structuredData={structuredData}
            />
            <Hero1 />

            <section id="about" className="py-28 md:py-40 px-6 md:px-10">
                <div className="max-w-7xl mx-auto text-blue-700">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                        <div className="md:col-start-5 md:col-span-8">
                            <p className="text-accent-warm uppercase text-[10px] font-semibold tracking-[0.3em] mb-8">
                                — Our Philosophy
                            </p>
                            <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] mb-12 text-pretty max-w-[28ch]">
                                We believe a single image is a legacy of identity, captured in the
                                quietest moments <span className="italic font-light">between the breaths</span>.
                            </h2>
                            <p className="text-paper/60 text-base md:text-lg leading-relaxed max-w-[52ch] text-pretty">
                                Vibes Effect Media is an intentional storytelling studio. We move
                                away from the loud and the manufactured, seeking instead the
                                authentic elegance of emotion, creativity, and purpose, for
                                weddings, portraits, and the cultural moments that matter.
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            <HomeServices />

            <Stats />

            <WhyChoseUs />
            <Quote />
            <CTA />


        </section>
    )
}