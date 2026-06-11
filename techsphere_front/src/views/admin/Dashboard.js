import React from "react";
import articlesData from "data/articles.js";
import evenementsData from "data/evenements.js";

import CardLineChart from "components/Cards/CardLineChart.js";
import CardBarChart from "components/Cards/CardBarChart.js";
import CardPageVisits from "components/Cards/CardPageVisits.js";
import CardSocialTraffic from "components/Cards/CardSocialTraffic.js";

const usersCount = 7;

const stats = [
  {
    label: "Articles publiés",
    value: articlesData.length,
    icon: "fa-newspaper",
    trend: "+12%",
    trendUp: true,
    trendLabel: "vs mois dernier",
    accent: "from-lightBlue-400 to-lightBlue-600",
    iconBg: "bg-lightBlue-50",
    iconColor: "text-lightBlue-500",
  },
  {
    label: "Événements actifs",
    value: evenementsData.length,
    icon: "fa-calendar-alt",
    trend: "+5%",
    trendUp: true,
    trendLabel: "vs mois dernier",
    accent: "from-emerald-400 to-emerald-600",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-500",
  },
  {
    label: "Utilisateurs",
    value: usersCount,
    icon: "fa-users",
    trend: "+2",
    trendUp: true,
    trendLabel: "nouveaux ce mois",
    accent: "from-indigo-400 to-purple-600",
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-500",
  },
];

export default function Dashboard() {
  return (
    <>
      {/* Stat cards */}
      <div className="flex flex-wrap mb-6">
        {stats.map((s) => (
          <div key={s.label} className="w-full lg:w-4/12 px-3 mb-4">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Barre d'accent colorée */}
              <div className={`h-1 bg-gradient-to-r ${s.accent}`}></div>
              <div className="p-6">
                {/* Icône + badge tendance */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`w-12 h-12 ${s.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}
                  >
                    <i className={`fas ${s.icon} ${s.iconColor} text-xl`}></i>
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                      s.trendUp
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-500"
                    }`}
                  >
                    <i
                      className={`fas ${
                        s.trendUp ? "fa-arrow-up" : "fa-arrow-down"
                      } text-xs`}
                    ></i>
                    {s.trend}
                  </span>
                </div>
                {/* Valeur + libellé */}
                <p className="text-4xl font-black text-blueGray-800 leading-none mb-1">
                  {s.value}
                </p>
                <p className="text-sm font-semibold text-blueGray-500 mt-2">{s.label}</p>
                <p className="text-xs text-blueGray-300 mt-0.5">{s.trendLabel}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Graphiques */}
      <div className="flex flex-wrap">
        <div className="w-full xl:w-8/12 mb-12 xl:mb-0 px-3">
          <CardLineChart />
        </div>
        <div className="w-full xl:w-4/12 px-3">
          <CardBarChart />
        </div>
      </div>

      {/* Tables */}
      <div className="flex flex-wrap mt-4">
        <div className="w-full xl:w-8/12 mb-12 xl:mb-0 px-3">
          <CardPageVisits />
        </div>
        <div className="w-full xl:w-4/12 px-3">
          <CardSocialTraffic />
        </div>
      </div>
    </>
  );
}
