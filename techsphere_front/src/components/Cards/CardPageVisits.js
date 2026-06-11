import React from "react";

const pages = [
  { path: "/admin/dashboard", visitors: "4 569", unique: "340", rate: "46,5%", up: true },
  { path: "/articles",        visitors: "3 985", unique: "319", rate: "46,5%", up: false },
  { path: "/evenements",      visitors: "3 513", unique: "294", rate: "36,5%", up: false },
  { path: "/admin/tables",    visitors: "2 050", unique: "147", rate: "50,9%", up: true },
  { path: "/admin/settings",  visitors: "1 795", unique: "190", rate: "46,5%", up: false },
];

export default function CardPageVisits() {
  return (
    <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded-2xl overflow-hidden">
      {/* En-tête */}
      <div className="px-6 py-5 border-b border-blueGray-50 flex items-center justify-between">
        <div>
          <p className="text-blueGray-400 text-xs uppercase tracking-widest font-semibold mb-1">
            Analyse
          </p>
          <h3 className="font-bold text-lg text-blueGray-800">Pages visitées</h3>
        </div>
        <button className="text-xs font-bold text-indigo-500 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-all duration-200">
          Voir tout
        </button>
      </div>

      {/* Table */}
      <div className="block w-full overflow-x-auto">
        <table className="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th className="px-6 py-3 bg-blueGray-50 text-blueGray-400 align-middle text-xs uppercase border-b border-blueGray-100 whitespace-nowrap font-semibold text-left tracking-wider">
                Page
              </th>
              <th className="px-6 py-3 bg-blueGray-50 text-blueGray-400 align-middle text-xs uppercase border-b border-blueGray-100 whitespace-nowrap font-semibold text-left tracking-wider">
                Visiteurs
              </th>
              <th className="px-6 py-3 bg-blueGray-50 text-blueGray-400 align-middle text-xs uppercase border-b border-blueGray-100 whitespace-nowrap font-semibold text-left tracking-wider">
                Uniques
              </th>
              <th className="px-6 py-3 bg-blueGray-50 text-blueGray-400 align-middle text-xs uppercase border-b border-blueGray-100 whitespace-nowrap font-semibold text-left tracking-wider">
                Taux rebond
              </th>
            </tr>
          </thead>
          <tbody>
            {pages.map((p, i) => (
              <tr
                key={i}
                className="border-b border-blueGray-50 hover:bg-blueGray-50 transition-colors duration-150 group"
              >
                <td className="px-6 py-4 text-sm text-blueGray-700 whitespace-nowrap">
                  <span className="font-mono text-xs bg-blueGray-100 group-hover:bg-blueGray-200 px-2.5 py-1 rounded-lg transition-colors duration-150 font-medium">
                    {p.path}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-blueGray-700 whitespace-nowrap">
                  {p.visitors}
                </td>
                <td className="px-6 py-4 text-sm text-blueGray-500 whitespace-nowrap">
                  {p.unique}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${
                      p.up
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    <i
                      className={`fas ${
                        p.up ? "fa-arrow-up" : "fa-arrow-down"
                      } text-xs`}
                    ></i>
                    {p.rate}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
