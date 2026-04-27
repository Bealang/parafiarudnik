export default function Pagination({ currentPage, totalPages, onPageChange }: { currentPage: number, totalPages: number, onPageChange: (p: number) => void }) {
  if (totalPages <= 1) return null;

  const getPaginationItems = () => {
    const items: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) items.push(i);
    } else {
      items.push(1);
      
      if (currentPage > 3) {
        items.push("...");
      }
      
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);
      
      if (currentPage === 1 || currentPage === 2) {
        end = 3;
      }
      if (currentPage === totalPages || currentPage === totalPages - 1) {
        start = totalPages - 2;
      }

      for (let i = start; i <= end; i++) {
        items.push(i);
      }
      
      if (currentPage < totalPages - 2) {
        items.push("...");
      }
      
      items.push(totalPages);
    }
    return items;
  };

  return (
    <div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
      {/* Przycisk Poprzednia */}
      <button 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="h-12 px-4 flex items-center justify-center border-2 font-bold transition-colors bg-white text-[#1a2b3c] border-[#d1d5db] hover:border-[#1a2b3c] disabled:opacity-50 disabled:pointer-events-none"
        aria-label="Poprzednia strona"
      >
        <span className="material-symbols-outlined">chevron_left</span>
      </button>

      {getPaginationItems().map((item, index) => {
        if (item === "...") {
          return (
            <span key={`dots-${index}`} className="w-12 h-12 flex items-center justify-center font-bold text-[#555555]">
              ...
            </span>
          );
        }

        const page = item as number;
        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-12 h-12 flex items-center justify-center border-2 font-bold transition-colors text-lg ${
              currentPage === page 
                ? "bg-[#1a2b3c] text-white border-[#1a2b3c]" 
                : "bg-white text-[#1a2b3c] border-[#d1d5db] hover:border-[#1a2b3c]"
            }`}
            aria-label={`Przejdź do strony ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </button>
        );
      })}

      {/* Przycisk Następna */}
      <button 
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="h-12 px-4 flex items-center justify-center border-2 font-bold transition-colors bg-white text-[#1a2b3c] border-[#d1d5db] hover:border-[#1a2b3c] disabled:opacity-50 disabled:pointer-events-none"
        aria-label="Następna strona"
      >
        <span className="material-symbols-outlined">chevron_right</span>
      </button>
    </div>
  );
}
