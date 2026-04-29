"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AccessibilityMenu from "./AccessibilityMenu";

const NAV_ITEMS = [
  { href: "/", label: "Start" },
  { href: "/ogloszenia", label: "Ogłoszenia" },
  { href: "/intencje", label: "Intencje" },
  { href: "/aktualnosci", label: "Aktualności" },
  { href: "/galeria", label: "Galeria" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Obsługa scrolla - zmiana tła i wysokości
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 200);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Blokowanie scrolla pod menu mobilnym
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  // Klasy dynamiczne dla navbara
  const navBg = (isHome && !scrolled) ? "bg-transparent" : "bg-[#1a2b3c]";
  const navShadow = scrolled ? "shadow-xl" : "";
  const navHeight = (isHome && scrolled) ? "h-[80px]" : "h-[110px]";

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${navBg} ${navShadow}`}
      >
        {/* TOP BAR (zawsze na wierzchu, nawet nad overlayem menu) */}
        <div className={`relative z-50 max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 px-4 md:px-8 ${navHeight}`}>
          
          {/* Logo */}
          <Link 
            href="/" 
            onClick={() => setOpen(false)}
            className="text-white font-bold font-serif text-2xl tracking-wider no-underline hover:text-[#b8860b] transition-colors drop-shadow-md"
          >
            Parafia Rudnik
          </Link>
          
          <div className="flex items-center gap-2 md:hidden">
            <AccessibilityMenu />
            <button
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className="relative w-12 h-12 flex flex-col justify-center items-center gap-[7px] text-white hover:text-[#b8860b] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#b8860b]"
              aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            >
              <span 
                className={`block w-8 h-[2px] bg-current transition-all duration-300 ease-in-out origin-center ${
                  open ? "rotate-45 translate-y-[9px]" : ""
                }`} 
              />
              <span 
                className={`block h-[2px] bg-current transition-all duration-300 ease-in-out ${
                  open ? "w-0 opacity-0" : "w-8 opacity-100"
                }`} 
              />
              <span 
                className={`block w-8 h-[2px] bg-current transition-all duration-300 ease-in-out origin-center ${
                  open ? "-rotate-45 -translate-y-[9px]" : ""
                }`} 
              />
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex justify-end items-center gap-1 lg:gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  className="relative px-3 py-2 group overflow-visible"
                >
                  <span className={`relative z-10 text-[0.95rem] lg:text-[1.05rem] font-bold uppercase tracking-wider transition-colors duration-300 drop-shadow-md ${isActive ? "text-[#b8860b]" : "text-white group-hover:text-[#b8860b]"}`}>
                    {item.label}
                  </span>
                  
                  {/* Animacja podkreślenia */}
                  <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-full h-[2px] bg-[#b8860b] transition-all duration-300 ease-out ${isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"}`} />
                </Link>
              );
            })}
            <div className="ml-2">
              <AccessibilityMenu />
            </div>
          </div>
        </div>

        {/* FULL-SCREEN MOBILE OVERLAY */}
        <div
          id="mobile-menu"
          className={`fixed inset-0 z-40 bg-[#0a1526] flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
        >
          <div className="flex flex-col items-center justify-center gap-10 w-full px-6 mt-16">
            {NAV_ITEMS.map((item, index) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: `${index * 50}ms` }}
                  className={`block text-3xl font-serif uppercase tracking-widest transition-all duration-500 transform ${open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"} ${isActive ? "text-[#b8860b] font-bold" : "text-white hover:text-[#b8860b]"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          
          <div className={`absolute bottom-10 text-[#555555] text-sm tracking-widest uppercase transition-all duration-700 delay-300 ${open ? "opacity-100" : "opacity-0"}`}>
            Parafia pw. Św. Maksymiliana
          </div>
        </div>
      </header>

      {/* Spacer zapobiegający ucięciu treści na podstronach */}
      {!isHome && (
        <div className="w-full bg-transparent h-[110px]" aria-hidden="true" />
      )}
    </>
  );
}
