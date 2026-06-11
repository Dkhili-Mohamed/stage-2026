import React, { useState } from "react";
import articlesData from "data/articles.js";
import Toast from "components/Toast.js";

const emptyForm = {
  title: "", author: "", category: "Tech", date: "", readTime: "5 min", image: "", excerpt: "", content: "",
};

const categories = ["Tech", "IA", "Développement", "Cybersécurité", "Cloud"];

const categoryColors = {
  "Tech":          "bg-lightBlue-100 text-lightBlue-600",
  "IA":            "bg-purple-100 text-purple-600",
  "Développement": "bg-green-100 text-green-600",
  "Cybersécurité": "bg-red-100 text-red-600",
  "Cloud":         "bg-teal-100 text-teal-600",
};

export default function AdminArticles() {
  const [articles, setArticles]   = useState(articlesData);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId]   = useState(null);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState(emptyForm);
  const [search, setSearch]       = useState("");
  const [toast, setToast]         = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, dir: "asc" });

  const filtered = articles.filter((a) =>
    [a.title, a.author, a.category].some((v) =>
      v.toLowerCase().includes(search.toLowerCase())
    )
  );

  const sorted = [...filtered].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const va = String(a[sortConfig.key] || "").toLowerCase();
    const vb = String(b[sortConfig.key] || "").toLowerCase();
    return sortConfig.dir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
  });

  const handleSort = (key) =>
    setSortConfig((prev) => ({ key, dir: prev.key === key && prev.dir === "asc" ? "desc" : "asc" }));

  const SortIcon = ({ col }) => (
    <i className={`fas ml-1 text-xs ${
      sortConfig.key === col
        ? sortConfig.dir === "asc" ? "fa-sort-up text-lightBlue-400" : "fa-sort-down text-lightBlue-400"
        : "fa-sort text-blueGray-300"
    }`}></i>
  );

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, date: new Date().toLocaleDateString("fr-TN") });
    setShowModal(true);
  };

  const openEdit = (article) => {
    setEditing(article.id);
    setForm({ ...article });
    setShowModal(true);
  };

  const confirmDelete = () => {
    setArticles(articles.filter((a) => a.id !== deleteId));
    setDeleteId(null);
    setToast({ message: "Article supprimé.", type: "info" });
  };

  const handleSave = () => {
    if (!form.title.trim() || !form.author.trim()) return;
    if (editing) {
      setArticles(articles.map((a) => (a.id === editing ? { ...form, id: editing } : a)));
      setToast({ message: "Article modifié avec succès !", type: "success" });
    } else {
      const newId = articles.length ? Math.max(...articles.map((a) => a.id)) + 1 : 1;
      setArticles([...articles, { ...form, id: newId }]);
      setToast({ message: "Article créé avec succès !", type: "success" });
    }
    setShowModal(false);
  };

  const thBtn = (col, label) => (
    <button onClick={() => handleSort(col)}
      className="flex items-center gap-0.5 hover:text-lightBlue-500 transition-colors font-bold uppercase text-xs tracking-wider">
      {label}<SortIcon col={col} />
    </button>
  );

  const thClass = "px-6 py-4 text-left bg-blueGray-50 text-blueGray-400";
  const tdClass = "px-6 py-4 text-sm align-middle border-t border-blueGray-50";

  return (
    <div className="flex flex-wrap">
      <div className="w-full mb-12 px-3">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Toolbar */}
          <div className="px-6 py-4 border-b border-blueGray-100 flex flex-wrap items-center gap-3 justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <i className="fas fa-search text-blueGray-300 text-xs"></i>
                </span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher..."
                  className="border border-blueGray-200 pl-8 pr-4 py-2 rounded-xl text-sm text-blueGray-600 focus:outline-none focus:border-lightBlue-400 w-52"
                />
              </div>
              <span className="text-xs text-blueGray-400 font-medium">
                {search ? `${filtered.length} / ${articles.length}` : articles.length} résultat{articles.length !== 1 ? "s" : ""}
              </span>
            </div>
            <button
              onClick={openCreate}
              className="flex items-center gap-2 bg-lightBlue-500 hover:bg-lightBlue-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition-all"
            >
              <i className="fas fa-plus"></i>Nouvel Article
            </button>
          </div>

          {/* Table */}
          <div className="block w-full overflow-x-auto">
            <table className="items-center w-full bg-transparent border-collapse">
              <thead>
                <tr>
                  <th className={thClass}>{thBtn("title",    "Titre")}</th>
                  <th className={thClass}>{thBtn("author",   "Auteur")}</th>
                  <th className={thClass}>{thBtn("category", "Catégorie")}</th>
                  <th className={thClass}>{thBtn("date",     "Date")}</th>
                  <th className={`${thClass} text-xs font-bold uppercase tracking-wider`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-14 text-blueGray-300">
                      <i className="fas fa-search text-3xl mb-3 block"></i>
                      <span className="text-sm">Aucun article trouvé</span>
                    </td>
                  </tr>
                ) : sorted.map((article) => (
                  <tr key={article.id} className="hover:bg-blueGray-50 transition-colors">
                    <td className={`${tdClass} font-semibold text-blueGray-700 max-w-xs truncate`}>
                      {article.title}
                    </td>
                    <td className={`${tdClass} text-blueGray-500`}>{article.author}</td>
                    <td className={tdClass}>
                      <span className={`font-bold px-3 py-1 rounded-full text-xs ${categoryColors[article.category] || "bg-blueGray-100 text-blueGray-600"}`}>
                        {article.category}
                      </span>
                    </td>
                    <td className={`${tdClass} text-blueGray-400 text-xs`}>{article.date}</td>
                    <td className={tdClass}>
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(article)}
                          className="flex items-center gap-1.5 text-xs font-bold text-lightBlue-500 hover:text-white hover:bg-lightBlue-500 border border-lightBlue-300 hover:border-lightBlue-500 px-3 py-1.5 rounded-lg transition-all">
                          <i className="fas fa-edit"></i>Modifier
                        </button>
                        <button onClick={() => setDeleteId(article.id)}
                          className="flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-white hover:bg-red-500 border border-red-200 hover:border-red-500 px-3 py-1.5 rounded-lg transition-all">
                          <i className="fas fa-trash"></i>Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal création/édition */}
      {showModal && (
        <>
          <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className="relative my-6 mx-auto w-full max-w-2xl px-4">
              <div className="border-0 rounded-2xl shadow-2xl flex flex-col w-full bg-white outline-none focus:outline-none">
                <div className="flex items-center justify-between p-6 border-b border-blueGray-100">
                  <h3 className="text-lg font-black text-blueGray-700">
                    {editing ? "Modifier l'article" : "Nouvel article"}
                  </h3>
                  <button onClick={() => setShowModal(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-blueGray-400 hover:text-blueGray-700 hover:bg-blueGray-100 transition-all text-xl font-bold">
                    ×
                  </button>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-blueGray-500 mb-1.5 uppercase tracking-wider">Titre *</label>
                      <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="border border-blueGray-200 px-4 py-2.5 rounded-xl w-full text-sm text-blueGray-700 focus:outline-none focus:border-lightBlue-400 focus:ring-2 focus:ring-lightBlue-100" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-blueGray-500 mb-1.5 uppercase tracking-wider">Auteur *</label>
                      <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })}
                        className="border border-blueGray-200 px-4 py-2.5 rounded-xl w-full text-sm text-blueGray-700 focus:outline-none focus:border-lightBlue-400 focus:ring-2 focus:ring-lightBlue-100" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-blueGray-500 mb-1.5 uppercase tracking-wider">Catégorie</label>
                      <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="border border-blueGray-200 px-4 py-2.5 rounded-xl w-full text-sm text-blueGray-700 focus:outline-none focus:border-lightBlue-400">
                        {categories.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-blueGray-500 mb-1.5 uppercase tracking-wider">Date</label>
                      <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="border border-blueGray-200 px-4 py-2.5 rounded-xl w-full text-sm text-blueGray-700 focus:outline-none focus:border-lightBlue-400 focus:ring-2 focus:ring-lightBlue-100" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-blueGray-500 mb-1.5 uppercase tracking-wider">Temps de lecture</label>
                      <input value={form.readTime} onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                        placeholder="5 min"
                        className="border border-blueGray-200 px-4 py-2.5 rounded-xl w-full text-sm text-blueGray-700 focus:outline-none focus:border-lightBlue-400 focus:ring-2 focus:ring-lightBlue-100" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-blueGray-500 mb-1.5 uppercase tracking-wider">URL de l'image</label>
                      <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}
                        className="border border-blueGray-200 px-4 py-2.5 rounded-xl w-full text-sm text-blueGray-700 focus:outline-none focus:border-lightBlue-400 focus:ring-2 focus:ring-lightBlue-100" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-blueGray-500 mb-1.5 uppercase tracking-wider">Extrait</label>
                      <textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                        rows={2} className="border border-blueGray-200 px-4 py-2.5 rounded-xl w-full text-sm text-blueGray-700 focus:outline-none focus:border-lightBlue-400 focus:ring-2 focus:ring-lightBlue-100 resize-none" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-blueGray-500 mb-1.5 uppercase tracking-wider">Contenu</label>
                      <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
                        rows={4} className="border border-blueGray-200 px-4 py-2.5 rounded-xl w-full text-sm text-blueGray-700 focus:outline-none focus:border-lightBlue-400 focus:ring-2 focus:ring-lightBlue-100 resize-none" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end px-6 pb-6 gap-3">
                  <button onClick={() => setShowModal(false)}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-blueGray-500 hover:bg-blueGray-100 transition-all">
                    Annuler
                  </button>
                  <button onClick={handleSave}
                    className="px-6 py-2.5 rounded-xl bg-lightBlue-500 hover:bg-lightBlue-600 text-white text-sm font-bold shadow transition-all">
                    Enregistrer
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      )}

      {/* Modal suppression */}
      {deleteId && (
        <>
          <div className="justify-center items-center flex fixed inset-0 z-50">
            <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-sm w-full mx-4 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <i className="fas fa-trash text-red-500 text-2xl"></i>
              </div>
              <h3 className="text-lg font-black text-blueGray-700 mb-2">Supprimer l'article ?</h3>
              <p className="text-sm text-blueGray-400 mb-8">Cette action est irréversible.</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => setDeleteId(null)}
                  className="px-6 py-2.5 rounded-xl border border-blueGray-200 text-blueGray-600 font-semibold text-sm hover:bg-blueGray-50 transition-all">
                  Annuler
                </button>
                <button onClick={confirmDelete}
                  className="px-6 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-sm shadow transition-all">
                  Supprimer
                </button>
              </div>
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
