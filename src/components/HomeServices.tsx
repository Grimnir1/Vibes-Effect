import { ArrowRight } from 'lucide-react';
import AppLink from './AppLink';


export default function HomeServices() {
    return (
        <section className=" bg-gray-100 text-blue-700">
            <p className='text-center py-10 md text-5xl'>Our Services</p>
            <main className='mx-auto grid grid-cols-1 md:grid-cols-2'>
                <a href="video-production"

                    className='relative isolate flex min-h-[24rem] md:min-h-screen items-end overflow-hidden bg-[#071422] text-white'
                >
                    <img
                        src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834091/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-10_dvzava.jpg"
                        alt="Vibes Effect Media documenting a live event"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    {/* <div className="absolute inset-0 bg-[#071422]/18" /> */}
                    <div className="absolute inset-0 bg-[#071422]/25" />

                    <div className="relative z-10  p-5 md:p-20  mb-50/ h-full items-start flex flex-col justify-center ">
                        <h1 className="text-2xl md:text-3xl leading-[1.03] tracking-[-0.045em] text-white ">
                            Corporate Video Production
                        </h1>
                        <p>Professional video production services including corporate videos, promotional content, and more.</p>
                        <a href="/video-production" className="flex gap-1 justify-center">Learn more <ArrowRight /></a>
                    </div>
                </a>
                <a href="/headshots"
                    className='relative isolate flex min-h-[24rem] md:min-h-screen  items-end overflow-hidden bg-[#071422] text-white'
                >
                    <img
                        src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778835969/VIB_1133_qu5lvw.jpg"
                        alt="Vibes Effect Media documenting a live event"
                        className="absolute inset-0  w-full object-cover object-top"
                    />
                    {/* <div className="absolute inset-0 bg-[#071422]/18" /> */}
                    <div className="absolute inset-0 bg-[#071422]/25" />

                    <div className="relative z-10 p-5 md:p-20 h-full items-start flex flex-col justify-center">
                        <h1 className="text-2xl md:text-3xl leading-[1.03] tracking-[-0.045em] text-white ">
                            Corporate Headshots
                        </h1>
                        <p>Professional headshot photography for your team, events and marketing materials</p>
                        <a href="/video-production" className="flex gap-1 justify-center">Learn more <ArrowRight /></a>
                    </div>
                </a>
                <a href="/photography"
                    className='relative isolate md:col-span-2 flex min-h-[24rem] md:min-h-screen items-end overflow-hidden bg-[#071422] text-white'
                >
                    <img
                        src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1778799448/DAY_1_PRADO_POWER_2026_RETREAT_38_a5sr2m.jpg"
                        alt="Vibes Effect Media documenting a live event"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    {/* <div className="absolute inset-0 bg-[#071422]/18" /> */}
                    <div className="absolute inset-0 bg-[#071422]/25" />

                    <div className="relative  z-10  p-5 md:p-20 mb-50/ h-full items-start flex flex-col justify-center">
                        <h1 className="text-2xl md:text-3xl leading-[1.03] tracking-[-0.045em] text-white ">
                            Corporate Event Photography
                        </h1>
                        
                        <p>Professional event coverage for your conferences, product launches, and other special events.</p>
                        <a href="/video-production" className="flex gap-1 justify-center">Learn more <ArrowRight /></a>

                    </div>
                </a>
            </main>
        </section>
    );
}