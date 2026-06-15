import SEO from '../components/SEO';
import Hero from "../components/Hero";
import CTA from '../components/CTA';
import { Quote2 } from '../components/Quote';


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
                        <span className="header-subtitle">The Narrative</span>
                        <h1 className="text-header-lg ">Our Story</h1>
                        <div className="font-body-lg text-body-lg text-on-surface-variant max-w-xl space-y-6">
                            <p>Vibes Effect Media is an intentional storytelling photography company dedicated to capturing moments that matter and turning them into lasting visual assets. We believe photography is more than images, it is communication, memory, identity, and legacy. From weddings to corporate events and brand storytelling, we document experiences with clarity, emotion, and purpose. Every frame we create is designed to speak long after the moment has passed.</p>
                            <p>In a fast-moving world where experiences are easily forgotten, we help individuals, couples, and organizations hold on to moments that deserve to be remembered for years to come. Every session, event, and story we document is approached with creativity, professionalism, and purpose.</p>
                            <p className="playfair text-accent-dark italic">We are not just photographers. We are storytellers with cameras.</p>
                        </div>
                    </div>
                    <div className="col-span-12 md:col-span-6 relative">
                        <div className="aspect-4/5 bg-surface-container overflow-hidden">
                            <img className="w-full h-full object-cover" alt="Wedding Pic" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790493/COUPLES_PORTRAITS_50_yo8fou.jpg" />
                        </div>
                        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary-fixed opacity-10 -z-10"></div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mt-12 mb-12 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="bg-blue-500 text-white p-9 md:p-16 flex flex-col justify-center text-paper-white">
                        <span className="header-subtitle">Direction</span>
                        <h2 className="section-header">Mission</h2>
                        <p className="font-body-lg text-body-lg opacity-90 leading-relaxed">Our mission is to provide you with enjoyable photography experiences and high-quality images through excellent service, innovation, and storytelling.</p>
                    </div>
                    <div className="bg-gray-100 text-blue-500 p-9 md:p-16 flex flex-col justify-center md:border-l">
                        <h2 className="section-header">Vision</h2>
                        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                            Our vision is to become a leading media brand in Nigeria by 2030, known for creatively capturing and preserving special memories, while building a visual archive that celebrates individual, family and organization stories across generations
                        </p>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto text-blue-500">
                <div className="text-center mt-16 mb-16 md:mt-24">
                    <span className="header-subtitle">Our Foundation</span>
                    <h2 className="text-header-lg">Core Values</h2>
                    <div className="h-1 w-20 bg-deep-navy mx-auto mt-8"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-24">

                    <div className="group">
                        <div className="mb-8 overflow-hidden aspect-video bg-surface-container">
                            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Vibes Images" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834104/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-19_nv9oek.jpg" />
                        </div>
                        <div className="p-4 md:p-0">
                            <div className="flex items-baseline gap-4 mb-4">
                                <span className="text-header-lg text-accent-gold/50">01</span>
                                <h3 className="section-header">Intentionality</h3>
                            </div>
                            <p className=" font-family-noto text-accent-dark">We approach every image with purpose, ensuring each frame communicates meaning, emotion, and story.</p>
                        </div>
                    </div>

                    <div className="group">
                        <div className="mb-8 overflow-hidden aspect-video bg-surface-container">
                            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Vibes3." src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799431/DAY_1_PRADO_POWER_2026_RETREAT_11_v2gdnr.jpg" />
                        </div>
                        <div className="p-4 md:p-0">
                            <div className="flex items-baseline gap-4  mb-4">
                                <span className="text-header-lg text-accent-gold/50">02</span>
                                <h3 className="section-header">Excellence</h3>
                            </div>
                            <p className="font-family-noto text-accent-dark">We are committed to delivering high-quality photography experiences through creativity, professionalism, and attention to detail.</p>
                        </div>
                    </div>

                    <div className="group">
                        <div className="mb-4 overflow-hidden aspect-video bg-surface-container">
                            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Vibes4" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834112/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-74_bsjjtu.jpg" />
                        </div>
                        <div className='p-4 md:p-0'>

                            <div className="flex items-baseline gap-4 mb-4">
                                <span className="text-header-lg text-accent-gold/50">03</span>
                                <h3 className="section-header">Integrity</h3>
                            </div>
                            <p className="font-family-noto text-accent-dark">We honour trust, communication, professionalism, and every story entrusted to us.</p>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 md:gap-y-24 md:mt-24 max-w-5xl mx-auto">

                    <div className="group p-4 md:p-0">
                        <div className="flex items-baseline gap-4 mb-4">
                            <span className="text-header-lg text-accent-gold/50">04</span>
                            <h3 className="section-header">Emotion</h3>
                        </div>
                        <p className="font-family-noto text-accent-dark">We believe the best photographs are the ones that make people feel something deeply and genuinely.</p>
                    </div>

                    <div className="group p-4 md:p-0 mb-10/">
                        <div className="flex items-baseline gap-4 mb-4">
                            <span className="text-header-lg text-accent-gold/50">05</span>
                            <h3 className="section-header">Consistency</h3>
                        </div>
                        <p className="font-family-noto text-accent-dark">We are committed to showing up with the same passion, professionalism, and quality every single time.</p>
                    </div>
                </div>
            </section>

            {/* <section className="h-[70dvh] mx-auto bg-gray-100 flex items-center text-center">
                <div className="max-w-4xl mx-auto">
                    <p className="font-headline text-4xl md:text-7xl text-blue-500 italic mt-12 mb-12">"Every frame we create is intentional. Every image carries meaning. Every story matters."</p>
                </div>
            </section> */}

            <section className="max-w-7xl mx-auto my-24">
                <div className="text-center mb-16 md:mb-24">
                    <span className="header-subtitle">Recognition</span>
                    <h2 className="text-header-lg text-blue-500">Awards & Recognition</h2>
                    <div className="h-1 w-20 bg-deep-navy mx-auto mt-8"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="flex justify-center md:justify-end">
                        <div className="aspect-4/5 max-w-sm overflow-hidden rounded-lg shadow-2xl">
                            <img 
                                className="w-full h-full object-cover" 
                                alt="Best Photographer Award - Nest GEN RESCO Program" 
                                src="/Award.png" 
                            />
                        </div>
                    </div>
                    
                    <div className="text-blue-500 p-5">
                        <h3 className="section-header mb-6">Best Photographer Award</h3>
                        <div className="space-y-4">
                            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                                We are honored to receive the <span className="font-semibold text-accent-gold">Best Photographer Award</span> from the Nest GEN RESCO Program. This recognition is a testament to our unwavering commitment to excellence, creativity, and professional storytelling.
                            </p>
                            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                                This award reflects not just technical skill, but our passion for capturing authentic moments and transforming them into compelling visual narratives that resonate with audiences and stand the test of time.
                            </p>
                            <p className="text-sm text-accent-gold italic mt-6">
                                September 2025
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Quote2 />

            <CTA />
        </>
    );
}

