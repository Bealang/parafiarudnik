"use client";
import { useState, useEffect } from "react";

export default function AccessibilityMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState<"normal" | "large" | "xlarge">("normal");
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    const savedFontSize = localStorage.getItem("a11y-font-size") as any;
    if (savedFontSize) setFontSize(savedFontSize);
    const savedContrast = localStorage.getItem("a11y-contrast");
    if (savedContrast === "true") setHighContrast(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove("text-size-normal", "text-size-large", "text-size-xlarge");
    document.documentElement.classList.add(`text-size-${fontSize}`);
    localStorage.setItem("a11y-font-size", fontSize);

    if (highContrast) {
      document.documentElement.classList.add("high-contrast");
    } else {
      document.documentElement.classList.remove("high-contrast");
    }
    localStorage.setItem("a11y-contrast", String(highContrast));
  }, [fontSize, highContrast]);

  return (
    <div className="fixed top-1/2 left-0 -translate-y-1/2 z-[100]" aria-label="Narzędzia ułatwień dostępu">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#1a2b3c] text-white p-3 border-[3px] border-l-0 border-[#b8860b] shadow-xl flex items-center justify-center hover:bg-[#b8860b] hover:text-[#1a2b3c] transition-colors group focus-visible:ring-4 focus-visible:ring-yellow-400"
        aria-label={isOpen ? "Zamknij menu dostępności" : "Otwórz menu dostępności"}
        aria-expanded={isOpen}
      >
        <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">
          accessibility_new
        </span>
      </button>

      <div 
        className={`absolute top-0 left-full ml-1 bg-white border-[3px] border-[#1a2b3c] p-6 shadow-2xl transition-all duration-300 w-80 ${
          isOpen ? "opacity-100 visible translate-x-0" : "opacity-0 invisible -translate-x-4"
        }`}
      >
        <div className="flex justify-between items-center mb-6 border-b-[3px] border-[#b8860b] pb-3">
          <h2 className="font-serif font-bold text-2xl text-[#1a2b3c] m-0">Dostępność</h2>
          <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-red-600 focus-visible:ring-4 focus-visible:ring-yellow-400 p-1" aria-label="Zamknij menu">
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">format_size</span>
            Rozmiar tekstu
          </h3>
          <div className="flex gap-2">
            <button 
              onClick={() => setFontSize("normal")}
              className={`flex-1 py-3 font-bold border-2 transition-colors focus-visible:ring-4 focus-visible:ring-yellow-400 ${fontSize === "normal" ? "bg-[#1a2b3c] text-white border-[#1a2b3c]" : "bg-gray-100 text-[#222222] border-gray-300 hover:border-[#1a2b3c]"}`}
              aria-label="Normalny rozmiar tekstu"
              aria-pressed={fontSize === "normal"}
            >
              A
            </button>
            <button 
              onClick={() => setFontSize("large")}
              className={`flex-1 py-3 font-bold text-lg border-2 transition-colors focus-visible:ring-4 focus-visible:ring-yellow-400 ${fontSize === "large" ? "bg-[#1a2b3c] text-white border-[#1a2b3c]" : "bg-gray-100 text-[#222222] border-gray-300 hover:border-[#1a2b3c]"}`}
              aria-label="Powiększony rozmiar tekstu"
              aria-pressed={fontSize === "large"}
            >
              A+
            </button>
            <button 
              onClick={() => setFontSize("xlarge")}
              className={`flex-1 py-3 font-bold text-xl border-2 transition-colors focus-visible:ring-4 focus-visible:ring-yellow-400 ${fontSize === "xlarge" ? "bg-[#1a2b3c] text-white border-[#1a2b3c]" : "bg-gray-100 text-[#222222] border-gray-300 hover:border-[#1a2b3c]"}`}
              aria-label="Bardzo duży rozmiar tekstu"
              aria-pressed={fontSize === "xlarge"}
            >
              A++
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">contrast</span>
            Kontrast
          </h3>
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => setHighContrast(false)}
              className={`py-3 px-4 font-bold border-2 text-center transition-colors focus-visible:ring-4 focus-visible:ring-yellow-400 ${!highContrast ? "bg-[#1a2b3c] text-white border-[#1a2b3c]" : "bg-gray-100 text-[#222222] border-gray-300 hover:border-[#1a2b3c]"}`}
              aria-pressed={!highContrast}
            >
              Standardowy
            </button>
            <button 
              onClick={() => setHighContrast(true)}
              className={`py-3 px-4 font-bold border-2 text-center transition-colors focus-visible:ring-4 focus-visible:ring-yellow-400 ${highContrast ? "bg-black text-yellow-300 border-yellow-300" : "bg-black text-yellow-300 border-black hover:border-yellow-300"}`}
              aria-pressed={highContrast}
            >
              Czarno-żółty
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
