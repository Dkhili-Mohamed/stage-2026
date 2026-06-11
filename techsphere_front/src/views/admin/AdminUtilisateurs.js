import React, { useState } from "react";
import Toast from "components/Toast.js";

const mockUsers = [
  { id: 1, name: "Ahmed Ben Ali",    email: "ahmed@techsphere.tn",   role: "Membre", status: "actif",  joined: "15 Jan 2026" },
  { id: 2, name: "Sarra Mejri",      email: "sarra@techsphere.tn",   role: "Membre", status: "actif",  joined: "20 Jan 2026" },
  { id: 3, name: "Karim Trabelsi",   email: "karim@techsphere.tn",   role: "Admin",  status: "actif",  joined: "10 Jan 2026" },
  { id: 4, name: "Mehdi Gharbi",     email: "mehdi@techsphere.tn",   role: "Membre", status: "actif",  joined: "01 Fév 2026" },
  { id: 5, name: "Ines Ferchichi",   email: "ines@techsphere.tn",    role: "Membre", status: "bloqué", joined: "05 Fév 2026" },
  { id: 6, name: "Youssef Hamdi",    email: "youssef@techsphere.tn", role: "Membre", status: "actif",  joined: "12 Fév 2026" },
  { id: 7, name: "Rim Chaabane",     email: "rim@techsphere.tn",     role: "Membre", status: "actif",  joined: "18 Mar 2026" },
];

export default function AdminUtilisateurs() {
  const [users, setUsers]           = useState(mockUsers);
  const [search, setSearch]         = useState("");
  const [toast, setToast]           = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, dir: "asc" });

  const filtered = users.filter((u) =>
    [u.name, u.email, u.role].some((v) =>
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

  const thBtn = (col, label) => (
    <button onClick={() => handleSort(col)}
      className="flex items-center gap-0.5 hover:text-lightBlue-500 transition-colors font-bold uppercase text-xs tracking-wider">
      {label}<SortIcon col={col} />
    </button>
  );

  const toggleBlock = (id) => {
    const user = users.find((u) => u.id === id);
    const next = user.status === "actif" ? "bloqué" : "actif";
    setUsers(users.map((u) => u.id === id ? { ...u, status: next } : u));
    setToast({
      message: next === "bloqué" ? `${user.name} a été bloqué.` : `${user.name} a été débloqué.`,
      type: next === "bloqué" ? "error" : "success",
    });
  };

  const actifs  = users.filter((u) => u.status === "actif").length;
  const bloques = users.filter((u) => u.status === "bloqué").length;

  const thClass = "px-6 py-4 text-left bg-blueGray-50 text-blueGray-400";
  const tdClass = "px-6 py-4 text-sm align-middle border-t border-blueGray-50";

  return (
    <div className="flex flex-wrap">
      {/* Stat cards */}
      <div className="w-full px-3 mb-6 flex flex-wrap gap-4">
        {[
          { label: "Total",   value: users.length, icon: "fa-users",      bg: "bg-lightBlue-50", color: "text-lightBlue-500", accent: "from-lightBlue-400 to-lightBlue-600" },
          { label: "Actifs",  value: actifs,        icon: "fa-user-check", bg: "bg-green-50",     color: "text-green-500",     accent: "from-green-400 to-green-600" },
          { label: "Bloqués", value: bloques,       icon: "fa-user-slash", bg: "bg-red-50",       color: "text-red-500",       accent: "from-red-400 to-red-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl shadow-lg overflow-hidden flex-1 min-w-32">
            <div className={`h-1.5 bg-gradient-to-r ${s.accent}`}></div>
            <div className="p-5 flex items-center gap-4">
              <div className={`w-12 h-12 ${s.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <i className={`fas ${s.icon} ${s.color} text-lg`}></i>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-blueGray-400 tracking-wider">{s.label}</p>
                <p className="text-3xl font-black text-blueGray-800">{s.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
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
                {search ? `${filtered.length} / ${users.length}` : users.length} utilisateur{users.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          <div className="block w-full overflow-x-auto">
            <table className="items-center w-full bg-transparent border-collapse">
              <thead>
                <tr>
                  <th className={thClass}>{thBtn("name",   "Utilisateur")}</th>
                  <th className={thClass}>{thBtn("email",  "Email")}</th>
                  <th className={thClass}>{thBtn("role",   "Rôle")}</th>
                  <th className={thClass}>{thBtn("joined", "Inscription")}</th>
                  <th className={`${thClass} text-xs font-bold uppercase tracking-wider`}>Statut</th>
                  <th className={`${thClass} text-xs font-bold uppercase tracking-wider`}>Action</th>
                </tr>
              </thead>
              <tbody>
                {sorted.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-14 text-blueGray-300">
                      <i className="fas fa-search text-3xl mb-3 block"></i>
                      <span className="text-sm">Aucun utilisateur trouvé</span>
                    </td>
                  </tr>
                ) : sorted.map((user) => (
                  <tr key={user.id} className="hover:bg-blueGray-50 transition-colors">
                    <td className={`${tdClass} font-semibold text-blueGray-700`}>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blueGray-200 to-blueGray-300 flex items-center justify-center flex-shrink-0">
                          <i className="fas fa-user text-blueGray-500 text-xs"></i>
                        </div>
                        {user.name}
                      </div>
                    </td>
                    <td className={`${tdClass} text-blueGray-400 text-xs`}>{user.email}</td>
                    <td className={tdClass}>
                      <span className={`font-bold px-3 py-1 rounded-full text-xs ${
                        user.role === "Admin"
                          ? "bg-purple-100 text-purple-600"
                          : "bg-blueGray-100 text-blueGray-600"
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className={`${tdClass} text-blueGray-400 text-xs`}>{user.joined}</td>
                    <td className={tdClass}>
                      <span className={`font-bold px-3 py-1 rounded-full text-xs ${
                        user.status === "actif"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className={tdClass}>
                      <button
                        onClick={() => toggleBlock(user.id)}
                        disabled={user.role === "Admin"}
                        className={`flex items-center gap-1.5 text-xs font-bold px-4 py-1.5 rounded-lg shadow transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                          user.status === "actif"
                            ? "bg-red-500 hover:bg-red-600 text-white"
                            : "bg-green-500 hover:bg-green-600 text-white"
                        }`}
                      >
                        {user.status === "actif"
                          ? <><i className="fas fa-ban"></i>Bloquer</>
                          : <><i className="fas fa-check"></i>Débloquer</>
                        }
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
