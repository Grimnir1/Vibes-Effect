import { useState, useEffect, useRef, useCallback } from "react";
import { LinkButton2 } from "../assets/Button";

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

const HeadshotIcon = () => (
    <Icon d={["M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10z", "M3 21a9 9 0 0 1 18 0"]} />
);
const CameraIcon = () => (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
);
const VideoIcon = () => (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
    </svg>
);
const HomeIcon = () => <Icon d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />;
const StarIcon = () => <Icon d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />;
const EditIcon = () => <Icon d={["M12 20h9", "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"]} />;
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
        className={`transition-transform duration-200 opacity-60 ${open ? "rotate-180 !opacity-100" : ""}`}
    >
        <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// ── Nav Data ───────────────────────────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
    { label: "Services", href: "/service" },
    { label: "Portfolio", href: "/portfolio" },
    {
        label: "About",
        columns: [
            { icon: <HomeIcon />, title: "About Us", description: "Our story and mission", href: "/about" },
            { icon: <StarIcon />, title: "Why Choose Us", description: "Why our clients choose us", href: "whychoseus" },
            // { icon: <EditIcon />, title: "Blog", description: "Latest news and insights", href: "blog" },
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
                <a
                    key={col.title}
                    href={col.href ?? "#"}
                    role="menuitem"
                    className="group flex-1 flex flex-col gap-1 p-3 rounded-xl no-underline hover:bg-white/5 transition-colors duration-150"
                >
                    <div className="w-8 h-8 rounded-lg bg-blue-900/30 border border-blue-400/20 flex items-center justify-center mb-1 text-blue-300/80 group-hover:bg-blue-900/50 transition-colors">
                        {col.icon}
                    </div>
                    <p className="text-[13px] font-medium text-white/90">{col.title}</p>
                    <p className="text-[12px] text-white/40 leading-snug">{col.description}</p>
                </a>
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
        "flex items-center gap-1.5 px-3.5 py-2 text-[15px] font-bold tracking-wide rounded-lg transition-all duration-150 hover:text-blue-500 text-white hover:bg-white whitespace-nowrap";

    if (!item.columns) {
        return (
            <a href={item.href} className={baseClass}>
                {item.label}
            </a>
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
        fixed inset-0 z-[99] flex flex-col
        bg-white backdrop-blur-xl
        px-8 mt-0 pt-[100px] pb-12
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
                        <a
                            href={item.href ?? "#"}
                            onClick={onClose}
                            className="block py-3/ pl-1 font-['Cormorant_Garamond',serif] text-[26px] font-normal text-blue-500 border-b border-white/6 last:border-b-0 no-underline transition-all duration-150 hover:text-blue-200/90 hover:pl-2.5"
                        >
                            {item.label}
                        </a>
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
                        ? "bg-white/45 mt-3 rounded-4xl w-full/ sm:w-7xl backdrop-blur-3xl border-b border-blue-400/[0.18]"
                        : "bg-transparent "
                    }
        `}
            >
                <div className="max-w-[1160px] mx-auto px-4 sm:px-7">
                    <div className="flex items-center justify-between h-[68px]">

                        {/* Logo */}
                        <a href="/" className="flex items-center gap-2.5 no-underline flex-shrink-0">
                            <img
                                src="https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778103002/logo_vnnvmo.png"
                                alt="Vibes Effect Media"
                                className="h-7 w-auto"
                            />
                        </a>

                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-0.5 text-blue-500">
                            {NAV_ITEMS.map((item) => (
                                <DesktopNavItem key={item.label} item={item} />
                            ))}
                        </div>

                        {/* Desktop CTA */}
                        <a
                            href="/contact"
                            className="hidden md:flex items-center gap-1.5 px-5 py-2.5 text-[13px] font-medium text-white bg-blue-700/75 border border-blue-400/40 rounded-lg no-underline transition-all duration-150 hover:bg-blue-600/88 hover:-translate-y-px active:translate-y-0"
                        >
                            Get in Touch <ArrowUpRight />
                        </a>

                        {/* Hamburger */}
                        <button
                            className="md:hidden flex items-center justify-center w-[38px] h-[38px] border border-white/12 bg-white/6 rounded-[9px] text-white/80 transition-colors hover:bg-white/10"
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