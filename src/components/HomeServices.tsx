import { ArrowRight } from 'lucide-react';



export default function HomeServices() {
    return (
        <section className=" bg-gray-100 text-blue-700">
            <p className='text-center py-10 md text-5xl'>Our Services</p>
            <main className='mx-auto grid grid-cols-1 md:grid-cols-2'>
                <a href="video-production"

                    className='relative isolate flex min-h-[24rem] md:min-h-screen items-end overflow-hidden bg-[#071422] text-white'
                >
                    <img
                        src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261589/71Nn-iCZR7L._AC_SL1500__1-compressed_wnzm5z-compressed_plhmpj.webp"
                        alt="Vibes Effect Media documenting a live event"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    {/* <div className="absolute inset-0 bg-[#071422]/18" /> */}
                    <div className="absolute inset-0 bg-[#071422]/25" />

                    <div className="relative z-10 mt-10  p-5 md:p-20  mb-50/ h-full items-start flex flex-col justify-end md:justify-center">
                        <h1 className="text-header text-white ">
                            Corporate Video Production
                        </h1>
                        <p>Professional video production services including corporate videos, promotional content, and more.</p>
                        <a href="/video-production" className="flex gap-1 justify-center">Learn more <ArrowRight /></a>
                    </div>
                </a>
                <a href="/photography"
                    className='relative isolate  flex min-h-[24rem] md:min-h-screen items-end overflow-hidden bg-[#071422] text-white'
                >
                    <img
                        src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790240519/VIB_6279_tn1tgo-compressed_q0z3ne.webp"
                        alt="Vibes Effect Media documenting a live event"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    {/* <div className="absolute inset-0 bg-[#071422]/18" /> */}
                    <div className="absolute inset-0 bg-[#071422]/25" />

                    <div className="relative  z-10  p-5 md:p-20 mb-50/ h-full items-start flex flex-col justify-end md:justify-center">
                        <h1 className="text-2xl md:text-3xl leading-[1.03] tracking-[-0.045em] text-white ">
                            Corporate Event Photography
                        </h1>
                        
                        <p>Corporate event photography for your next conference, summit, symposium, private event or retreat.</p>
                        <a href="/video-production" className="flex gap-1 justify-center">Learn more <ArrowRight /></a>

                    </div>
                </a>
                <a href="/photography"
                    className='relative isolate  flex min-h-[24rem] md:min-h-screen items-end overflow-hidden bg-[#071422] text-white'
                >
                    <img
                        src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239462/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le-compressed_tqvk3z.webp"
                        alt="Vibes Effect Media documenting a live event"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    {/* <div className="absolute inset-0 bg-[#071422]/18" /> */}
                    <div className="absolute inset-0 bg-[#071422]/25" />

                    <div className="relative  z-10  p-5 md:p-20 mb-50/ h-full items-start flex flex-col justify-end md:justify-center">
                        <h1 className="text-2xl md:text-3xl leading-[1.03] tracking-[-0.045em] text-white ">
                            Event And Conference Videography
                        </h1>
                        
                        <p>Sizzle reels and comprehensive video coverage for your next conference or corporate event.</p>
                        <a href="/video-production" className="flex gap-1 justify-center">Learn more <ArrowRight /></a>

                    </div>
                </a>
                <a href="/headshots"
                    className='relative isolate flex min-h-[24rem] md:min-h-screen  items-end overflow-hidden bg-[#071422] text-white'
                >
                    <img
                        src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262405/NNPC_IT_LEADERSHIP_RETREAT_2026_HEADSHOT_15_-compressed_of2cwt.webp"
                        alt="Vibes Effect Media documenting a live event"
                        className="absolute inset-0  w-full object-cover object-top"
                    />
                    {/* <div className="absolute inset-0 bg-[#071422]/18" /> */}
                    <div className="absolute inset-0 bg-[#071422]/25" />

                    <div className="relative z-10 p-5 md:p-20 h-full items-start flex flex-col justify-end md:justify-center">
                        <h1 className="text-2xl md:text-3xl leading-[1.03] tracking-[-0.045em] text-white ">
                            Corporate Headshots And Event Headshot Booths
                        </h1>
                        <p>Professional headshot photography for your team, events and marketing materials</p>
                        <a href="/video-production" className="flex gap-1 justify-center">Learn more <ArrowRight /></a>
                    </div>
                </a>
            </main>
        </section>
    );
}