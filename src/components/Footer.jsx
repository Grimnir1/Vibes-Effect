
const SocialIcon = ({ href, label, children }) => (
  <a
    href={href}
    aria-label={label}
    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 border border-white/15 text-white/80 transition-all duration-150 hover:bg-white/15 hover:text-white"
  >
    {children}
  </a>
);

const FacebookIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.204-.012 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.437-.103.25-.129.599-.129.948v5.42h-3.554s.05-8.746 0-9.637h3.554v1.364c.429-.647 1.175-1.559 2.871-1.559 2.1 0 3.675 1.37 3.675 4.317v5.516zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.704 0-.951.765-1.703 1.96-1.703 1.192 0 1.914.752 1.939 1.703 0 .946-.747 1.704-1.984 1.704zm1.6 11.597H3.73V9.815h3.207v10.637zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
);



export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-7 py-12 sm:py-16">
        <span className="mx-auto mb-8 block w-max">
              <img
                src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778875579/Gemini_Generated_Image_fazl6dfazl6dfazl-removebg-preview_ww03ui.png"
                alt="Vibes Effect Media"
                className="h-20 w-auto"
              />
        </span>
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <p className="text-[14px] text-white/70 mb-6 leading-relaxed">
              Capturing the unique frequency of your story through high-end media production.
            </p>
            <div className="flex gap-3">
              <SocialIcon href="#" label="Facebook">
                <FacebookIcon />
              </SocialIcon>
              <SocialIcon href="https://www.instagram.com/vibeseffectstudio/profilecard/?igsh=M3NzeG9ienZvbG9k" label="Instagram">
                <InstagramIcon />
              </SocialIcon>
              <SocialIcon href="https://www.linkedin.com/company/vibes-effect-media/" label="LinkedIn">
                <LinkedInIcon />
              </SocialIcon>
              {/* <SocialIcon href="#" label="YouTube">
                <YouTubeIcon />
              </SocialIcon> */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[13px] font-medium tracking-widest uppercase text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-[14px] text-white/70 hover:text-white transition-colors duration-150"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[14px] text-white/70 hover:text-white transition-colors duration-150"
                >
                  Why Chose Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[14px] text-white/70 hover:text-white transition-colors duration-150"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[14px] text-white/70 hover:text-white transition-colors duration-150"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[13px] font-medium tracking-widest uppercase text-white mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/portfolio#portraits"
                  className="text-[14px] text-white/70 hover:text-white transition-colors duration-150"
                >
                  Portrait Photography
                </a>
              </li>
              <li>
                <a
                  href="/portfolio#weddings"
                  className="text-[14px] text-white/70 hover:text-white transition-colors duration-150"
                >
                  Wedding Photography
                </a>
              </li>
              <li>
                <a
                  href="/portfolio#events"
                  className="text-[14px] text-white/70 hover:text-white transition-colors duration-150"
                >
                  Event Photography
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[13px] font-medium tracking-widest uppercase text-white mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li className="text-[14px] text-white/70">
                <span className="block">Email</span>
                <a href="mailto:edward@vibeseffectmedia.com" className="text-white hover:text-white/80 transition-colors duration-150">
                  edward@vibeseffectmedia.com
                </a>
              </li>
              <li className="text-[14px] text-white/70">
                <span className="block">Phone</span>
                <a href="tel:+2348123456789" className="text-white hover:text-white/80 transition-colors duration-150">
                  +234 812 345 6789
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Copyright */}
          <div className="text-center text-[13px] text-white/60">
            <p>&copy; {currentYear} Vibes Effect Media. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}