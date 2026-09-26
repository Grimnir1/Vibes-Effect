import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
    {
        to: '/video-production',
        title: 'Corporate Video Production',
        description: 'Professional video production services including corporate videos, promotional content, and more.',
        linkLabel: 'See video production',
        image: 'https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790261589/71Nn-iCZR7L._AC_SL1500__1-compressed_wnzm5z-compressed_plhmpj.webp',
        alt: 'Filming a corporate video production',
        focus: 'object-center',
    },
    {
        to: '/photography',
        title: 'Corporate Event Photography',
        description: 'Corporate event photography for your next conference, summit, symposium, private event or retreat.',
        linkLabel: 'See event photography',
        image: 'https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790240519/VIB_6279_tn1tgo-compressed_q0z3ne.webp',
        alt: 'Corporate event photography coverage',
        focus: 'object-center',
    },
    {
        to: '/video-production',
        title: 'Event And Conference Videography',
        description: 'Sizzle reels and comprehensive video coverage for your next conference or corporate event.',
        linkLabel: 'See event videography',
        image: 'https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790239462/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-172_rpj6le-compressed_tqvk3z.webp',
        alt: 'Event and conference videography',
        focus: 'object-center',
    },
    {
        to: '/headshots',
        title: 'Corporate Headshots And Event Headshot Booths',
        description: 'Professional headshot photography for your team, events and marketing materials',
        linkLabel: 'See headshots and booths',
        image: 'https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790262405/NNPC_IT_LEADERSHIP_RETREAT_2026_HEADSHOT_15_-compressed_of2cwt.webp',
        alt: 'Event headshot booth in use',
        focus: 'object-top',
    },
];

export default function HomeServices() {
    return (
        <section className="bg-gray-100 text-blue-700">
            <h2 className="py-10 text-center text-5xl">Our Services</h2>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-2">
                {services.map((service) => (
                    /*
                     * One <Link> per card, stretched over the whole card with
                     * after:absolute/after:inset-0 so the entire tile stays
                     * clickable. The card itself is a <div>: nesting the link
                     * inside a wrapping <a> produced invalid HTML that browsers
                     * split into extra links.
                     */
                    <div
                        key={service.title}
                        className="relative isolate flex min-h-[24rem] items-end overflow-hidden bg-[#071422] text-white md:min-h-screen"
                    >
                        <img
                            src={service.image}
                            alt={service.alt}
                            className={`absolute inset-0 h-full w-full object-cover ${service.focus}`}
                        />
                        <div className="absolute inset-0 bg-[#071422]/25" />

                        <div className="relative z-10 flex h-full flex-col items-start justify-end p-5 md:justify-center md:p-20">
                            <h3 className="text-2xl leading-[1.03] tracking-[-0.045em] text-white md:text-3xl">
                                {service.title}
                            </h3>
                            <p>{service.description}</p>
                            <Link
                                to={service.to}
                                className="mt-4 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white after:absolute after:inset-0 after:content-['']"
                            >
                                {service.linkLabel} <ArrowRight size={16} strokeWidth={2} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
