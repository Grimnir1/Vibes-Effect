import SEO from '../components/SEO';
import Hero from "../components/Hero";
import CTA from '../components/CTA';
import Typewriter from '../assets/Typewriter';

// import { LinkButton, LinkButton2 } from '../assets/Button';

export default function AboutUs() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "mainEntity": {
            "@type": "Organization",
            "name": "Vibes Effect Media",
            "description": "Professional corporate visual storytelling and documentation service provider, specializing in corporate events, training programs, CSR initiatives, brand storytelling, and project documentation across Nigeria.",
            "foundingDate": "2020",
            "address": {
                "@type": "PostalAddress",
                "addressCountry": "Nigeria"
            },
            "url": "https://vibeseffectmedia.com",
            "logo": "https://vibeseffectmedia.com/logo.png",
            "slogan": "Transforming Corporate Narratives Through Visual Excellence",
            "makesOffer": [
                "Corporate Events & Conferences Coverage",
                "Training & Capacity-Building Documentation",
                "CSR & Impact Storytelling",
                "Corporate Branding & Communication",
                "Project Documentation & Reporting"
            ],
            "areaServed": "Nigeria",
            "knowsAbout": [
                "Corporate Photography",
                "Event Documentation",
                "Brand Storytelling",
                "Impact Documentation",
                "Corporate Communication"
            ]
        }
    };

    return (
        <>
            <SEO
                title="About Us - Corporate Visual Storytellers"
                description="Vibes Effect Media is Nigeria's premier media consultancy company, specializing in professional coverage of corporate events, training programs, and CSR initiatives. We transform business narratives into compelling visual stories."
                keywords="corporate events Nigeria, business event coverage, corporate photography, executive portraits, training documentation, CSR storytelling, brand communication, project documentation, corporate visual content, Nigeria business photography"
                url="/about"
                structuredData={structuredData}
            />
            <Hero
                title="About Vibes Effect Media"
            // description="At Vibes Effect Media, we are passionate about capturing the unique frequency of your corporate story through high-end media production. With a focus on professionalism, creativity, and storytelling excellence, we specialize in transforming your business narratives into compelling visual stories that resonate with your audience."
            />


            <section className="text-blue-500">
                <div className="grid grid-cols-12   items-center">
                    <div className="col-span-12 md:col-span-6 mb-stack-lg p-8 md:p-40 md:mb-0">
                        <span className="font-medium text-sm text-secondary uppercase tracking-[0.2em] block mb-4">The Narrative</span>
                        <h1 className="font-bold text-5xl md:text-7xl mb-8 ">Our Story</h1>
                        <div className="font-body-lg text-body-lg text-on-surface-variant max-w-xl space-y-6">
                            <p>Vibes Effect Media is a storytelling photography company dedicated to documenting meaningful moments with depth, emotion, and intentionality. We believe photography is more than taking beautiful pictures. It is about preserving memories, communicating identity, and creating visual stories that remain valuable long after the moment has passed.</p>
                            <p>In a fast-moving world where experiences are easily forgotten, we help individuals, couples, and organizations hold on to moments that deserve to be remembered for years to come. Every session, event, and story we document is approached with creativity, professionalism, and purpose.</p>
                            <p className="playfair italic">We are not just photographers. We are storytellers with cameras.</p>
                        </div>
                    </div>
                    <div className="col-span-12 md:col-span-6 relative">
                        <div className="aspect-[4/5] bg-surface-container overflow-hidden">
                            <img className="w-full h-full object-cover" alt="Wedding Pic" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790493/COUPLES_PORTRAITS_50_yo8fou.jpg" />
                        </div>
                        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary-fixed opacity-10 -z-10"></div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mt-12 mb-12 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="bg-blue-500 text-white p-9 md:p-16 flex flex-col justify-center text-paper-white">
                        <span className="font-label-md uppercase tracking-[0.2em] text-secondary-container mb-6/">Direction</span>
                        <h2 className="font-headline-lg text-headline-lg mb-8">Mission</h2>
                        <p className="font-body-lg text-body-lg opacity-90 leading-relaxed">
                            To help individuals, couples, and organizations preserve meaningful moments through intentional storytelling photography that communicates emotion, value, and impact.
                        </p>
                    </div>
                    <div className="bg-gray-100 text-blue-500 p-9 md:p-16 flex flex-col justify-center md:border-l">
                        <h2 className="font-headline-lg text-headline-lg mb-8">Vision</h2>
                        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                            To become one of Africa’s leading storytelling photography brands, known for creating timeless visual stories that preserve memory, identity, and culture.
                        </p>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto text-blue-500">
                <div className="text-center mt-16 mb-16 md:mt-24">
                    <span className="font-label-md text-secondary uppercase tracking-[0.3em] block mb-4">Our Foundation</span>
                    <h2 className="font-noto font-bold text-4xl md:text-7xl">Core Values</h2>
                    <div className="h-1 w-20 bg-deep-navy mx-auto mt-8"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-24">

                    <div className="group">
                        <div className="mb-8 overflow-hidden aspect-video bg-surface-container">
                            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Vibes Images" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790592/VIB_4492_yd6lla.jpg" />
                        </div>
                        <div className="p-4 md:p-0">
                            <div className="flex items-baseline gap-4 mb-4">
                                <span className="font-display-lg text-headline-lg text-gray-200">01</span>
                                <h3 className="font-headline-md text-headline-md text-deep-navy">Intentionality</h3>
                            </div>
                            <p className="font-body-md text-body-md text-on-surface-variant">We approach every image with purpose, ensuring each frame communicates meaning, emotion, and story.</p>
                        </div>
                    </div>

                    <div className="group">
                        <div className="mb-8 overflow-hidden aspect-video bg-surface-container">
                            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Vibes3." src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799431/DAY_1_PRADO_POWER_2026_RETREAT_11_v2gdnr.jpg" />
                        </div>
                        <div className="p-4 md:p-0">
                            <div className="flex items-baseline gap-4 mb-4">
                                <span className="font-display-lg text-headline-lg text-gray-200">02</span>
                                <h3 className="font-headline-md text-headline-md text-deep-navy">Excellence</h3>
                            </div>
                            <p className="font-body-md text-body-md text-on-surface-variant">We are committed to delivering high-quality photography experiences through creativity, professionalism, and attention to detail.</p>
                        </div>
                    </div>

                    <div className="group">
                        <div className="mb-4 overflow-hidden aspect-video bg-surface-container">
                            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Vibes4" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790601/VIB_4366_vlagqq.jpg" />
                        </div>
                        <div className='p-4 md:p-0'>

                        <div className="flex items-baseline gap-4 mb-4">
                            <span className="font-display-lg text-headline-lg text-gray-200">03</span>
                            <h3 className="font-headline-md text-headline-md text-deep-navy">Integrity</h3>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant">We honour trust, communication, professionalism, and every story entrusted to us.</p>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 mt-24 max-w-5xl mx-auto">

                    <div className="group p-4 md:p-0">
                        <div className="flex items-baseline gap-4 mb-4">
                            <span className="font-display-lg text-headline-lg text-gray-200">04</span>
                            <h3 className="font-headline-md text-headline-md text-deep-navy">Emotion</h3>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant">We believe the best photographs are the ones that make people feel something deeply and genuinely.</p>
                    </div>

                    <div className="group p-4 md:p-0 mb-10">
                        <div className="flex items-baseline gap-4 mb-4">
                            <span className="font-display-lg text-headline-lg text-gray-200">05</span>
                            <h3 className="font-headline-md text-headline-md text-deep-navy">Consistency</h3>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant">We are committed to showing up with the same passion, professionalism, and quality every single time.</p>
                    </div>
                </div>
            </section>

            <section className="h-[70dvh] mx-auto bg-gray-100 flex items-center text-center">
                <div className="max-w-4xl mx-auto">
                    <p className="font-headline text-4xl md:text-7xl text-blue-500 italic mt-12 mb-12">"Every frame we create is intentional. Every image carries meaning. Every story matters."</p>
                    {/* <button className="border-b-2 border-deep-navy font-label-md uppercase tracking-widest text-deep-navy pb-2 hover:text-secondary hover:border-secondary transition-all">
                        Start Your Story
                    </button> */}
                </div>
            </section>


            <CTA />
        </>
    );
}

