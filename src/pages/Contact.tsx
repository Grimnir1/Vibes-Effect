import Hero from "../components/Hero";
import SEO from "../components/SEO";
// import { Mail, MapPin, Phone } fromfix "lucide-react";
// import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
// import Service from "./Service";

const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Vibes Effect Media",
    "image": "https://vibeseffectmedia.com/logo.png",
    "description": "Nigeria's premier corporate visual documentation partner, specializing in professional coverage of corporate events, training programs, CSR initiatives, and brand storytelling.",
    "address": {
        "@type": "PostalAddress",
        "addressCountry": "Nigeria"
    },
    "url": "https://vibeseffectmedia.com",
    "telephone": "+234 812 345 6789",
    "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
    },
    "sameAs": [
        "https://www.instagram.com/vibeseffectstudio/profilecard/?igsh=M3NzeG9ienZvbG9k",
        "https://www.linkedin.com/company/vibes-effect-media/",
        "https://x.com/vibes_effects"
    ],
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Corporate Visual Services",
        "itemListElement": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Corporate Events & Conferences",
                    "description": "Professional coverage of board meetings, summits, AGMs, product launches, and corporate conferences with same-day teasers."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Training & Capacity-Building Programs",
                    "description": "Professional training and capacity-building programs for organizations and individuals"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "CSR & Impact Storytelling",
                    "description": "Professional CSR and impact storytelling services for organizations and individuals"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Corporate Headshots",
                    "description": "Professional corporate headshot photography"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Event Photography",
                    "description": "Corporate and social event photography coverage"
                }
            }
        ]
    }
};

const services = [
    "Corporate Events & Conferences",
    "Wedding Shoot",
    "Portrait Shoot",
    "Corporate Headshots",
    "Event Coverage"
];

export default function Contact() {

    const [sent, setSent] = useState(false);
    return (
        <main>
            <SEO
                title="Contact Us - Professional Photography Services"
                description="Get in touch with Vibes Effect Media for all your photography needs in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage."
                keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
                url="/contact"
                structuredData={structuredData}
            />

            <Hero
                title="Contact Us"
                description="Get in touch with Vibes Effect Media for all your photography needs in Nigeria." backgroundUrl="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778834099/2025_NIGERIAN_INTERNATIONAL_TEA_FESTIVAL-151_rvuwcg.jpg" />

            {/* <section className="bg-blue-500 py-20 text-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.35em] font-sans text-white">Get In Touch</p>
                        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white font-mono sm:text-5xl md:text-6xl">
                            ways to reach us
                        </h2>
                        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 font-serif text-slate-300 sm:text-base">
                            Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions. We look forward to hearing from you!
                        </p>
                    </div>

                    <div className="mt-16 grid gap-12 text-center md:grid-cols-3 md:gap-8">
                        <div className="flex flex-col items-center">
                            <h3 className="text-sm font-bold uppercase tracking-[0.3em]font-mono text-sky-400">Call Us</h3>
                            <Phone className="mt-10 h-10 w-10 rotate-[18deg] text-white" strokeWidth={2.25} />
                            <p className="mt-10 text-2xl font-semibold text-white font-manrope">+234 814 198 4085</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <h3 className="text-sm font-bold uppercase tracking-[0.3em] font-mono text-sky-400">Find Us</h3>
                            <MapPin className="mt-10 h-10 w-10 text-white" strokeWidth={2.25} />
                            <p className="mt-10 text-2xl font-semibold leading-tight  font-manrope text-white">
                                VIP HOMES, GADUWA,  ABUJA
                            </p>
                        </div>

                        <div className="flex flex-col items-center">
                            <h3 className="text-sm font-bold uppercase tracking-[0.3em] font-mono text-sky-400">Email Us</h3>
                            <Mail className="mt-10 h-10 w-10 text-white" strokeWidth={2.25} />
                            <p className="mt-10 text-sm md:text-2xl font-semibold text-white font-manrope">business.vibeseffectmedia@gmail.com</p>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* <section className="bg-slate-100 px-4 py-10 md:px-10 md:py-16">
                <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10 lg:px-14 lg:py-14">
                    <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                        Send Us A Message
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-slate-500 sm:text-base">
                        Have a question or want to work together? Fill out the form below and we'll get back to you as soon as possible.
                    </p>

                    <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(260px,0.7fr)] lg:items-start">
                        <form className="space-y-10">
                            <div>
                                <label htmlFor="fullName" className="mb-3 block text-lg font-medium text-slate-900">
                                    Full Name*
                                </label>
                                <input
                                    id="fullName"
                                    name="fullName"
                                    type="text"
                                    className="w-full border-0 border-b-2 border-slate-400 bg-transparent px-0 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-0"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="mb-3 block text-lg font-medium text-slate-900">
                                    Email*
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    className="w-full border-0 border-b-2 border-slate-400 bg-transparent px-0 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-0"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="mb-3 block text-lg font-medium text-slate-900">
                                    Message*
                                </label>
                                <input
                                    id="message"
                                    name="message"
                                    type="text"
                                    className="w-full border-0 border-b-2 border-slate-400 bg-transparent px-0 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-0"
                                />
                            </div>

                            <button
                                type="submit"
                                className="rounded-full bg-[#1f2747] px-8 py-3 text-base font-semibold text-white shadow-[0_6px_16px_rgba(31,39,71,0.28)] transition hover:bg-[#161d35]"
                            >
                                Send
                            </button>
                        </form>

                        <aside className="pt-1 lg:pl-10">
                            <div className="space-y-10 text-slate-900">

                                <div className="flex items-center gap-5 pt-2 text-slate-900">
                                    <a href="https://x.com/vibes_effects" aria-label="X" className="text-2xl font-medium leading-none transition hover:text-slate-600">
                                        X
                                    </a>
                                    <a href="https://www.linkedin.com/company/vibes-effect-media/" aria-label="LinkedIn" className="text-2xl font-medium leading-none transition hover:text-slate-600">
                                        in
                                    </a>
                                    <a href="https://www.instagram.com/vibeseffectstudio/profilecard/" aria-label="Instagram" className="inline-flex h-6 w-6 items-center justify-center rounded-[0.35rem] border border-slate-900 text-[0.7rem] font-semibold leading-none transition hover:bg-slate-900 hover:text-white">
                                        ◎
                                    </a>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section> */}

            <section className="px-6 md:px-10 text-blue-700 py-7 pb-24 md:pb-32">
                <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
                    <aside className="md:col-span-4 space-y-10">
                        <div>
                            <p className="header-subtitle">Write To us</p>
                            <a href="mailto:hello@vibeseffectmedia.com" className="font-serif italic text-md md:text-3xl hover:text-accent-warm transition-colors break-words">
                                business.vibeseffectmedia@gmail.com
                            </a>
                        </div>
                        <div>
                            <p className="header-subtitle">Studio</p>
                            <p className="font-serif text-xl leading-relaxed">
                                VIP HOMES, <br />GADUWA,  ABUJA
                            </p>
                        </div>
                        <div>
                            <p className="header-subtitle">Hours</p>
                            <p className="font-serif text-xl">Mon — Fri, 09:00 — 18:00 WAT</p>
                        </div>
                        <div>
                            <p className="header-subtitle">Elsewhere</p>
                            <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.25em]">
                                <a href="https://www.instagram.com/vibeseffectstudio/profilecard/" className="text-paper/70 hover:text-paper transition-colors">Instagram →</a>
                                <a href="https://x.com/vibes_effects" className="text-paper/70 hover:text-paper transition-colors">Twitter →</a>
                                <a href="https://www.linkedin.com/company/vibes-effect-media/" className="text-paper/70 hover:text-paper transition-colors">LinkedIn →</a>
                            </div>
                        </div>
                    </aside>

                    <div className="md:col-span-8 md:pl-12 md:border-l border-paper/10">
                        {sent ? (
                            <div className="py-20 text-center">
                                <p className="font-serif italic text-3xl text-accent-warm">Message received.</p>
                                <p className="mt-4 text-paper/60">We'll respond within 48 hours.</p>
                            </div>
                        ) : (
                            <form
                                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                                className="space-y-10"
                            >
                                <Field label="Your name" name="name" required />
                                <Field label="Email" name="email" type="email" required />
                                <Field label="Phone (optional)" name="phone" />

                                <div>
                                    <label className="block header-subtitle">
                                        What kind of project?


                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        <select name="Services" id="">
                                            {services.map((s) => (
                                                <option value={s}>{s}</option>
                                            ))}
                                        </select>


                                        {/* {services.map((s) => (
                    //   <label key={s} className="cursor-pointer">
                    //     <input type="radio" name="service" value={s} className="peer sr-only" />
                    //     <span className="inline-block px-4 py-2 text-[11px] uppercase tracking-[0.18em] border border-paper/20 rounded-sm hover:border-paper/60 peer-checked:bg-paper peer-checked:text-canvas peer-checked:border-paper transition-colors">
                    //       {s}
                    //     </span>
                    //   </label>
                    ))} */}
                                    </div>
                                </div>

                                <Field label="Date / window" name="date" placeholder="e.g. October 2026" />
                                <Field label="Location" name="location" placeholder="e.g. Lagos, or destination" />

                                <div>
                                    <label className="block header-subtitle">
                                        Tell us about it
                                    </label>
                                    <textarea
                                        name="message"
                                        rows={5}
                                        required
                                        placeholder="A few sentences about the people, the day, the feeling you want kept."
                                        className="w-full bg-transparent border-b border-paper/20 focus:border-accent-warm outline-none py-3 font-serif text-lg placeholder:text-paper/30 resize-none transition-colors"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="group inline-flex items-center gap-4 bg-paper text-canvas px-8 py-4 rounded-sm hover:bg-accent-warm transition-colors"
                                >
                                    <span className="text-[11px] font-semibold underline  uppercase tracking-[0.18em]">Send enquiry</span>
                                    <span className="transition-transform group-hover:translate-x-1">→</span>
                                </button>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-paper/40">
                                    We respond within 48 hours
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </main>
    )
}


function Field({ label, name, type = "text", required, placeholder }: {
    label: string; name: string; type?: string; required?: boolean; placeholder?: string;
}) {
    return (
        <div>
            <label className="block header-subtitle">{label}</label>
            <input
                type={type}
                name={name}
                required={required}
                placeholder={placeholder}
                className="w-full bg-transparent border-b border-paper/20 focus:border-accent-warm outline-none py-3 font-serif text-lg placeholder:text-paper/30 transition-colors"
            />
        </div>
    );
}