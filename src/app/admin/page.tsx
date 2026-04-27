"use client";
import { useState, useEffect } from "react";
import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';
import Pagination from "@/components/Pagination";

// Dynamiczny import edytora (Quill działa tylko w przeglądarce)
const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const QUILL_MODULES = {
  toolbar: [
    [{ 'header': [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'color': [] }, { 'background': [] }],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'align': [] }],
    ['clean']
  ],
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<"ogloszenia" | "intencje" | "aktualnosci">("ogloszenia");
  const [items, setItems] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Form states
  const [formTytul, setFormTytul] = useState("");
  const [formTresc, setFormTresc] = useState("");
  const [formData, setFormData] = useState(new Date().toISOString().split("T")[0]);
  const [isParsing, setIsParsing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Check auth
  useEffect(() => {
    fetch("/api/auth")
      .then(res => res.json())
      .then(data => {
        if (data.authenticated) setAuthenticated(true);
      });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    
    if (res.ok) {
      setAuthenticated(true);
    } else {
      setAuthError("Nieprawidłowe hasło!");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
    setPassword("");
  };

  // Fetch data when authenticated or tab changes
  useEffect(() => {
    if (!authenticated) return;
    fetch(`/api/${activeTab}`)
      .then(res => res.json())
      .then(data => setItems(data));
  }, [authenticated, activeTab]);

  const handleDelete = async (id: string) => {
    if (!confirm("Na pewno usunąć?")) return;
    await fetch(`/api/${activeTab}?id=${id}`, { method: "DELETE" });
    setItems(items.filter(i => i.id !== id));
  };

  const processFile = async (file: File) => {
    if (!file.name.toLowerCase().endsWith(".docx") && !file.name.toLowerCase().endsWith(".pdf")) {
      alert("Proszę wybrać plik DOCX lub PDF.");
      return;
    }

    setIsParsing(true);
    const formDataObj = new FormData();
    formDataObj.append("file", file);

    try {
      const res = await fetch("/api/parse-document", {
        method: "POST",
        body: formDataObj,
      });

      if (!res.ok) {
        throw new Error("Błąd serwera podczas parsowania pliku");
      }

      const data = await res.json();
      setFormTresc(prev => prev + (prev ? "<br/>" : "") + data.html);

    } catch (error) {
      console.error(error);
      alert("Wystąpił błąd podczas odczytu pliku. Upewnij się, że nie jest on uszkodzony.");
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const payload = activeTab === "intencje" 
      ? { tydzien: formTytul, tresc: formTresc }
      : { tytul: formTytul, data: formData || new Date().toISOString().split("T")[0], tresc: formTresc };

    if (editingId) {
      (payload as any).id = editingId;
      const res = await fetch(`/api/${activeTab}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const updatedItem = await res.json();
        setItems(items.map(i => i.id === editingId ? updatedItem : i));
        setFormTytul("");
        setFormTresc("");
        setFormData("");
        setEditingId(null);
        alert("Zaktualizowano pomyślnie!");
      } else {
        alert("Wystąpił błąd podczas aktualizacji");
      }
    } else {
      const res = await fetch(`/api/${activeTab}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const newItem = await res.json();
        setItems([newItem, ...items]);
        setFormTytul("");
        setFormTresc("");
        setFormData("");
        alert("Dodano pomyślnie!");
      } else {
        alert("Wystąpił błąd podczas dodawania");
      }
    }
  };

  const handleEditClick = (item: any) => {
    setEditingId(item.id);
    if (activeTab === "intencje") {
      setFormTytul(item.tydzien || "");
    } else {
      setFormTytul(item.tytul || "");
      setFormData(item.data || "");
    }
    setFormTresc(item.tresc || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-24">
        <div className="bg-white border border-[var(--border)] p-10 shadow-lg text-center">
          <span className="material-symbols-outlined text-[var(--gold)] text-6xl mb-4">lock</span>
          <h1 className="font-serif text-3xl text-[var(--navy)] mb-8 border-b-2 border-[var(--gold)] pb-4">Panel Administracyjny</h1>
          
          <form onSubmit={handleLogin} className="flex flex-col gap-6 text-left">
            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-[var(--text-mid)] mb-2">Hasło dostępu</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border-2 border-[var(--border)] p-4 text-xl focus:border-[var(--navy)] outline-none"
                placeholder="Wprowadź hasło..."
              />
            </div>
            {authError && <p className="text-red-600 font-bold">{authError}</p>}
            <button type="submit" className="btn-primary w-full py-4 text-lg justify-center mt-2">
              Zaloguj się
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10 border-b-4 border-[var(--gold)] pb-4">
        <h1 className="font-serif text-4xl text-[var(--navy)] m-0">Panel Administracyjny</h1>
        <button onClick={handleLogout} className="btn-outline border-[2px] text-sm py-2">
          <span className="material-symbols-outlined text-base">logout</span> Wyloguj
        </button>
      </div>

      <div className="flex gap-4 mb-10 border-b border-[var(--border)]">
        {[
          { id: "ogloszenia", label: "Ogłoszenia" },
          { id: "intencje", label: "Intencje Mszalne" },
          { id: "aktualnosci", label: "Aktualności" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any);
              setFormTytul("");
              setFormTresc("");
              setFormData(new Date().toISOString().split("T")[0]);
              setEditingId(null);
              setCurrentPage(1);
            }}
            className={`py-4 px-8 font-bold uppercase tracking-wider text-lg border-b-4 transition-colors ${activeTab === tab.id ? "border-[var(--navy)] text-[var(--navy)] bg-gray-50" : "border-transparent text-[var(--text-mid)] hover:text-[var(--navy)] hover:bg-gray-50"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* ADD / EDIT FORM */}
        <div className="bg-white border border-[var(--border)] p-8 shadow-sm h-max">
          <h2 className="font-serif text-2xl text-[var(--navy)] mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-[var(--gold)]">
              {editingId ? "edit" : "add_circle"}
            </span>
            {editingId ? `Edytuj (${activeTab})` : `Dodaj nowe (${activeTab})`}
          </h2>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-[var(--text-mid)] mb-2">
                {activeTab === "intencje" ? "Tytuł (Tydzień)" : "Tytuł"}
              </label>
              <input 
                type="text" 
                required
                value={formTytul}
                onChange={e => setFormTytul(e.target.value)}
                className="w-full border-2 border-[var(--border)] p-3 focus:border-[var(--navy)] outline-none"
              />
            </div>

            {activeTab !== "intencje" && (
              <div>
                <label className="block text-sm font-bold uppercase tracking-wider text-[var(--text-mid)] mb-2">
                  Data
                </label>
                <input 
                  type="date" 
                  required
                  value={formData}
                  onChange={e => setFormData(e.target.value)}
                  className="w-full border-2 border-[var(--border)] p-3 focus:border-[var(--navy)] outline-none"
                />
              </div>
            )}

            <div>
              <div className="mb-6">
                <input 
                  type="file" 
                  id="docUpload" 
                  accept=".pdf,.docx" 
                  onChange={handleFileUpload} 
                  className="hidden" 
                  disabled={isParsing}
                />
                <label 
                  htmlFor="docUpload" 
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`flex flex-col items-center justify-center gap-2 w-full border-[3px] border-dashed p-6 text-[var(--navy)] font-bold uppercase tracking-wider cursor-pointer transition-all ${
                    isDragging 
                      ? "border-[var(--navy)] bg-yellow-100/80 scale-[1.01]" 
                      : "border-[var(--gold)] bg-yellow-50/50 hover:bg-yellow-100"
                  } ${isParsing ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <span className="material-symbols-outlined text-4xl text-[var(--gold)]">
                    {isParsing ? "hourglass_top" : "cloud_upload"}
                  </span>
                  <span className="text-center text-lg mt-1">
                    {isParsing ? "Przetwarzanie pliku..." : "Kliknij tutaj, aby zaimportować treść z DOCX lub PDF"}
                  </span>
                  <span className="text-sm text-[var(--text-mid)] font-normal normal-case mt-1">
                    Plik zostanie automatycznie wklejony do edytora poniżej.
                  </span>
                </label>
              </div>

              <label className="block text-sm font-bold uppercase tracking-wider text-[var(--text-mid)] mb-2">
                Treść (Edytor wizualny)
              </label>

              <div className="bg-white text-black border-2 border-[var(--border)] focus-within:border-[var(--navy)] transition-colors">
                <ReactQuill 
                  theme="snow" 
                  value={formTresc} 
                  onChange={setFormTresc} 
                  modules={QUILL_MODULES}
                  className="min-h-[300px]"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <button type="submit" className="btn-primary py-4 text-lg justify-center flex-1">
                {editingId ? "Zaktualizuj publikację" : "Zapisz publikację"}
              </button>
              {editingId && (
                <button 
                  type="button" 
                  onClick={() => {
                    setEditingId(null);
                    setFormTytul("");
                    setFormTresc("");
                    setFormData(new Date().toISOString().split("T")[0]);
                  }}
                  className="btn-outline py-4 text-lg justify-center flex-1"
                >
                  Anuluj edycję
                </button>
              )}
            </div>
          </form>
        </div>

        {/* LIST */}
        <div>
          <h2 className="font-serif text-2xl text-[var(--navy)] mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-[var(--gold)]">list</span>
            Opublikowane ({items.length})
          </h2>
          
          <div className="flex flex-col gap-4">
            {items.slice((currentPage - 1) * 10, currentPage * 10).map(item => (
              <div key={item.id} className="bg-white border border-[var(--border)] p-5 shadow-sm flex justify-between items-center group hover:border-[var(--navy)] transition-colors">
                <div>
                  <h3 className="font-bold text-lg text-[var(--navy)] m-0">{item.tytul || item.tydzien}</h3>
                  {item.data && <p className="text-sm text-[var(--text-mid)] m-0 mt-1">{item.data}</p>}
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEditClick(item)}
                    className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white p-3 border border-blue-200 hover:border-blue-600 transition-colors flex items-center justify-center"
                    title="Edytuj wpis"
                  >
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white p-3 border border-red-200 hover:border-red-600 transition-colors flex items-center justify-center"
                    title="Usuń wpis"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </div>
            ))}
            
            {items.length === 0 && (
              <p className="text-center text-[var(--text-mid)] py-10 bg-gray-50 border border-dashed border-[var(--border)]">
                Brak wpisów w tej kategorii.
              </p>
            )}
          </div>
          
          {items.length > 0 && (
            <div className="mt-8">
              <Pagination 
                currentPage={currentPage} 
                totalPages={Math.ceil(items.length / 10)} 
                onPageChange={setCurrentPage} 
              />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
