import AppLink from './AppLink';

export default function HomeServices() {
    return (
      <section className="px-4 py-10 bg-gray-100  text-blue-700 ">
        <main className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-stack-lg">
                <div>
                    <span className="block header-subtitle">Our Expertise</span>
                    <h2 className="text-header-lg">What We Do</h2>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-8 mt-10 group cursor-pointer overflow-hidden">
                    <div className="aspect-video overflow-hidden">
                        <img className="w-full h-full md:mb-10 object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Wedding" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790485/WISEST_WEDDING_RECEPTION_PICTURE_161_m4hon7.jpg" />
                    </div>
                    <h3 className="section-header">Weddings</h3>
                    <p className="text-md md:text-xl max-w-xl">
                        We document weddings, prewedding sessions, anniversaries, and love stories with authenticity, elegance, and emotion, preserving moments couples can relive forever.
                    </p>
                </div>

                <div className="md:col-span-4 group cursor-pointer overflow-hidden">
                    <div className="aspect-3/4 overflow-hidden mb-stack-md">
                        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Portraits" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1780442590/BOVI-NO-STRINGS-ATTACHED-EVENT-_8_a0csvu.jpg" />
                    </div>
                    <h3 className="section-header">Portraits</h3>
                    <p className="text-md md:text-xl">
                        Timeless images that reflect confidence, personality, identity, and professionalism.
                    </p>
                </div>

                <div className="md:col-span-12 group cursor-pointer overflow-hidden mt-gutter">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
                        <div className="order-2 md:order-1">
                            <h3 className="section-header">Events</h3>
                            <p className="text-md md:text-xl max-w-lg mb-6">
                                We capture corporate events, birthdays, celebrations, conferences, launches, and special gatherings with clean, professional, and story-driven visuals.
                            </p>
                            <AppLink className="uppercase tracking-widest border-b border-deep-navy pb-1 hover:text-secondary hover:border-secondary text-accent-gold transition-all" href="/portfolio#events">Explore Event Gallery</AppLink>
                        </div>
                        <div className="order-1 md:order-2 aspect-21/9 overflow-hidden">
                            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Event" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790578/VIB_4613_aedwmt.jpg" />
                        </div>
                    </div>
                </div>
            </div>
        </main>
      </section>
    );
}