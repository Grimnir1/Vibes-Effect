import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { LinkButton2 } from "../assets/Button";
import { EditIcon } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────────
type DropdownColumn = {
    icon: React.ReactNode;
    title: string;
    description: string;
    href?: string;
};

type NavItem = {
    label: string;
    href?: string;
    columns?: DropdownColumn[];
};

// ── Icons ──────────────────────────────────────────────────────────────────────
const Icon = ({ d, ...props }: { d: string | string[];[k: string]: unknown }) => (
    <svg
        viewBox="0 0 24 24"
        width={18}
        height={18}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        {(Array.isArray(d) ? d : [d]).map((path, i) => (
            <path key={i} d={path} />
        ))}
    </svg>
);

const HomeIcon = () => <Icon d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />;
const StarIcon = () => <Icon d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />;
const ArrowUpRight = () => (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
        <path d="M2 10L10 2M10 2H5M10 2v5" />
    </svg>
);
const HamburgerIcon = () => (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round">
        <path d="M2 4.5h14M2 9h14M2 13.5h14" />
    </svg>
);
const CloseIcon = () => (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none" stroke="currentColor" className="text-blue-500" strokeWidth={1.7} strokeLinecap="round">
        <path d="M3 3l12 12M15 3L3 15" />
    </svg>
);
const ChevronDown = ({ open }: { open: boolean }) => (
    <svg
        width={12}
        height={12}
        viewBox="0 0 12 12"
        fill="none"
        className={`transition-transform duration-200 opacity-60 ${open ? "rotate-180 opacity-100!" : ""}`}
    >
        <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// ── Nav Data ───────────────────────────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    {
        label: "About",
        columns: [
            { icon: <HomeIcon />, title: "About Us", description: "Our story and mission", href: "/about" },
            { icon: <StarIcon />, title: "Why Choose Us", description: "Why our clients choose us", href: "/whychoseus" },
            { icon: <EditIcon />, title: "Client Testimonials", description: "What our clients say about us", href: "/testimonials" },
        ],
    },
];

// ── Hooks ──────────────────────────────────────────────────────────────────────
function useClickOutside(ref: React.RefObject<HTMLElement>, handler: () => void) {
    useEffect(() => {
        const listener = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) handler();
        };
        document.addEventListener("mousedown", listener);
        return () => document.removeEventListener("mousedown", listener);
    }, [ref, handler]);
}

function useScrolled(threshold = 20) {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > threshold);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [threshold]);
    return scrolled;
}

function useScrollDirection() {
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);
    const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const onScroll = () => {
            const currentScrollY = window.scrollY;

            // Show navbar when scrolling up
            if (currentScrollY < lastScrollY.current) {
                setIsVisible(true);
            }
            // Hide navbar when scrolling down (but keep it visible at the top)
            else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                setIsVisible(false);
            }

            lastScrollY.current = currentScrollY;

            // Reset timeout
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
            scrollTimeout.current = setTimeout(() => {
                setIsVisible(true);
            }, 3000); // Show navbar after 3 seconds of inactivity
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        };
    }, []);

    return isVisible;
}

// ── Mega Dropdown ──────────────────────────────────────────────────────────────
function MegaDropdown({ columns, open }: { columns: DropdownColumn[]; open: boolean }) {
    return (
        <div
            role="menu"
            aria-hidden={!open}
            className={`
        absolute top-[calc(100%+14px)] left-11/12
        bg-blue-500 backdrop-blur-2xl
        border border-[rgba(80,120,220,0.22)] rounded-2xl
        p-2 flex gap-0.5 min-w-105 z-50
        shadow-[0_24px_60px_rgba(0,0,10,0.55)]
        transition-all duration-180 ease-out origin-top
        translate-x-[-30%]
        ${open
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }
      `}
        >
            {columns.map((col) => (
                <Link
                    key={col.title}
                    to={col.href ?? "#"}
                    role="menuitem"
                    className="group flex-1 flex flex-col gap-1 p-3 rounded-xl no-underline hover:bg-white/5 transition-colors duration-150"
                >
                    <div className="w-8 h-8 rounded-lg bg-blue-900/30 border border-blue-400/20 flex items-center justify-center mb-1 text-blue-300/80 group-hover:bg-blue-900/50 transition-colors">
                        {col.icon}
                    </div>
                    <p className="text-[13px] font-medium text-white/90">{col.title}</p>
                    <p className="text-[12px] text-white/40 leading-snug">{col.description}</p>
                </Link>
            ))}
        </div>
    );
}

// ── Desktop Nav Item ───────────────────────────────────────────────────────────
function DesktopNavItem({ item }: { item: NavItem }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const close = useCallback(() => setOpen(false), []);
    useClickOutside(ref as React.RefObject<HTMLElement>, close);

    const baseClass =
        "flex items-center gap-1.5 px-3.5 py-2 text-[15px] font-bold tracking-wide rounded-lg transition-all duration-150 hover:text-blue-500  hover:bg-white whitespace-nowrap";

    if (!item.columns) {
        return (
            <Link to={item.href ?? "#"} className={baseClass}>
                {item.label}
            </Link>
        );
    }

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-haspopup="true"
                className={`${baseClass} border-none bg-transparent cursor-pointer font-[inherit] ${open ? "text-white bg-white/7" : ""}`}
            >
                {item.label}
                <ChevronDown open={open} />
            </button>
            <MegaDropdown columns={item.columns} open={open} />
        </div>
    );
}

// ── Mobile Menu ────────────────────────────────────────────────────────────────
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
    return (
        <div
            aria-hidden={!open}
            className={`
        fixed inset-0 z-99 flex flex-col
        bg-white backdrop-blur-xl
        px-8 mt-0 py-28 pb-12
        transition-opacity duration-250
        ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
        >
            {NAV_ITEMS.map((item) => (
                <div key={item.label} className="mb-9">
                    {item.columns ? (
                        <>
                            <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-blue-500 mb-3 pl-1">
                                {item.label}
                            </p>
                            {item.columns.map((col) => (
                                <a
                                    key={col.title}
                                    href={col.href ?? "#"}
                                    onClick={onClose}
                                    className="block py-3 pl-1 font-['Cormorant_Garamond',serif] text-[26px] font-normal text-blue-500 border-b border-white/6 last:border-b-0 no-underline transition-all duration-150 hover:text-blue-200/90 hover:pl-2.5"
                                >
                                    {col.title}
                                </a>
                            ))}
                        </>
                    ) : (
                            <Link
                            to={item.href ?? "#"}
                            onClick={onClose}
                            className="block py-3/ pl-1 font-['Cormorant_Garamond',serif] text-[26px] font-normal text-blue-500 border-b border-white/6 last:border-b-0 no-underline transition-all duration-150 hover:text-blue-200/90 hover:pl-2.5"
                        >
                            {item.label}
                        </Link>
                    )}
                </div>
            ))}
            <div className="mt-auto">
                {/* <a
          href="#"
          onClick={onClose}
          className="flex items-center justify-center gap-2 w-full py-4 text-[14px] font-medium text-white/95 bg-blue-700/70 border border-blue-400/35 rounded-xl no-underline transition-colors duration-150 hover:bg-blue-600/80"
        >
          Get in Touch <ArrowUpRight />
        </a> */}

                <LinkButton2 text="Get in Touch" href="/contact" />
            </div>
        </div>
    );
}

// ── Navbar ─────────────────────────────────────────────────────────────────────
export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const scrolled = useScrolled();
    const isNavbarVisible = useScrollDirection();

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        < >
            <nav
                className={`
          fixed top-0 left-0 right-0 mx-auto z-100
          transition-all duration-350 
          ${scrolled
                            ? "bg-white/90  mt-3 text-blue-500 rounded-4xl w-[95%] sm:max-w-7xl backdrop-blur-3xl border-b border-blue-400/18"
                        : "bg-transparent text-white"
                    }
        `}
                style={{
                    transform: isNavbarVisible ? "translateY(0)" : "translateY(-110%)",
                    transition: "transform 0.35s ease-out"
                }}
            >
                <div className="max-w-290 mx-auto px-4 sm:px-7">
                    <div className="flex items-center justify-between h-17">

                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2.5 no-underline shrink-0">
                            <img
                                src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778103002/logo_vnnvmo.png"
                                alt="Vibes Effect Media"
                                className="h-7 w-auto"
                            />
                        </Link>

                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-0.5 text-blue-500">
                            {NAV_ITEMS.map((item) => (
                                <DesktopNavItem key={item.label} item={item} />
                            ))}
                        </div>

                        {/* Desktop CTA */}
                        <Link
                            to="/contact"
                            className="hidden md:flex items-center gap-1.5 px-5 py-2.5 text-[13px] font-medium text-white bg-blue-700/75 border border-blue-400/40 rounded-lg no-underline transition-all duration-150 hover:bg-blue-600/88 hover:-translate-y-px active:translate-y-0"
                        >
                            Get in Touch <ArrowUpRight />
                        </Link>

                        {/* Hamburger */}
                        <button
                            className={`md:hidden flex items-center justify-center w-9.5 h-9.5 border border-white/12 bg-white/6 rounded-[9px] ${scrolled ? "text-blue-700/80" : "text-white/80"} transition-colors hover:bg-white/10`}
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileOpen}
                        >
                            {mobileOpen ? <CloseIcon /> : <HamburgerIcon />}
                        </button>
                    </div>
                </div>
            </nav>

            <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
        </>
    );
}