"use client";
import { useState, useEffect } from "react";
import Pagination from "@/components/Pagination";

export default function IntencjeClient({ data }: { data: any[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(data[0]?.id || null);

  const ITEMS_PER_PAGE = 5;
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const currentItems = data.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handlePageChange = (p: number) => {
    setCurrentPage(p);
    const newItems = data.slice((p - 1) * ITEMS_PER_PAGE, p * ITEMS_PER_PAGE);
    if (newItems.length > 0) setExpandedId(newItems[0].id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="section-title">Intencje Mszalne</h1>

      <div className="flex flex-col gap-6">
        {currentItems.map((intencja) => {
          const isExpanded = expandedId === intencja.id;
          return (
            <div key={intencja.id} className="bg-white border border-[#d1d5db] shadow-sm overflow-hidden">
              <button 
                onClick={() => setExpandedId(isExpanded ? null : intencja.id)}
                className="w-full text-left p-6 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors border-b border-transparent"
                style={isExpanded ? { borderBottomColor: "#d1d5db" } : {}}
              >
                <h2 className="font-serif text-2xl text-[#1a2b3c] mb-0 m-0">
                  {intencja.tydzien}
                </h2>
                <span className="material-symbols-outlined text-3xl text-[#b8860b]">
                  {isExpanded ? "expand_less" : "expand_more"}
                </span>
              </button>
              
              {isExpanded && (
                <div className="p-6 md:p-10 prose prose-lg prose-headings:font-serif prose-headings:text-[#1a2b3c] prose-a:text-[#b8860b] max-w-none">
                  {intencja.tresc ? (
                    <div dangerouslySetInnerHTML={{ __html: intencja.tresc.replace(/&nbsp;/g, ' ') }} />
                  ) : (
                    <table className="classic-table">
                      <tbody>
                        {intencja.dni && intencja.dni.map((dzien: any, i: number) => (
                          <tr key={i}>
                            <td className="w-1/3 align-top font-bold text-[#1a2b3c] border-r border-[#d1d5db]">
                              {dzien.dzien}
                            </td>
                            <td className="w-2/3">
                              <ul className="list-disc pl-5 m-0 text-[#222222]">
                                {dzien.msze.map((msza: any, idx: number) => (
                                  <li key={idx} className="mb-2 last:mb-0">
                                    <strong>{msza.godzina}</strong> - {msza.intencja}
                                  </li>
                                ))}
                              </ul>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      </div>
    </div>
  );
}
