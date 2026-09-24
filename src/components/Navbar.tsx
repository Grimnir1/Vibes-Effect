import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  // Building2,
  Camera,
  ChevronDown,
  CircleHelp,
  Menu,
  MessageCircle,
  Sparkles,
  UserRound,
  Video,
  X,
} from "lucide-react";

type MenuLink = {
  title: string;
  description: string;
  to: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
};

type NavigationItem = {
  label: string;
  to?: string;
  links?: MenuLink[];
};

const navigation: NavigationItem[] = [
  {
    label: "Services",
    links: [
      { title: "Video Production", description: "Cinematic stories in motion", to: "/video-production", icon: Video },
      { title: "Photography", description: "Portraits, weddings & events", to: "/photography", icon: Camera },
      { title: "Headshots", description: "Confident, considered portraits", to: "/headshots", icon: UserRound },
    ],
  },
  {
    label: "Information",
    links: [
      { title: "About", description: "The people behind the frame", to: "/about", icon: Sparkles },
      { title: "Reviews", description: "A few words from our clients", to: "/reviews", icon: MessageCircle },
      // { title: "Clients", description: "Brands and people we partner with", to: "/clients", icon: Building2 },
      { title: "FAQ", description: "Answers before we begin", to: "/faq", icon: CircleHelp },
      { title: "Blog", description: "Notes, ideas and recent work", to: "/blog", icon: BookOpen },
    ],
  },
  { label: "Why Choose Us", to: "/why-chose-us" },
//   { label: "Workshops", to: "/contact" },
];

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scrolled;
}

function useNavbarVisibility() {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const animationFrame = useRef<number | null>(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateVisibility = () => {
      const currentScrollY = window.scrollY;
      const scrollDistance = currentScrollY - lastScrollY.current;

      if (currentScrollY < 80) {
        setVisible(true);
      } else if (scrollDistance > 8) {
        setVisible(false);
      } else if (scrollDistance < -8) {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
      animationFrame.current = null;
    };

    const handleScroll = () => {
      if (animationFrame.current === null) {
        animationFrame.current = window.requestAnimationFrame(updateVisibility);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame.current !== null) window.cancelAnimationFrame(animationFrame.current);
    };
  }, []);

  return visible;
}

function MenuPanel({ links, onNavigate }: { links: MenuLink[]; onNavigate?: () => void }) {
  return (
    <div className="p-2">
      {links.map(({ title, to }) => (
        <Link
          key={title}
          to={to}
          onClick={onNavigate}
          className="block px-2 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.05em] text-white no-underline transition-colors hover:bg-white/15 focus-visible:bg-white/15 focus-visible:outline-none"
        >
          {title}
        </Link>
      ))}
    </div>
  );
}

function DesktopDropdown({ item, overHero }: { item: NavigationItem; overHero: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  if (!item.links) {
    return (
      <NavLink
        to={item.to ?? "/"}
        className={({ isActive }) =>
          `relative px-3 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] transition-colors hover:text-blue-500 ${isActive ? "text-blue-500" : overHero ? "text-white hover:text-white/75" : "text-[#071422]"}`
        }
      >
        {item.label}
      </NavLink>
    );
  }

  return (
    <div ref={wrapperRef} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-1 px-3 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] transition-colors ${open ? "text-blue-500" : overHero ? "text-white hover:text-white/75" : "text-[#071422] hover:text-blue-500"}`}
      >
        {item.label}
        <ChevronDown size={14} strokeWidth={1.5} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`absolute left-0 top-full z-50 mt-0 w-[172px] border border-blue-500 bg-blue-500 p-0 shadow-[0_14px_30px_rgba(0,0,0,0.2)] transition-all duration-150 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        <MenuPanel links={item.links} onNavigate={() => setOpen(false)} />
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[90] overflow-y-auto bg-white px-6 pb-8 pt-28 transition-all duration-300 md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      <div className={`mx-auto max-w-md transition-transform duration-300 ${open ? "translate-y-0" : "translate-y-4"}`}>
        <div className="border-t border-[#071422]/10">
          {navigation.map((item) => (
            <section key={item.label} className="border-b border-[#071422]/10 py-5">
              {item.links ? (
                <>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071422]/45">{item.label}</p>
                  <div className="space-y-1">
                    {item.links.map(({ title, to }) => (
                      <Link key={title} to={to} onClick={onClose} className="block py-1 font-serif text-[25px] text-[#071422] no-underline transition-colors hover:text-blue-500">
                        {title}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link to={item.to ?? "/"} onClick={onClose} className="font-serif text-[25px] text-[#071422] no-underline transition-colors hover:text-blue-500">
                  {item.label}
                </Link>
              )}
            </section>
          ))}
        </div>
        <Link
          to="/contact"
          onClick={onClose}
          className="mt-8 flex items-center justify-between bg-blue-500 px-5 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white no-underline transition-transform hover:-translate-y-0.5"
        >
          Book Now! <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled();
  const navbarVisible = useNavbarVisibility();
  const location = useLocation();
  const overHero = location.pathname === "/" && !scrolled;

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed inset-x-0 top-0 z-[100] border-b transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out ${mobileOpen || navbarVisible ? "translate-y-0" : "-translate-y-full"} ${overHero ? "border-transparent bg-transparent" : "border-[#071422]/10 bg-white shadow-[0_8px_28px_rgba(0,0,0,0.09)]"}`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/" className="flex shrink-0 items-center no-underline" aria-label="Vibes Effect Media home">
            <img src="/logo.png" alt="Vibes Effect Media" className="h-9 w-auto sm:h-10" />
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => <DesktopDropdown key={item.label} item={item} overHero={overHero} />)}
          </div>

          <Link
            to="/contact"
            className="hidden items-center gap-2 bg-blue-500 px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white no-underline transition-all hover:-translate-y-0.5 hover:bg-[#078fc5] lg:flex"
          >
            Book now! <ArrowUpRight size={15} strokeWidth={2} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`relative z-[101] inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors md:hidden ${mobileOpen || !overHero ? "border-[#071422]/20 text-[#071422] hover:border-blue-500 hover:text-blue-500" : "border-white/55 text-white hover:border-white hover:bg-white/10"}`}
          >
            {mobileOpen ? <X size={19} strokeWidth={1.5}  /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
