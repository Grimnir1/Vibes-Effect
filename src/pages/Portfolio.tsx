import { useState, useEffect } from "react";
import Hero from "../components/Hero"
import SEO from "../components/SEO"
import CountUp from "../components/CountUp";
import CTA from "../components/CTA";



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

const weddingImages = [
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790487/WISEST_WEDDING_RECEPTION_PICTURE_20_iwn14p.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790489/WISEST_WEDDING_RECEPTION_PICTURE_150_pgju49.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790492/COUPLES-PORTRAITS-_65_ndtl0z.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790484/WISEST_WEDDING_RECEPTION_PICTURE_160_xotj84.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790489/WISEST_WEDDING_RECEPTION_PICTURE_150_pgju49.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790491/WISEST_WEDDING_CHURCH_PICTURES_54_qon5ic.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790483/WISEST_WEDDING_RECEPTION_PICTURE_156_xbjznk.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790484/WISEST_WEDDING_RECEPTION_PICTURE_160_xotj84.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790485/WISEST_WEDDING_RECEPTION_PICTURE_161_m4hon7.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790487/WISEST_WEDDING_RECEPTION_PICTURE_20_iwn14p.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790492/COUPLES_PORTRAITS_60_mikykg.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790492/COUPLES_PORTRAITS_56_g6gzrc.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790506/COUPLES_PORTRAITS_7_yhv3vh.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790499/COUPLES_PORTRAITS_32_fr3qfd.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790497/COUPLES_PORTRAITS_26_tinrs7.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790499/COUPLES_PORTRAITS_10_kh7fw8.jpg",
];
const eventImages = [
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778880922/BOVI-NO-STRINGS-ATTACHED-EVENT-_57_xxu9fp.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778880921/BOVI-NO-STRINGS-ATTACHED-EVENT-_103_gnkiym.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790575/VIB_4625_vhazst.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799449/DAY_1_PRADO_POWER_2026_RETREAT_4_xzv55n.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834109/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-36_wktopl.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834091/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-10_dvzava.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834098/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-15_kxoomm.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834102/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834106/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-2_kfejtp.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778881161/PP_2026_RETREAT_DAY_2_25_zcjsvd.jpg"

];

const eventThumbnails = [
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790606/ATUNLESE_EDWARD_PORTFOLIO_01_s1wzh6.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790612/ATUNLESE_EDWARD_PORTFOLIO_14_wcl8aw.jpg",
];

const portraitImages = [
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101887/VIB_4400_mmucta.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101888/MRS-FOLUKE-OLAJIDE-PORTRAIT-4-35b74d58-1000_oksspw.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101901/MISS-GLORY-PORTAIT-1_qyttvm.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101902/MISS-ADUN-PORTRAIT-3_atx24f.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1779101906/VIB_4383_ha8r0c.jpg",

    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835968/MR-ONIFADE-PORTRAIT-3a-6ef9cb71-2500_bymwbr.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835969/VIB_0816_z6luxl.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778881161/PP_2026_RETREAT_DAY_2_25_zcjsvd.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835970/VIB_1140_wbw3dk.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835970/VIB_1140_wbw3dk.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835968/hh4-cc8c4b99-2500_kvf16j.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778806996/ANABELLE-OKWONG-PORTRAIT-2_xt14n5.jpg",
    "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835968/hh_1_a6xjgu.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835970/VIBES-4_o0t192.jpg",
    // "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835970/VIBES-4_o0t192.jpg"
    
    
];

export default function Portfolio() {
    const [activeFilter, setActiveFilter] = useState<"all" | "weddings" | "events" | "portraits">("all");

    useEffect(() => {
        const valid = ["all", "weddings", "events", "portraits"];
        const applyHash = () => {
            if (typeof window === "undefined") return;
            const hash = window.location.hash.replace("#", "");
            if (hash && valid.includes(hash)) {
                setActiveFilter(hash as any);
            }
        };

        applyHash();
        window.addEventListener("hashchange", applyHash);
        return () => window.removeEventListener("hashchange", applyHash);
    }, []);

    return (
        <main>
            <SEO
                title="Portfolio - Professional Photography Services"
                description="Vibes Effect Media offers professional photography services in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage. Where Stories Find Their Vibe."
                keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
                url="/portfolio"
                structuredData={structuredData}
            />

            <Hero title="Our Portfolio" description="Explore our diverse portfolio" backgroundUrl="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778081241/tea2_arvxno.webp" />

            <div className="flex justify-center text-blue-700 px-margin p-6/ mb-section-gap overflow-x-auto pt-4 pb-4 gap-3">
                <button
                    type="button"
                    onClick={() => { setActiveFilter("all"); if (typeof window !== "undefined") window.location.hash = "all"; }}
                    aria-pressed={activeFilter === "all"}
                    className={`px-3 py-2 text-sm md:text-lg rounded-full transition-colors ${activeFilter === "all" ? "bg-blue-700 text-white" : "bg-transparent hover:bg-blue-100"}`}
                >
                    All
                </button>
                <button
                    type="button"
                    onClick={() => { setActiveFilter("weddings"); if (typeof window !== "undefined") window.location.hash = "weddings"; }}
                    aria-pressed={activeFilter === "weddings"}
                    className={`px-3 py-2 text-sm md:text-lg rounded-full transition-colors ${activeFilter === "weddings" ? "bg-blue-700 text-white" : "bg-transparent hover:bg-blue-100"}`}
                >
                    Weddings
                </button>
                <button
                    type="button"
                    onClick={() => { setActiveFilter("events"); if (typeof window !== "undefined") window.location.hash = "events"; }}
                    aria-pressed={activeFilter === "events"}
                    className={`px-3 py-2 text-sm md:text-lg rounded-full transition-colors ${activeFilter === "events" ? "bg-blue-700 text-white" : "bg-transparent hover:bg-blue-100"}`}
                >
                    Events
                </button>
                <button
                    type="button"
                    onClick={() => { setActiveFilter("portraits"); if (typeof window !== "undefined") window.location.hash = "portraits"; }}
                    aria-pressed={activeFilter === "portraits"}
                    className={`px-3 text-sm md:text-lg py-2 rounded-full transition-colors ${activeFilter === "portraits" ? "bg-blue-700 text-white" : "bg-transparent hover:bg-blue-100"}`}
                >
                    Portraits
                </button>
            </div>

            {(activeFilter === "all") && (
                <div>
                    <section className="max-w-7xl mx-auto text-blue-700">
                        <div className="grid grid-cols-1 p-5 md:grid-cols-12 gap-gutter items-end mb-stack-lg">
                            <div className="md:col-span-7">
                                <h2 className="font-serif text-4xl md:text-6xl">Weddings</h2>
                                <p className="font-mono text-xl">
                                    We document weddings, prewedding sessions, anniversaries, and love stories with authenticity, elegance, and emotion, preserving moments couples can relive forever.
                                </p>
                            </div>
                            <div className="md:col-span-7 h-px bg-outline-variant/30 mb-4 hidden md:block"></div>
                        </div>
                        <div className="layout-container">
                            {weddingImages.slice(0, 3).map((src, index) => (
                                <div key={index} className="md:col-span-2 group cursor-pointer">
                                    {/* <div className="aspect-video overflow-hidden mb-stack-sm"> */}
                                    <img src={src} alt={`Wedding ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                // </div>
                            ))}
                        </div>
                    </section>

                    <section className="max-w-7xl mx-auto text-blue-700">
                        <div className="max-w-container-max p-5 mx-auto">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-stack-md mb-stack-lg">
                                <div className="max-w-2xl mb-3">
                                    <h2 className="font-serif text-4xl md:text-6xl">Events</h2>
                                    <p className="font-mono text-xl">
                                        We capture corporate events, birthdays, celebrations, conferences, launches, and special gatherings with clean, professional, and story-driven visuals.
                                    </p>
                                </div>
                                {/* <div className="flex gap-stack-sm">
                                    <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                        <span className="material-symbols-outlined">arrow_back</span>
                                    </button>
                                    <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </button>
                                </div> */}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                                <div className="md:col-span-2 group cursor-pointer">
                                    <div className="aspect-video overflow-hidden mb-stack-sm">
                                        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Walk For inclusion" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790575/VIB_4625_vhazst.jpg" />
                                    </div>
                                    <h3 className="font-headline-md text-headline-md text-primary font-serif">Walk for Inclusion</h3>
                                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Social Event</p>
                                </div>
                                <div className="group cursor-pointer">
                                    <div className="aspect-[3/4]/ overflow-hidden mb-stack-sm">
                                        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Prado Power" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799449/DAY_1_PRADO_POWER_2026_RETREAT_4_xzv55n.jpg" />
                                    </div>
                                    <h3 className="font-headline-md text-headline-md text-primary font-serif">Prado Power Retreat</h3>
                                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Corporate Retreat</p>
                                </div>
                                <div className="group cursor-pointer">
                                    <div className="aspect-[3/4] overflow-hidden mb-stack-sm">
                                        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="International Tea Fest" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834110/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-37_hznzhr.jpg" />
                                    </div>
                                    <h3 className="font-headline-md text-headline-md text-primary font-serif">International Tea Fest</h3>
                                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Social Event</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="max-w-7xl mx-auto mt-10 text-blue-700">
                        <div className="flex flex-col md:flex-row gap-section-gap items-center">
                            <div className="w-full md:w-1/2">
                                <div className="relative">
                                    <div className="absolute -top-12 -left-12 w-64 h-64 border border-outline-variant/30 -z-10 hidden md:block"></div>
                                    <img className="w-full aspect-[4/5] object-cover grayscale/ hover:grayscale-0 transition-all duration-1000 shadow-xl" data-alt="portraits" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778835968/MR-ONIFADE-PORTRAIT-3a-6ef9cb71-2500_bymwbr.jpg" />
                                </div>
                            </div>
                            <div className="w-full p-5 md:p-20 md:w-1/2">
                                <span className="font-label-md text-label-md uppercase tracking-widest text-secondary mb-stack-sm block">Personal <span className="font-serif">&</span> Professional</span>
                                <h2 className="font-serif text-4xl md:text-6xl">Portraits</h2>
                                <p className="font-mono text-xl mb-5">
                                    From professional and corporate headshots to personal and creative portraits, we create timeless images that reflect confidence, personality, identity, and professionalism.
                                </p>
                                <div className="grid grid-cols-2 gap-stack-md">
                                    <div className="border-l-2 border-primary pl-stack-md p-5 ">
                                        <h4 className="font-mono text-3xl"><CountUp value="100+" duration={4000} /></h4>
                                        <p className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Faces Captured</p>
                                    </div>
                                    <div className="border-l-2 p-5">
                                        <h4 className="font-mono text-3xl"><CountUp value="100%" duration={4000} /></h4>
                                        <p className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Authentic Stories</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}

            {(activeFilter === "weddings") && (
                <section className="max-w-7xl mx-auto text-blue-700">
                    <div className="grid grid-cols-1 p-5 md:grid-cols-12 gap-gutter items-end mb-stack-lg">
                        <div className="md:col-span-7">
                            <h2 className="font-serif text-4xl md:text-6xl">Weddings</h2>
                            <p className="font-mono text-xl">
                                We document weddings, prewedding sessions, anniversaries, and love stories with authenticity, elegance, and emotion, preserving moments couples can relive forever.
                            </p>
                        </div>
                        <div className="md:col-span-7 h-px bg-outline-variant/30 mb-4 hidden md:block"></div>
                    </div>
                    <div className="layout-container">
                        {weddingImages.map((src, index) => (
                            <div key={index} className="md:col-span-2 group cursor-pointer">
                                {/* <div className="aspect-video overflow-hidden mb-stack-sm"> */}
                                <img src={src} alt={`Wedding ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                            </div>
                            // </div>
                        ))}
                    </div>
                </section>
            )}

            {(activeFilter === "events") && (
                <section className="max-w-7xl mx-auto text-blue-700">
                    <div className="max-w-container-max p-5 mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-stack-md mb-stack-lg">
                            <div className="max-w-2xl">
                                <h2 className="font-serif text-4xl md:text-6xl">Events</h2>
                                <p className="font-mono text-xl">
                                    We capture corporate events, birthdays, celebrations, conferences, launches, and special gatherings with clean, professional, and story-driven visuals.
                                </p>
                            </div>
                        </div>
                        <div className="layout-container">
                            {eventImages.map((src, index) => (
                                <div key={index} className="md:col-span-2 group cursor-pointer">
                                    {/* <div className="aspect-video overflow-hidden mb-stack-sm"> */}
                                    <img src={src} alt={`Event ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                // </div>
                            ))}
                        </div>
                        <div>
                            {eventThumbnails.map((src, index) => (
                                <div key={index} className="md:col-span-2 group cursor-pointer">
                                    {/* <div className="aspect-video overflow-hidden mb-stack-sm"> */}
                                    <img src={src} alt={`Event ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                // </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {(activeFilter === "portraits") && (
                <section className="max-w-7xl mx-auto text-blue-700">
                    <div className="flex flex-col /md:flex-row gap-section-gap items-center">

                        <div className="w-full p-5 md:p-20 md:w-1/2">
                            <span className="font-label-md text-label-md uppercase tracking-widest text-secondary mb-stack-sm block">Personal <span className="font-serif">&</span> Professional</span>
                            <h2 className="font-serif text-4xl md:text-6xl">Portraits</h2>
                            <p className="font-mono text-xl mb-5">
                                From professional and corporate headshots to personal and creative portraits, we create timeless images that reflect confidence, personality, identity, and professionalism.
                            </p>
                            <div className="grid grid-cols-2 gap-stack-md">
                                <div className="border-l-2 border-primary pl-stack-md p-5 ">
                                    <h4 className="font-mono text-3xl"><CountUp value="100+" duration={4000} /></h4>
                                    <p className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Faces Captured</p>
                                </div>
                                <div className="border-l-2 p-5">
                                    <h4 className="font-mono text-3xl"><CountUp value="100%" duration={4000} /></h4>
                                    <p className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Authentic Stories</p>
                                </div>
                            </div>
                        </div>

                        <div className="layout-container">
                            {portraitImages.map((src, index) => (
                                <div key={index} className="md:col-span-2 group cursor-pointer">
                                    {/* <div className="aspect-video overflow-hidden mb-stack-sm"> */}
                                        <img src={src} alt={`Portrait ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                     </div>
                                // </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CTA></CTA>
        </main>

    )
}