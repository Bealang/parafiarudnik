"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

import Pagination from "@/components/Pagination";

type Ogloszenie = {
  id: string;
  tytul: string;
  data: string;
  tresc: string;
};

export default function OgloszeniaPage() {
  const [ogloszenia, setOgloszenia] = useState<Ogloszenie[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    fetch("/api/ogloszenia")
      .then((res) => res.json())
      .then((data) => {
        setOgloszenia(data);
        if (data.length > 0) setExpandedId(data[0].id);
        setLoading(false);
      });
  }, []);

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("pl-PL", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  const totalPages = Math.ceil(ogloszenia.length / ITEMS_PER_PAGE);
  const currentItems = ogloszenia.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handlePageChange = (p: number) => {
    setCurrentPage(p);
    const newItems = ogloszenia.slice((p - 1) * ITEMS_PER_PAGE, p * ITEMS_PER_PAGE);
    if (newItems.length > 0) setExpandedId(newItems[0].id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="section-title">Ogłoszenia Duszpasterskie</h1>

      {loading ? (
        <p className="text-xl text-[#555555]">Ładowanie ogłoszeń...</p>
      ) : (
        <div className="flex flex-col gap-6">
          {currentItems.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="bg-white border border-[#d1d5db] shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="w-full text-left p-6 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors border-b border-transparent"
                  style={isExpanded ? { borderBottomColor: "#d1d5db" } : {}}
                >
                  <div>
                    <h2 className="font-serif text-2xl text-[#1a2b3c] mb-2 m-0">
                      {item.tytul}
                    </h2>
                    <div className="flex items-center gap-2 text-[#555555] text-sm uppercase tracking-widest font-bold">
                      <span className="material-symbols-outlined text-[#b8860b] text-base">calendar_today</span>
                      <time dateTime={item.data}>{formatDate(item.data)}</time>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-3xl text-[#b8860b]">
                    {isExpanded ? "expand_less" : "expand_more"}
                  </span>
                </button>
                
                {isExpanded && (
                  <div 
                    className="p-8 prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-[#1a2b3c] prose-a:text-[#b8860b]"
                    dangerouslySetInnerHTML={{ __html: item.tresc.replace(/\n/g, '<br/>').replace(/&nbsp;/g, ' ') }}
                  />
                )}
              </article>
            );
          })}

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
      )}
    </div>
  );
}
