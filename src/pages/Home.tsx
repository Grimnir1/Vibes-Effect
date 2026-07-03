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
import { createProfessionalServiceStructuredData } from '../lib/siteMeta';




export default function Home() {
    return (

        <section className=''>
            <SEO
                title="Home - Professional Photography Services"
                description="Vibes Effect Media offers professional photography services in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage. Where Stories Find Their Vibe."
                keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
                url="/"
                structuredData={createProfessionalServiceStructuredData()}
            />
            <Hero1 />

            <section id="about" className="py-28 md:py-40 px-6 md:px-10">
                <div className="max-w-7xl mx-auto text-blue-700">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                        <div className="md:col-start-5 md:col-span-8">
                            <p className="header-subtitle  mb-8">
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