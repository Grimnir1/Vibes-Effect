import CTA from "../components/CTA";
import Hero from "../components/Hero"
import SEO from '../components/SEO';
import { createProfessionalServiceStructuredData } from '../lib/siteMeta';



export default function Service() {
    return (
        <main>
            <SEO
                title="Service - Professional Photography Services"
                description="Vibes Effect Media offers professional photography services in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage. Where Stories Find Their Vibe."
                keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
                url="/services"
                structuredData={createProfessionalServiceStructuredData()}
            />


            <Hero title="Our Services" description="Preserving Stories that matter" />


            <section className="max-w-7xl text-blue-700 mx-auto px-4 sm:px-7 py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
                    <div className="md:col-span-5 p-5 order-2 md:order-1">
                        <span className=" text-accent-gold">01</span>
                        <h2 className="text-header-lg">Weddings</h2>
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
                        <span className="text-accent-gold">02</span>
                        <h2 className="text-header-lg">Events</h2>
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
                        <span className="text-accent-gold">03</span>
                        <h2 className="text-header-lg">Portraits</h2>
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
                    <p className="text-md text-accent-gold  italic   font-manrope">A single image can preserve emotion, strengthen memory, communicate identity, and become part of a personal or family legacy. That is why we approach photography with depth, care, and purpose. Because years from now, these moments will matter even more.</p>
                </span>

            </section>

            
            <section className="max-w-7xl text-blue-700 mx-auto px-4 sm:px-7 py-16">
                <div className="text-center md:text-left">
                    <span className="header-subtitle">The Journey</span>
                    <h2 className="text-header-lg">Client Experience</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-4 mb-4 text-accent-dark max-w-xl">From your first interaction to the final delivery, we ensure a seamless and thoughtful process designed to make you feel seen and valued.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                    <div className="p-8 border-l border-outline-variant bg-white/50">
                        <span className="text-header block  mb-4 text-accent-gold">01</span>
                        <h3 className="text-header mb-4">Discovery</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">We start with a consultation to understand your vision, your story, and the intentional moments you want to preserve.</p>
                    </div>
                    <div className="p-8 border-l border-outline-variant bg-white/50">
                        <span className="text-header block mb-4 text-accent-gold">02</span>
                        <h3 className="text-header mb-4">The Session</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">We create a comfortable environment where you can be yourself. We don't just show up with cameras; we show up with intention.</p>
                    </div>
                    <div className="p-8 border-l border-outline-variant bg-white/50">
                        <span className="text-header block mb-4 text-accent-gold">03</span>
                        <h3 className="text-header mb-4">The Legacy</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">Meticulous post-production ensures every frame carries meaning, delivered through a professional digital gallery experience.</p>
                    </div>
                </div>
            </section>

            <CTA />

        </main>
    )
}