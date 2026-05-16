export default function WhyChoseUs() {
    return (
        <section className="text-blue-700 bg-gray-100 overflow-hidden relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
                <div className="relative">
                    <div className="aspect-[4/5] bg-deep-navy/10 relative overflow-hidden">
                        <img className="w-full h-full object-cover mix-blend-multiply opacity-90" data-alt="Event Pic" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799438/DAY_1_PRADO_POWER_2026_RETREAT_2_eqa8ci.jpg" />
                    </div>
                    <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-secondary/10 hidden md:block"></div>
                </div>
                <div className="p-7 md:pl-16">
                    <span className="font-label-md text-label-md text-secondary uppercase tracking-widest block mb-4">The Vibes Effect</span>
                    <h2 className="font-mono text-4xl md:text-6xl mb-12">Why Choose Us</h2>
                    <ul className="space-y-10">
                        <li className="flex gap-6 items-start">
                            <span className="material-symbols-outlined text-secondary text-3xl">flare</span>
                            <div>
                                <h4 className="font-display-lg text-headline-md text-deep-navy mb-2">We Focus on Meaning</h4>
                                <p className="font-body-md text-body-md text-on-surface-variant">We do not simply take photographs. We capture emotions, connections, and moments that truly matter.</p>
                            </div>
                        </li>
                        <li className="flex gap-6 items-start">
                            <span className="material-symbols-outlined text-secondary text-3xl">auto_awesome</span>
                            <div>
                                <h4 className="font-display-lg text-headline-md text-deep-navy mb-2">We Create Timeless Visual Assets</h4>
                                <p className="font-body-md text-body-md text-on-surface-variant">Our photographs go beyond social media. They become legacy pieces and stories that continue to speak over time.</p>
                            </div>
                        </li>
                        <li className="flex gap-6 items-start">
                            <span className="material-symbols-outlined text-secondary text-3xl">verified_user</span>
                            <div>
                                <h4 className="font-display-lg text-headline-md text-deep-navy mb-2">We Value Experience</h4>
                                <p className="font-body-md text-body-md text-on-surface-variant">We create an enjoyable and comfortable experience that allows our clients to feel confident and relaxed.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}