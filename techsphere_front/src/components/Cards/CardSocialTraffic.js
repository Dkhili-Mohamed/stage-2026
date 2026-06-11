import React from "react";

const sources = [
  {
    name: "Facebook",
    visitors: "1 480",
    percent: 60,
    iconClass: "fab fa-facebook-f",
    iconStyle: { background: "linear-gradient(135deg, #1877f2, #0e5fc7)" },
    barStyle: { background: "linear-gradient(90deg, #1877f2, #0e5fc7)" },
  },
  {
    name: "YouTube",
    visitors: "5 480",
    percent: 70,
    iconClass: "fab fa-youtube",
    iconStyle: { background: "linear-gradient(135deg, #ff0000, #cc0000)" },
    barStyle: { background: "linear-gradient(90deg, #ff0000, #cc0000)" },
  },
  {
    name: "Google",
    visitors: "4 807",
    percent: 80,
    iconClass: "fab fa-google",
    iconStyle: { background: "linear-gradient(135deg, #34a853, #1a8a3c)" },
    barStyle: { background: "linear-gradient(90deg, #34a853, #1a8a3c)" },
  },
  {
    name: "Instagram",
    visitors: "3 678",
    percent: 75,
    iconClass: "fab fa-instagram",
    iconStyle: { background: "linear-gradient(135deg, #e1306c, #833ab4)" },
    barStyle: { background: "linear-gradient(90deg, #e1306c, #833ab4)" },
  },
  {
    name: "Twitter / X",
    visitors: "2 645",
    percent: 30,
    iconClass: "fab fa-twitter",
    iconStyle: { background: "linear-gradient(135deg, #1da1f2, #0d8bdc)" },
    barStyle: { background: "linear-gradient(90deg, #1da1f2, #0d8bdc)" },
  },
];

export default function CardSocialTraffic() {
  return (
    <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded-2xl overflow-hidden">
      {/* En-tête */}
      <div className="px-6 py-5 border-b border-blueGray-50 flex items-center justify-between">
        <div>
          <p className="text-blueGray-400 text-xs uppercase tracking-widest font-semibold mb-1">
            Sources
          </p>
          <h3 className="font-bold text-lg text-blueGray-800">Trafic social</h3>
        </div>
        <button className="text-xs font-bold text-indigo-500 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-all duration-200">
          Voir tout
        </button>
      </div>

      {/* Liste des sources */}
      <div className="p-6 flex flex-col gap-5">
        {sources.map((s) => (
          <div key={s.name} className="flex items-center gap-3">
            {/* Icône réseau */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
              style={s.iconStyle}
            >
              <i className={`${s.iconClass} text-white text-sm`}></i>
            </div>

            {/* Nom + barre */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-semibold text-blueGray-700">{s.name}</span>
                <span className="text-xs font-medium text-blueGray-400">{s.visitors}</span>
              </div>
              <div className="w-full bg-blueGray-100 rounded-full overflow-hidden" style={{ height: "6px" }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${s.percent}%`, ...s.barStyle }}
                ></div>
              </div>
            </div>

            {/* Pourcentage */}
            <span className="text-xs font-bold text-blueGray-500 w-8 text-right flex-shrink-0">
              {s.percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
