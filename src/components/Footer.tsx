"use client";
import { useState } from "react";
import Link from "next/link";

const KONTO = "PL 00 0000 0000 0000 0000 0000 0000";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(KONTO.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <footer
      role="contentinfo"
      className="bg-[#0a1526] text-[#f4f4f4] border-t-4 border-[#b8860b] mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Column 1 – Parish info */}
        <div>
          <h3 className="font-serif text-2xl text-[#b8860b] mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined">church</span>
            Parafia Rudnik
          </h3>
          <p className="mb-6 text-sm text-gray-400 leading-relaxed">
            Parafia pw. św. Maksymiliana Marii Kolbego w Rudniku. Witamy na naszej oficjalnej stronie internetowej.
          </p>
          <address className="not-italic leading-loose text-[0.95rem]">
            <p className="flex items-start gap-3 mb-3">
              <span className="material-symbols-outlined text-[#b8860b] mt-1 text-xl">location_on</span>
              <span>
                ul. Centralna 161, Rudnik<br />
                32-440 Sułkowice
              </span>
            </p>
            <p className="flex items-center gap-3 mb-3">
              <span className="material-symbols-outlined text-[#b8860b] text-xl">phone</span>
              <a href="tel:+48122732120" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">+48 12 273 21 20</a>
            </p>
            <p className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#b8860b] text-xl">phone_iphone</span>
              <a href="tel:+48519580922" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">+48 519 580 922</a>
            </p>
          </address>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="font-serif text-2xl text-[#b8860b] mb-6">
            Nawigacja
          </h3>
          <ul className="flex flex-col gap-4 text-lg">
            <li>
              <Link href="/" className="hover:text-[#b8860b] transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#b8860b]">arrow_forward_ios</span> Strona Główna
              </Link>
            </li>
            <li>
              <Link href="/ogloszenia" className="hover:text-[#b8860b] transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#b8860b]">arrow_forward_ios</span> Ogłoszenia Duszpasterskie
              </Link>
            </li>
            <li>
              <Link href="/intencje" className="hover:text-[#b8860b] transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#b8860b]">arrow_forward_ios</span> Intencje Mszalne
              </Link>
            </li>
            <li>
              <Link href="/aktualnosci" className="hover:text-[#b8860b] transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#b8860b]">arrow_forward_ios</span> Aktualności
              </Link>
            </li>
            <li>
              <Link href="/kontakt" className="hover:text-[#b8860b] transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#b8860b]">arrow_forward_ios</span> Kontakt
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 – Kancelaria hours */}
        <div>
          <h3 className="font-serif text-2xl text-[#b8860b] mb-6">
            Kancelaria
          </h3>
          <table className="w-full text-[#f4f4f4] text-md border-collapse">
            <tbody>
              {[
                { dzien: "Poniedziałek", godz: "16:00 – 17:00" },
                { dzien: "Wtorek", godz: "7:30 – 8:30" },
                { dzien: "Piątek", godz: "16:00 – 17:00" },
                { dzien: "Sobota", godz: "7:30 – 8:30" },
              ].map((row) => (
                <tr key={row.dzien}>
                  <td className="py-3 border-b border-[#1a2b3c] text-left">{row.dzien}</td>
                  <td className="py-3 border-b border-[#1a2b3c] text-right font-bold text-white">{row.godz}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-gray-400 mt-4 italic">
            W środy, czwartki oraz niedziele i święta kancelaria jest nieczynna.
          </p>
        </div>

        {/* Column 4 – Konto bankowe */}
        <div>
          <h3 className="font-serif text-2xl text-[#b8860b] mb-6">
            Konto Bankowe
          </h3>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">
            Dobrowolne ofiary na potrzeby parafii oraz utrzymanie kościoła można wpłacać na poniższe konto:
          </p>
          
          <div className="mb-3">
            <div className="font-mono text-lg lg:text-xl text-[#f4f4f4] tracking-widest flex flex-wrap gap-y-2">
              {KONTO.split(' ').map((chunk, idx) => (
                <span key={idx} className={idx === 0 ? "text-[#b8860b] font-bold mr-2" : "mr-2"}>{chunk}</span>
              ))}
            </div>
          </div>
            
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 text-[#b8860b] hover:text-white transition-colors cursor-pointer text-sm font-bold uppercase tracking-wider bg-transparent border-none p-0 outline-none"
          >
            <span className="material-symbols-outlined text-[1.1rem]">
              {copied ? "done" : "content_copy"}
            </span>
            {copied ? "Skopiowano" : "Skopiuj numer"}
          </button>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-black py-6 px-4 flex flex-col items-center justify-center gap-3 text-[#a0aec0] text-sm tracking-widest uppercase border-t border-[#1a2b3c]">
        <div>© {new Date().getFullYear()} Parafia pw. św. Maksymiliana Marii Kolbego w Rudniku</div>
        <div className="text-xs text-gray-500 flex items-center gap-2">
          Wykonanie: <a href="https://bealang.pl" target="_blank" rel="noopener noreferrer" className="text-[#b8860b] hover:text-white transition-colors cursor-pointer normal-case tracking-normal text-sm font-semibold">bealang.pl</a>
        </div>
      </div>
    </footer>
  );
}
