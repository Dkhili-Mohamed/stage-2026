import React from "react";
import { useLocation } from "react-router-dom";

const pages = {
  "/admin/welcome":      { title: "Bienvenue",    icon: "fa-home",           sub: "Tableau de bord" },
  "/admin/articles":     { title: "Articles",     icon: "fa-newspaper",      sub: "Gestion du contenu éditorial" },
  "/admin/evenements":   { title: "Événements",   icon: "fa-calendar-alt",   sub: "Gestion des événements" },
  "/admin/utilisateurs": { title: "Utilisateurs", icon: "fa-users",          sub: "Gestion des membres" },
};

export default function AdminNavbar({ onLogout }) {
  const { pathname } = useLocation();
  const page = pages[pathname] || { title: "Administration", icon: "fa-cog", sub: "" };

  return (
    <div className="px-6 md:px-10 py-6 flex items-start justify-between">
      {/* Titre de la page */}
      <div>
        <p className="text-lightBlue-200 text-xs uppercase tracking-widest font-semibold mb-2">
          TechSphere &middot; Admin
        </p>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <i className={`fas ${page.icon} text-white text-base`}></i>
          </div>
          <h1 className="text-white text-2xl font-black tracking-tight">{page.title}</h1>
        </div>
        {page.sub && (
          <p className="text-lightBlue-200 text-sm mt-1 ml-13" style={{ opacity: 0.75 }}>
            {page.sub}
          </p>
        )}
      </div>

      {/* Bouton déconnexion */}
      <div className="flex items-center mt-1">
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-80"
          style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)" }}
          title="Se déconnecter"
        >
          <i className="fas fa-sign-out-alt"></i>
          <span className="hidden sm:inline">Déconnexion</span>
        </button>
      </div>
    </div>
  );
}
