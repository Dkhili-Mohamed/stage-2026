/*eslint-disable*/
import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ onLogout }) {
  const [collapseShow, setCollapseShow] = React.useState("hidden");
  const { pathname } = useLocation();

  const isActive = (path) => pathname === path;

  const NavItem = ({ to, icon, label }) => {
    const active = isActive(to);
    return (
      <li>
        <Link
          to={to}
          onClick={() => setCollapseShow("hidden")}
          className={`flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all duration-200 group ${
            active
              ? "bg-lightBlue-50 text-lightBlue-700"
              : "text-blueGray-500 hover:bg-blueGray-50 hover:text-blueGray-800"
          }`}
        >
          <span
            className={`w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0 transition-all duration-200 ${
              active
                ? "bg-lightBlue-500 shadow-md"
                : "bg-blueGray-100 group-hover:bg-blueGray-200"
            }`}
          >
            <i
              className={`fas ${icon} text-xs ${
                active ? "text-white" : "text-blueGray-400"
              }`}
            ></i>
          </span>
          <span className="flex-1">{label}</span>
          {active && (
            <span className="w-1.5 h-1.5 rounded-full bg-lightBlue-500 flex-shrink-0"></span>
          )}
        </Link>
      </li>
    );
  };

  return (
    <nav className="md:left-0 md:block md:fixed md:top-0 md:bottom-0 md:overflow-y-auto md:flex-row md:flex-nowrap md:overflow-hidden bg-white border-r border-blueGray-100 flex flex-wrap items-center justify-between relative md:w-64 z-10 py-5 px-4">
      <div className="md:flex-col md:items-stretch md:min-h-full md:flex-nowrap px-0 flex flex-wrap items-center justify-between w-full mx-auto">

        {/* Mobile toggler */}
        <button
          className="cursor-pointer text-blueGray-500 md:hidden px-3 py-1 text-xl bg-transparent border-0"
          onClick={() => setCollapseShow("bg-white m-2 py-4 px-6 shadow-2xl rounded-2xl")}
        >
          <i className="fas fa-bars"></i>
        </button>

        {/* Logo desktop */}
        <div className="hidden md:flex items-center gap-3 mb-8 px-1">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0" style={{background: "linear-gradient(135deg, #0ea5e9, #4f46e5)"}}>
            <i className="fas fa-bolt text-white text-sm"></i>
          </div>
          <div>
            <p className="font-black text-blueGray-800 text-base leading-tight tracking-tight">
              TechSphere
            </p>
            <p className="text-xs text-blueGray-400 leading-tight">Administration</p>
          </div>
        </div>

        {/* Collapse panel */}
        <div
          className={
            "md:flex md:flex-col md:items-stretch md:opacity-100 md:relative md:mt-0 md:shadow-none shadow absolute top-0 left-0 right-0 z-40 overflow-y-auto overflow-x-hidden h-auto items-center flex-1 rounded " +
            collapseShow
          }
        >
          {/* Mobile close header */}
          <div className="md:min-w-full md:hidden block pb-4 mb-4 border-b border-blueGray-100">
            <div className="flex justify-between items-center">
              <span className="font-black text-blueGray-800">TechSphere</span>
              <button
                onClick={() => setCollapseShow("hidden")}
                className="text-blueGray-400 text-xl leading-none"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>

          {/* Section : Accueil */}
          <ul className="md:flex-col md:min-w-full flex flex-col list-none gap-0.5 mb-4">
            <NavItem to="/admin/welcome" icon="fa-home" label="Accueil" />
          </ul>

          {/* Section : Contenu */}
          <p className="text-blueGray-300 text-xs font-bold uppercase tracking-widest mb-2 px-3">
            Contenu
          </p>
          <ul className="md:flex-col md:min-w-full flex flex-col list-none gap-0.5">
            <NavItem to="/admin/articles"     icon="fa-newspaper"    label="Articles" />
            <NavItem to="/admin/evenements"   icon="fa-calendar-alt" label="Événements" />
            <NavItem to="/admin/utilisateurs" icon="fa-users"        label="Utilisateurs" />
          </ul>

          {/* Séparateur + retour au site + déconnexion */}
          <div className="md:min-w-full mt-8 pt-4 border-t border-blueGray-100 flex flex-col gap-0.5">
            <Link
              to="/"
              className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm font-medium text-blueGray-400 hover:text-blueGray-600 hover:bg-blueGray-50 transition-all duration-200"
            >
              <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-blueGray-50">
                <i className="fas fa-arrow-left text-xs text-blueGray-400"></i>
              </span>
              Retour au site
            </Link>
            <button
              onClick={onLogout}
              className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm font-medium text-red-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200 w-full text-left"
            >
              <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-50">
                <i className="fas fa-sign-out-alt text-xs text-red-400"></i>
              </span>
              Déconnexion
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}
