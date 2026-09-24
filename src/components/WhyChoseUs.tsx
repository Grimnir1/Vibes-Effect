const videoReviews = [
    {
        videoPath: "/VibesReview.mp4",
        name: "Wisdom & Esther",
        description: "Wedding Photography Client"
    },
    // {
    //     videoPath: "/VibesReview2.mp4",
    //     // name: "Tech Innovations Ltd",
    //     description: "Wedding Photography Client"
    // },
    // {
    //     videoPath: "/videos/review-3.mp4",
    //     name: "James & Amanda",
    //     description: "Engagement Session"
    // },
]


export default function WhyChoseUs() {
    return (
        <main>
            <section className="text-blue-700 bg-gray-100 overflow-hidden relative">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
                    <div className="relative">
                        <div className="aspect-[4/5] bg-deep-navy/10 relative overflow-hidden">
                            <img className="w-full h-full object-cover mix-blend-multiply opacity-90" src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778799438/DAY_1_PRADO_POWER_2026_RETREAT_2_eqa8ci.jpg" alt="Prado Power retreat event" />
                        </div>
                        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-secondary/10 hidden md:block"></div>
                    </div>
                    <div className="p-7 md:pl-16">
                        <span className="font-label-md text-label-md text-accent-gold uppercase tracking-widest block mb-4">The Vibes Effect</span>
                        <h2 className="text-header-lg mb-12">Why Choose Us</h2>
                        <ul className="space-y-10">
                            <li className="flex gap-6 items-start">
                                <span className="material-symbols-outlined text-accent-gold text-3xl">flare</span>
                                <div>
                                    <h4 className="text-header mb-2">We Focus on Meaning</h4>
                                    <p className="">We do not simply take photographs. We capture emotions, connections, and moments that truly matter.</p>
                                </div>
                            </li>
                            <li className="flex gap-6 items-start">
                                <span className="material-symbols-outlined text-accent-gold text-3xl">auto_awesome</span>
                                <div>
                                    <h4 className="text-header mb-2">We Create Timeless Visual Assets</h4>
                                    <p className="">Our photographs go beyond social media. They become legacy pieces and stories that continue to speak over time.</p>
                                </div>
                            </li>
                            <li className="flex gap-6 items-start">
                                <span className="material-symbols-outlined text-accent-gold text-3xl">verified_user</span>
                                <div>
                                    <h4 className="text-header mb-2">We Value Experience</h4>
                                    <p className="">We create an enjoyable and comfortable experience that allows our clients to feel confident and relaxed.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section>
                <section className="bg-white px-6 py-24 md:px-20">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12 text-center">
                        <span className="header-subtitle">Video Reviews</span>
                        <h2 className="text-3xl font-semibold tracking-tight text-blue-700 md:text-5xl">Hear From Our Clients</h2>
                        <p className="mt-4 text-lg text-slate-600">Real stories, real emotions - straight from the source</p>
                    </div>
                    <div className="">
                        {videoReviews.map((review, index) => (
                            <div key={index} className="rounded-lg max-w-sm mx-auto overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="relative bg-slate-900 ">
                                    <video
                                        controls
                                        controlsList="nodownload"
                                    >
                                        <source src={review.videoPath} type="video/mp4" />
                                        Your browser does not support the video tag.
                                    </video>
                                </div>
                                <div className="p-6 bg-slate-50 text-center">
                                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-700">{review.name}</p>
                                    <p className="text-xs text-blue-600 mt-1">{review.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            </section>
        </main>

    )
}
