"use client";
import { useState } from "react";

const KONTO = "PL 00 0000 0000 0000 0000 0000 0000";

export default function KontaktClient() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(KONTO.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch { }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="section-title">Kontakt z Parafią</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">

        {/* Dane kontaktowe (Left) */}
        <div className="bg-white border border-[#d1d5db] p-8 lg:p-10 shadow-sm flex flex-col h-full">
          <h2 className="font-serif text-3xl text-[#1a2b3c] mb-8 pb-3 border-b-[3px] border-[#b8860b] flex items-center gap-3">
            <span className="material-symbols-outlined text-[#b8860b] text-4xl">home</span>
            Dane Kontaktowe
          </h2>

          <address className="not-italic flex-grow">
            <div className="mb-8">
              <strong className="block text-[#555555] text-sm uppercase tracking-widest mb-2">Adres</strong>
              <p className="text-xl text-[#222222] font-semibold m-0 leading-relaxed">
                ul. Centralna 161, Rudnik<br />
                32-440 Sułkowice
              </p>
            </div>
            <div className="mb-8">
              <strong className="block text-[#555555] text-sm uppercase tracking-widest mb-2">Telefony</strong>
              <div className="flex flex-col gap-3 mt-2">
                <a href="tel:+48122732120" className="text-xl text-[#1a2b3c] font-bold hover:text-[#b8860b] transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#b8860b]">phone</span>
                  +48 12 273 21 20
                </a>
                <a href="tel:+48519580922" className="text-xl text-[#1a2b3c] font-bold hover:text-[#b8860b] transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#b8860b]">phone_iphone</span>
                  +48 519 580 922
                </a>
              </div>
            </div>
          </address>

          <div className="mt-auto pt-8 border-t border-[#d1d5db]">
            <strong className="block text-[#1a2b3c] text-xl font-serif mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#b8860b]">account_balance</span>
              Konto Bankowe Parafii
            </strong>
            <div className="bg-[#f4f4f4] p-6 border border-[#d1d5db]">
              <code className="block font-mono text-xl md:text-2xl text-center mb-6 font-bold text-[#222222] tracking-wider break-all">
                {KONTO}
              </code>
              <button
                onClick={handleCopy}
                className="w-full flex justify-center items-center gap-2 bg-[#b8860b] hover:bg-[#d4a017] text-white font-bold py-4 px-6 border border-[#9e7309] transition-colors text-lg"
              >
                <span className="material-symbols-outlined">content_copy</span>
                {copied ? "Skopiowano Pomyślnie!" : "Skopiuj Numer Konta"}
              </button>
            </div>
          </div>
        </div>

        {/* Godziny kancelarii (Right) */}
        <div className="bg-white border border-[#d1d5db] p-8 lg:p-10 shadow-sm flex flex-col h-full">
          <h2 className="font-serif text-3xl text-[#1a2b3c] mb-8 pb-3 border-b-[3px] border-[#b8860b] flex items-center gap-3">
            <span className="material-symbols-outlined text-[#b8860b] text-4xl">schedule</span>
            Godziny Kancelarii
          </h2>
          <div className="flex-grow flex flex-col justify-center">
            <table className="w-full text-lg">
              <tbody>
                {[
                  { dzien: "Poniedziałek", godz: "16:00 – 17:00" },
                  { dzien: "Wtorek", godz: "7:30 – 8:30" },
                  { dzien: "Środa", godz: "zamknięta" },
                  { dzien: "Czwartek", godz: "zamknięta" },
                  { dzien: "Piątek", godz: "16:00 – 17:00" },
                  { dzien: "Sobota", godz: "7:30 – 8:30" },
                  { dzien: "Niedziela", godz: "zamknięta" },
                ].map((row) => (
                  <tr key={row.dzien} className="border-b border-dotted border-[#d1d5db] last:border-0">
                    <td className="py-5 text-[#555555] text-xl">{row.dzien}</td>
                    <td className={`py-5 text-right text-xl ${row.godz === "zamknięta" ? "text-[#888888] italic" : "font-bold text-[#1a2b3c]"}`}>
                      {row.godz}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Map spanning full width below */}
      <div className="bg-white border border-[#d1d5db] p-4 lg:p-6 shadow-sm">
        <h2 className="font-serif text-2xl text-[#1a2b3c] mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-[#b8860b]">map</span>
          Lokalizacja Parafii na mapie
        </h2>
        <div className="w-full h-[500px] border border-[#d1d5db]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d913.3755447837548!2d19.837673340846735!3d49.852375020649326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47166f62fecde1a1%3A0xcce2f8982fbb394e!2zS2_Fm2Npw7PFgiDFm3cuIE1ha3N5bWlsaWFuYSBLb2xiZSB3IFJ1ZG5pa3U!5e1!3m2!1spl!2spl!4v1777301804239!5m2!1spl!2spl"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Interaktywna mapa dojazdu do parafii"
          />
        </div>
      </div>
    </div>
  );
}
