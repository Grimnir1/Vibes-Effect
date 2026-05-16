export default function HomeServices() {
    return (
      <section className="max-w-7xl mx-auto px-4 text-blue-700 sm:px-7 py-16">
        <div className="flex justify-between items-end mb-stack-lg">
            <div>
                <span className="font-label-md text-label-md text-secondary uppercase tracking-widest block mb-4">Our Expertise</span>
                <h2 className="font-display-lg text-headline-lg text-deep-navy">What We Do</h2>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-8 mt-10 group cursor-pointer overflow-hidden">
                <div className="aspect-video overflow-hidden">
                    <img className="w-full h-full md:mb-10 object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Wedding" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790485/WISEST_WEDDING_RECEPTION_PICTURE_161_m4hon7.jpg" />
                </div>
                <h3 className="font-display-lg text-headline-md text-deep-navy font-serif mb-2">Weddings</h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                    We document weddings, prewedding sessions, anniversaries, and love stories with authenticity, elegance, and emotion, preserving moments couples can relive forever.
                </p>
            </div>

            <div className="md:col-span-4 group cursor-pointer overflow-hidden">
                <div className="aspect-3/4 overflow-hidden mb-stack-md">
                    <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Portraits" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778806998/VIBES-4_h6xku1.jpg" />
                </div>
                <h3 className="font-display-lg text-headline-md text-deep-navy mb-2 font-serif">Portraits</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                    Timeless images that reflect confidence, personality, identity, and professionalism.
                </p>
            </div>

            <div className="md:col-span-12 group cursor-pointer overflow-hidden mt-gutter">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
                    <div className="order-2 md:order-1">
                        <h3 className="font-display-lg text-headline-md text-deep-navy font-serif mb-2">Events</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mb-6">
                            We capture corporate events, birthdays, celebrations, conferences, launches, and special gatherings with clean, professional, and story-driven visuals.
                        </p>
                        <a className="font-label-md text-label-md text-deep-navy uppercase tracking-widest border-b border-deep-navy pb-1 hover:text-secondary hover:border-secondary transition-all" href="/portfolio#events">Explore Event Gallery</a>
                    </div>
                    <div className="order-1 md:order-2 aspect-21/9 overflow-hidden">
                        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Event" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778790578/VIB_4613_aedwmt.jpg" />
                    </div>
                </div>
            </div>
        </div>
      </section>
    );
}