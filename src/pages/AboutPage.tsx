import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { PAGE_META } from "../lib/seoMeta";
import { createAboutPageStructuredData } from "../lib/siteMeta";

export default function AboutPage() {
  return (
    <main className="bg-white text-[#071422]">
      <SEO meta={PAGE_META.about} structuredData={createAboutPageStructuredData()} />
      <section className="mx-auto max-w-290 px-6 pb-20 pt-32 sm:px-10 lg:px-12 lg:pt-40">
        <header className="text-center">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#159fce]">Vibes Effect Media</p>
          <h1 className="mx-auto max-w-225 text-header-lg font-medium leading-[0.96] tracking-[-0.055em]">
            Learn More About Who You&apos;ll Be Working With.
          </h1>
        </header>

        <div className="mt-12 border-t border-[#071422]/70 lg:mt-14" />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.03fr_1fr] lg:gap-8">
          <figure>
            <div className="aspect-[1.01/1]/ overflow-hidden bg-[#dce5e7]">
              <img
                src="https://res.cloudinary.com/dzdnu1rsc/image/upload/v1790072302/k2-compressed_ido4rg.jpg"
                alt="Portrait of the Vibes Effect creative director"
                className="h-full w-full object-cover object-center grayscale-12"
              />
            </div>
            <figcaption className="mt-4 text-[11px] text-[#13527b]">Founder &amp; Lead Creative</figcaption>
          </figure>

          <div className="flex flex-col justify-between lg:py-1">
            <div className="space-y-5 text-[15px] leading-[1.75] text-[#18344a] sm:text-[16px]">
              <p>
                My name is <strong className="font-semibold text-[#071422]">Atunlese Edward</strong>, owner and lead photographer at Vibes Effect Media. My team and I are known for delivering modern, candid, and expertly captured moments for clients nationwide. I have a calm, reassuring presence at the end of the day you can rest easy knowing the moments you work hard to create will be documented well.
              </p>
              <p>
                My goal is to make sure the energy and intention that goes into the planning and execution of your event are preserved at the highest level.
              </p>
              <p>
                At Vibes Effect Media, we offer a diverse team of creatives available to capture corporate events and conferences of all sizes. Whether you are planning a four-day conference or have a small networking happy hour you&apos;d like captured, we&apos;ve got you covered.
              </p>
              <p>
                If you are interested in booking with Vibes Effect Media, have any questions about pricing or deliverables, or would like to grab coffee, I&apos;m available by <strong className="font-semibold text-[#071422]">phone</strong> or <strong className="font-semibold text-[#071422]">email</strong>.
              </p>
            </div>

            <div className="mt-9 flex flex-col items-start gap-7 sm:items-center sm:justify-between">
              <div className="text-sm font-semibold flex flex-col md:flex-row text-[#071422]">
                <a href="tel:+2348141984085" className="hover:text-[#159fce]">+234 814 198 4085|</a>
                <a href="mailto:business.vibeseffectmedia@gmail.com" className="underline decoration-[#159fce]/50 underline-offset-4 hover:text-[#159fce]">business.vibeseffectmedia@gmail.com</a>
              </div>
              <Link to="/contact" className="inline-flex min-h-14 items-center justify-center bg-[#12a8e0] px-8 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#071422]">
                We want to work with you!
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-[#071422]/70 pt-11 sm:mt-24 sm:pt-12">
          <p className="max-w-225 text-[17px] leading-[1.9] text-[#18344a] sm:text-[18px]">
            We believe every client deserves more than just photos or videos&mdash;they deserve a seamless experience that feels professional, collaborative, and stress-free from start to finish. Our work is guided by the belief that clear communication, careful planning, and attention to detail create the foundation for strong and lasting partnerships. Whether we&apos;re documenting a large corporate conference, creating meaningful brand stories, or providing professional headshots that capture authenticity, our ultimate goal is to consistently deliver results that help organizations connect, grow, inspire, and thrive well beyond the event itself.
          </p>
        </div>
      </section>
    </main>
  );
}