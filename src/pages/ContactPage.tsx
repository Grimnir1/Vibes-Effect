import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, CalendarDays, Check, Clock3, Mail, MapPin, Phone } from "lucide-react";
import SEO from "../components/SEO";
import ImageGallery from "../components/ImageGallery";
const contactDetails = [
  { icon: Mail, label: "Email us", value: "business.vibeseffectmedia@gmail.com", href: "mailto:business.vibeseffectmedia@gmail.com" },
  { icon: Phone, label: "Call us", value: "+234 814 198 4085", href: "tel:+2348141984085" },
  { icon: MapPin, label: "Based in", value: "Abuja, Nigeria" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO title="Contact Us" description="Tell Vibes Effect Media about your next event, campaign, or storytelling project." url="/contact" />

      <main className="overflow-hidden bg-[#f7f8fa] pt-[76px] text-[#071422]">
        <section className="relative isolate overflow-hidden bg-[#071422] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-8 -top-12 h-56 w-56 rounded-full border border-blue-400/35" />
          <div className="absolute bottom-0 left-[7%] h-px w-[86%] bg-white/15" />
          <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#c9a84c]">Start a conversation</p>
              <h1 className="max-w-3xl font-serif text-5xl leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">Big stories begin with a simple hello.</h1>
            </div>
            <p className="max-w-md text-base leading-7 text-white/70 sm:text-lg">From a single defining moment to a full-scale production, we make the process considered, collaborative, and easy to begin.</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5/ py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.76fr_1.24fr] lg:gap-16 lg:px-12">
          <aside className="lg:pt-5 px-5">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.27em] text-blue-500">Make it memorable</p>
            <h2 className="mt-4 max-w-sm font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">Tell us what you&apos;re planning.</h2>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-[#071422]/65">Share the essentials below and our team will reply with thoughtful next steps for your project.</p>

            <div className="mt-10 divide-y divide-[#071422]/10 border-y border-[#071422]/10">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500"><Icon size={18} strokeWidth={1.8} /></span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#071422]/45">{label}</p>
                    {href ? <a href={href} className="mt-1 block break-words text-sm font-semibold text-[#071422] no-underline transition-colors hover:text-blue-500">{value}</a> : <p className="mt-1 text-sm font-semibold">{value}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-[#071422]/65"><Clock3 size={18} className="text-[#c9a84c]" /><span>Monday–Friday, 8:00am–6:00pm</span></div>
          </aside>

          <div className="bg-white p-6 shadow-[0_22px_55px_rgba(7,20,34,0.10)] sm:p-9 lg:p-11">
            {submitted ? (
              <div className="flex min-h-[510px] flex-col items-start justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-500 text-white"><Check size={26} strokeWidth={2} /></span>
                <p className="mt-8 text-[10px] font-extrabold uppercase tracking-[0.25em] text-blue-500">Inquiry received</p>
                <h2 className="mt-4 max-w-md font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">Thank you for reaching out.</h2>
                <p className="mt-5 max-w-md text-[15px] leading-7 text-[#071422]/65">Your inquiry is on its way. We&apos;ll be in touch shortly to learn more about your vision.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-8 text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-500 underline decoration-blue-500/35 underline-offset-4 transition-colors hover:text-[#071422]">Send another inquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="flex items-start justify-between gap-5">
                  <div><p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-blue-500">Project inquiry</p><h2 className="mt-3 font-serif text-3xl tracking-[-0.03em] sm:text-4xl">Let&apos;s create something with impact.</h2></div>
                  <CalendarDays size={24} className="mt-1 shrink-0 text-[#c9a84c]" strokeWidth={1.5} />
                </div>
                <div className="mt-9 grid gap-6 sm:grid-cols-2">
                  <Field label="Your name" name="name" placeholder="Jane Doe" required />
                  <Field label="Email address" name="email" type="email" placeholder="jane@company.com" required />
                  <Field label="Phone number" name="phone" type="tel" placeholder="+234" />
                  <Field label="Event date" name="eventDate" type="date" placeholder="" />
                  <div>
                    <label htmlFor="service" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#071422]/75">What do you need?</label>
                    <select id="service" name="service" defaultValue="" className="w-full border-b border-[#071422]/25 bg-transparent px-0 py-3 text-[15px] text-[#071422] outline-none transition-colors focus:border-blue-500" required>
                      <option value="" disabled>Select a service</option><option>Event photography</option><option>Video production</option><option>Corporate headshots</option><option>Brand storytelling</option><option>Something else</option>
                    </select>
                  </div>
                </div>
                <div className="mt-7">
                  <label htmlFor="message" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#071422]/75">Tell us about the project</label>
                  <textarea id="message" name="message" rows={5} placeholder="What are you hoping to create? Include your preferred date, location, and any details that will help us prepare." className="w-full resize-none border-b border-[#071422]/25 bg-transparent px-0 py-3 text-[15px] leading-6 text-[#071422] outline-none placeholder:text-[#071422]/35 transition-colors focus:border-blue-500" required />
                </div>
                <div className="mt-9 flex flex-col gap-4 border-t border-[#071422]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-5 text-[#071422]/50">We&apos;ll only use your details to respond to this inquiry.</p>
                  <button type="submit" className="inline-flex items-center justify-center gap-3 bg-blue-500 px-6 py-4 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#078fc5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500">Send inquiry <ArrowUpRight size={16} strokeWidth={2} /></button>
                </div>
              </form>
            )}
          </div>
        </section>

        <section className="border-t border-[#071422]/10 bg-white px-5 py-14 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <p className="max-w-2xl font-serif text-2xl leading-snug tracking-[-0.02em] text-[#071422] sm:text-3xl">Prefer a quicker conversation? Book a call and let&apos;s talk through your idea.</p>
            <a href="tel:+2348141984085" className="inline-flex shrink-0 items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-blue-500 no-underline transition-colors hover:text-[#071422]">Book a call <ArrowUpRight size={16} /></a>
          </div>
        </section>
      </main>
      <ImageGallery />

    </>
  );
}

function Field({ label, name, type = "text", placeholder, required = false }: { label: string; name: string; type?: string; placeholder: string; required?: boolean }) {
  return <div><label htmlFor={name} className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#071422]/75">{label}</label><input id={name} name={name} type={type} placeholder={placeholder} required={required} className="w-full border-b border-[#071422]/25 bg-transparent px-0 py-3 text-[15px] text-[#071422] outline-none placeholder:text-[#071422]/35 transition-colors focus:border-blue-500" /></div>;
}
