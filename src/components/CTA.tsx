import { Link } from 'react-router-dom';
import { LinkButton, LinkButton2 } from '../assets/Button';





export default function CTA() {
    return (
        <section className='times CTA text-white flex flex-col justify-center items-center text-center py-12 px-4'>
        <div className=" max-w-4xl flex flex-col justify-center  p-6 items-center text-center">
            <h2 className="text-xl md:text-3xl font-bold ">Ready to Elevate Your Corporate Visuals?</h2>
            <p className=" text-sm md:text-lg mb-6">Ready to book your session or ask a question? We're just a click away.</p>
            <div className='flex flex-col md:flex-row gap-3 '>
                <LinkButton text="Contact Us" href="/contact" />
                {/* <LinkButton2 text="Or send us an email" href="mailto:info@yourcompany.com" /> */}
            </div>
        </div>
        </section>
    );
}