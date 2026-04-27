import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strona nie znaleziona (404)",
};

export default function NotFound() {
  return (
    <div 
      className="min-h-[85vh] flex flex-col items-center justify-center relative text-white text-center px-4"
      style={{
        backgroundImage: "url('/parafiazdj.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Ciemny overlay zapewniający kontrast dla białego tekstu */}
      <div className="absolute inset-0 bg-[#0a1526] bg-opacity-80 z-0"></div>
      
      <div className="relative z-10 flex flex-col items-center max-w-3xl">
        <h1 className="font-serif text-8xl md:text-9xl font-bold text-[#b8860b] mb-2 drop-shadow-lg">404</h1>
        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 text-white drop-shadow-md">
          Nie znaleziono strony
        </h2>
        <hr className="w-24 border-t-2 border-[#b8860b] mb-6" />
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl font-light">
          Przepraszamy, ale strona której szukasz nie istnieje, została przeniesiona lub wpisany adres URL jest błędny.
        </p>
        
        <Link 
          href="/" 
          className="flex items-center gap-2 bg-[#b8860b] hover:bg-[#d4a017] text-white font-bold py-4 px-8 border border-[#9e7309] transition-colors text-lg uppercase tracking-wider"
        >
          <span className="material-symbols-outlined text-2xl">home</span>
          Wróć na stronę główną
        </Link>
      </div>
    </div>
  );
}
