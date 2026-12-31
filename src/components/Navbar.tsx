import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import Logo from "../components/Logo";

function LanguageSwitch({ language, onToggle }: { language: "id" | "en"; onToggle: () => void }) {
  return (
    <button onClick={onToggle} aria-label="Toggle language" className="relative flex items-center w-[72px] h-10 rounded-full bg-gray-200 dark:bg-white/10 p-1 transition-colors flex-shrink-0">
      <span className={`absolute top-1 left-1 w-8 h-8 rounded-full bg-white dark:bg-cardDark shadow-sm transition-transform duration-300 ${language === "en" ? "translate-x-8" : "translate-x-0"}`}></span>
      <span className={`relative z-10 w-8 text-center text-[11px] font-bold leading-none transition-colors ${language === "id" ? "text-primary" : "text-gray-500 dark:text-gray-400"}`}>ID</span>
      <span className={`relative z-10 w-8 text-center text-[11px] font-bold leading-none transition-colors ${language === "en" ? "text-primary" : "text-gray-500 dark:text-gray-400"}`}>EN</span>
    </button>
  );
}

function ThemeButton({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle dark mode"
      className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-white/10 text-gray-700 dark:text-white hover:text-primary dark:hover:text-primary transition-all flex-shrink-0"
    >
      <i className={isDark ? "bx bx-sun text-lg" : "bx bx-moon text-lg"}></i>
    </button>
  );
}

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  const isNavigatingRef = useRef(false);
  const navTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { language, toggleLanguage } = useLanguage();
  const t = translations[language].nav;

  useEffect(() => {
    if (localStorage.getItem("theme") === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  // Menyusutkan navbar menjadi lingkaran logo saat halaman di-scroll > 50px
  useEffect(() => {
    const handleScroll = () => {
      if (isNavigatingRef.current) return;

      const currentScrollY = window.scrollY || document.documentElement.scrollTop;

      if (currentScrollY > 50) {
        setIsScrolled(true);
        setIsMenuOpen(false); // Otomatis tutup dropdown mobile jika user mulai scroll
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    };
  }, []);

  const handleMenuClick = () => {
    isNavigatingRef.current = true;
    setIsScrolled(false);
    setIsMenuOpen(false);

    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    navTimeoutRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 900);
  };

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  const menuItems: { key: keyof typeof t; href: string }[] = [
    { key: "home", href: "#hero" },
    { key: "services", href: "#services" },
    { key: "portfolio", href: "#portfolio" },
    { key: "skills", href: "#skills" },
    { key: "experience", href: "#experience" },
    { key: "contact", href: "#contact" },
  ];

  useEffect(() => {
    const sectionIds = menuItems.map((item) => item.href.replace("#", ""));
    const sections = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const linkClass = (href: string) => {
    const isActive = activeSection === href.replace("#", "");
    return `inline-flex items-center px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
      isActive ? "text-primary bg-primary/10" : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10 hover:text-primary"
    }`;
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 p-4 flex flex-col items-center pointer-events-none">
      <div className="w-full max-w-7xl flex flex-col items-end relative">
        {/* Baris Utama Navbar */}
        <nav
          aria-label="Main Navigation"
          style={{
            width: isScrolled ? "3.5rem" : "100%",
          }}
          className={`pointer-events-auto glass-nav h-14 rounded-full relative overflow-hidden transition-[width,padding,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled ? "px-0 shadow-lg cursor-pointer hover:scale-105 hover:border-primary/50" : "px-5 lg:px-6"
          }`}
          onClick={() => {
            if (isScrolled) {
              setIsScrolled(false);
            }
          }}
        >
          <div className="flex items-center justify-between w-full h-full">
            {/* Logo */}
            <a
              href="#hero"
              aria-label={isScrolled ? "Open navigation menu" : "Back to top"}
              onClick={(e) => {
                if (isScrolled) {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsScrolled(false);
                } else {
                  handleMenuClick();
                }
              }}
              className={`flex items-center justify-center text-xl font-bold text-gray-900 dark:text-white tracking-tight relative group flex-shrink-0 h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isScrolled ? "w-14" : "w-auto gap-2.5"
              }`}
            >
              <Logo className={`w-auto text-gray-900 dark:text-white group-hover:text-primary transition-all duration-500 ${isScrolled ? "h-6" : "h-7"}`} />
              {!isScrolled && <span className="hidden lg:block absolute bottom-2 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>}
            </a>

            {/* Desktop Menu */}
            <div
              className={`hidden lg:flex flex-1 justify-center transition-all duration-300 ease-out ${isScrolled ? "opacity-0 max-w-0 overflow-hidden pointer-events-none translate-x-4" : "opacity-100 max-w-3xl translate-x-0 delay-100"}`}
            >
              <ul className="flex items-center space-x-2">
                {menuItems.map((item) => (
                  <li key={item.key}>
                    <a href={item.href} onClick={handleMenuClick} className={linkClass(item.href)}>
                      {t[item.key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop Controls */}
            <div
              className={`hidden lg:flex items-center gap-3 flex-shrink-0 transition-all duration-300 ease-out ${
                isScrolled ? "opacity-0 max-w-0 overflow-hidden pointer-events-none translate-x-4" : "opacity-100 max-w-[160px] translate-x-0 delay-100"
              }`}
            >
              <LanguageSwitch language={language} onToggle={toggleLanguage} />
              <ThemeButton isDark={isDark} onToggle={toggleTheme} />
            </div>

            {/* Mobile & Tablet: Hamburger */}
            <div className={`flex lg:hidden items-center flex-shrink-0 transition-all duration-300 ease-out ${isScrolled ? "opacity-0 max-w-0 overflow-hidden pointer-events-none" : "opacity-100 max-w-[48px] delay-100"}`}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMenuOpen(!isMenuOpen);
                }}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 dark:border-white/20 text-gray-700 dark:text-white active:scale-95 transition-transform"
              >
                <i className={isMenuOpen ? "bx bx-x text-2xl" : "bx bx-menu text-2xl"}></i>
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile & Tablet Dropdown Panel */}
        <div
          className={`lg:hidden w-full glass-nav rounded-3xl mt-3 p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${
            isMenuOpen && !isScrolled ? "pointer-events-auto opacity-100 translate-y-0 scale-100 visible" : "pointer-events-none opacity-0 -translate-y-3 scale-95 invisible absolute top-14 left-0"
          }`}
        >
          <div className="flex flex-col gap-1.5">
            {menuItems.map((item) => (
              <a key={item.key} href={item.href} onClick={handleMenuClick} className={`${linkClass(item.href)} w-full py-2.5`}>
                {t[item.key]}
              </a>
            ))}

            <div className="flex items-center justify-between gap-3 mt-2 pt-3 border-t border-gray-200 dark:border-white/10">
              <span className="text-xs font-mono text-gray-500 dark:text-gray-400 uppercase tracking-wider px-2">{language === "id" ? "Pengaturan" : "Settings"}</span>
              <div className="flex items-center gap-3">
                <LanguageSwitch language={language} onToggle={toggleLanguage} />
                <ThemeButton isDark={isDark} onToggle={toggleTheme} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
