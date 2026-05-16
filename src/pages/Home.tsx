// import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
// import Hero from "../components/Hero";
import CTA from '../components/CTA';
import Hero1 from '../components/Hero1';
import { LinkButtonBlue } from '../assets/Button';
import HomeServices from '../components/HomeServices';
import WhyChoseUs from '../components/WhyChoseUs';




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

            <section className="py-16 text-blue-700 bg-white h-dvh/ flex items-center justify-center">
                <div className="max-w-7xl p-3 mx-auto flex flex-col md:flex-row items-center gap-10">
                    <div className="md:w-[50%] p-5 items-center flex flex-col justify-center">
                        <p className="text-center text-xl md:text-3xl">Vibes Effect Media is an intentional storytelling photography company creating timeless visual experiences for weddings, events, and portraits through emotion, creativity, and purpose.</p>
                        <div className='mt-10'>
                            <LinkButtonBlue text="View Portfolio" href='/portfolio' />   
                        </div>
                    </div>
                    <div className="md:w-[50%]">
                        <img src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799453/DAY_1_PRADO_POWER_2026_RETREAT_6_ghfhvr.jpg" alt="" className="mx-auto rounded-lg shadow-lg w-full object-cover" />
                    </div>
                </div>
            </section>
            
            <section className="py-16 text-blue-500 bg-gray-100 h-[80dvh] flex items-center justify-center">
                <span className="max-w-4xl p-3 text-center">
                    <h2 className="text-4xl sm:text-6xl font-bold mb-4 font-noto">"Memories may pass, but stories live forever."</h2>
                    <p className="text-sm text-gray-700/ italic font-manrope">A single image can preserve a moment and bring it to life again and again, strengthening our memories, communicate an identity and become a part of a legacy.</p>
                </span>

            </section>
            <HomeServices />
            <WhyChoseUs />
            <CTA />


        </section>
    )
}