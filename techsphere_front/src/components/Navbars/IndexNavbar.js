import React from "react";
import { Link, useHistory } from "react-router-dom";
import { useAuth } from "context/AuthContext.js";

export default function Navbar(props) {
  const [navbarOpen, setNavbarOpen] = React.useState(false);
  const [authOpen, setAuthOpen] = React.useState(false);
  const { isLoggedIn, user, logout } = useAuth();
  const history = useHistory();

  return (
    <>
      <nav
        className="top-0 fixed z-50 w-full"
        style={{
          background: "rgba(248, 250, 255, 0.97)",
          boxShadow: "0 1px 24px rgba(37, 99, 235, 0.08), 0 1px 0 rgba(79, 70, 229, 0.12)",
        }}
      >
        {/* Accent gradient top */}
        <div style={{ background: "linear-gradient(90deg, #2563eb, #4f46e5, #0ea5e9)", height: "3px" }} />

        <div className="container px-6 mx-auto flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="px-4 py-2 rounded-full text-xs uppercase font-bold text-blueGray-500 hover:text-lightBlue-600 hover:bg-lightBlue-50 hover:shadow-sm transition-all duration-150"
          >
            IT News
          </Link>

          {/* Liens centre — desktop */}
          <div className="hidden lg:flex items-center gap-1 flex-1 px-8">
            <Link
              to="/articles"
              className="px-4 py-2 rounded-full text-xs uppercase font-bold text-blueGray-500 hover:text-lightBlue-600 hover:bg-lightBlue-50 hover:shadow-sm transition-all duration-150"
            >
              Articles
            </Link>
            <Link
              to="/evenements"
              className="px-4 py-2 rounded-full text-xs uppercase font-bold text-blueGray-500 hover:text-lightBlue-600 hover:bg-lightBlue-50 hover:shadow-sm transition-all duration-150"
            >
              Événements
            </Link>
          </div>

          {/* Droite — desktop */}
          <div className="hidden lg:flex items-center gap-3">

            {/* Mon compte */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setAuthOpen(!authOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-blueGray-200 text-xs uppercase font-bold text-blueGray-600 hover:border-lightBlue-400 hover:text-lightBlue-600 hover:bg-lightBlue-50 hover:shadow-md transition-all duration-200"
              >
                <i className="fas fa-user-circle"></i>
                Mon compte
                <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${authOpen ? "rotate-180" : ""}`}></i>
              </button>

              {authOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setAuthOpen(false)} />
                  <div className="absolute right-0 mt-2 z-50">
                    <div className="bg-white rounded-2xl shadow-2xl border border-blueGray-100 overflow-hidden" style={{ minWidth: "240px" }}>
                      <div className="px-5 py-4" style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #4f46e5 100%)" }}>
                        <p className="text-xs font-bold uppercase tracking-widest text-lightBlue-200">Mon compte</p>
                        {isLoggedIn ? (
                          <p className="text-white text-sm font-semibold mt-0.5">{user.name}</p>
                        ) : (
                          <p className="text-white text-sm font-semibold mt-0.5">Accédez à votre espace</p>
                        )}
                      </div>
                      <div className="p-3 flex flex-col gap-1">
                        {isLoggedIn ? (
                          <>
                            <Link
                              to="/profile"
                              onClick={() => setAuthOpen(false)}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition-all duration-150 group"
                            >
                              <span className="w-9 h-9 bg-indigo-100 group-hover:bg-indigo-200 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                                <i className="fas fa-id-card text-indigo-500 text-sm"></i>
                              </span>
                              <div>
                                <p className="font-bold text-blueGray-800 group-hover:text-indigo-600 leading-tight text-sm">Mon Profil</p>
                              </div>
                            </Link>
                            <button
                              onClick={() => { logout(); setAuthOpen(false); history.push("/"); }}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-all duration-150 group w-full text-left"
                            >
                              <span className="w-9 h-9 bg-red-100 group-hover:bg-red-200 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                                <i className="fas fa-sign-out-alt text-red-500 text-sm"></i>
                              </span>
                              <div>
                                <p className="font-bold text-blueGray-800 group-hover:text-red-600 leading-tight text-sm">Se déconnecter</p>
                                <p className="text-xs text-blueGray-400 font-normal">{user.email}</p>
                              </div>
                            </button>
                          </>
                        ) : (
                          <>
                            <Link
                              to="/auth/login"
                              onClick={() => setAuthOpen(false)}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-lightBlue-50 transition-all duration-150 group"
                            >
                              <span className="w-9 h-9 bg-lightBlue-100 group-hover:bg-lightBlue-200 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                                <i className="fas fa-sign-in-alt text-lightBlue-500 text-sm"></i>
                              </span>
                              <div>
                                <p className="font-bold text-blueGray-800 group-hover:text-lightBlue-600 leading-tight text-sm">Se connecter</p>
                                <p className="text-xs text-blueGray-400 font-normal">Déjà inscrit ?</p>
                              </div>
                            </Link>
                            <Link
                              to="/auth/register"
                              onClick={() => setAuthOpen(false)}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-lightBlue-50 transition-all duration-150 group"
                            >
                              <span className="w-9 h-9 bg-lightBlue-100 group-hover:bg-lightBlue-200 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                                <i className="fas fa-user-plus text-lightBlue-500 text-sm"></i>
                              </span>
                              <div>
                                <p className="font-bold text-blueGray-800 group-hover:text-lightBlue-600 leading-tight text-sm">S'inscrire</p>
                                <p className="text-xs text-blueGray-400 font-normal">Créer un compte</p>
                              </div>
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Admin */}
            <Link
              to="/admin/login"
              className="flex items-center gap-2 px-5 py-2 rounded-full text-white text-xs uppercase font-bold shadow-md hover:shadow-xl hover:opacity-90 active:opacity-75 transition-all duration-150"
              style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
            >
              <i className="fas fa-cog text-xs"></i>
              Admin
            </Link>
          </div>

          {/* Hamburger mobile */}
          <button
            className="lg:hidden cursor-pointer text-xl px-3 py-1 bg-transparent border-0 outline-none text-blueGray-500 hover:text-blueGray-800 transition-colors"
            type="button"
            onClick={() => setNavbarOpen(!navbarOpen)}
          >
            <i className={`fas ${navbarOpen ? "fa-times" : "fa-bars"}`}></i>
          </button>
        </div>

        {/* Menu mobile */}
        {navbarOpen && (
          <div className="lg:hidden bg-white border-t border-blueGray-100 px-6 py-4 flex flex-col gap-2">
            <Link
              to="/articles"
              onClick={() => setNavbarOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold text-blueGray-600 hover:bg-lightBlue-50 hover:text-lightBlue-600 transition-all duration-150"
            >
              <i className="fas fa-newspaper text-lightBlue-400"></i>
              Articles
            </Link>
            <Link
              to="/evenements"
              onClick={() => setNavbarOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold text-blueGray-600 hover:bg-lightBlue-50 hover:text-lightBlue-600 transition-all duration-150"
            >
              <i className="fas fa-calendar-alt text-lightBlue-400"></i>
              Événements
            </Link>
            <div className="border-t border-blueGray-100 pt-3 mt-1 flex flex-col gap-2">
              {isLoggedIn ? (
                <>
                  <div className="px-4 py-2 text-xs font-semibold text-blueGray-500">{user.name}</div>
                  <Link
                    to="/profile"
                    onClick={() => setNavbarOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold text-blueGray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-150"
                  >
                    <i className="fas fa-id-card text-indigo-400"></i>
                    Mon Profil
                  </Link>
                  <button
                    onClick={() => { logout(); setNavbarOpen(false); history.push("/"); }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold text-blueGray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-150 w-full text-left"
                  >
                    <i className="fas fa-sign-out-alt text-red-400"></i>
                    Se déconnecter
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/auth/login"
                    onClick={() => setNavbarOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold text-blueGray-600 hover:bg-lightBlue-50 hover:text-lightBlue-600 transition-all duration-150"
                  >
                    <i className="fas fa-sign-in-alt text-lightBlue-400"></i>
                    Se connecter
                  </Link>
                  <Link
                    to="/auth/register"
                    onClick={() => setNavbarOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold text-blueGray-600 hover:bg-lightBlue-50 hover:text-lightBlue-600 transition-all duration-150"
                  >
                    <i className="fas fa-user-plus text-lightBlue-400"></i>
                    S'inscrire
                  </Link>
                </>
              )}
              <Link
                to="/admin/login"
                onClick={() => setNavbarOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs uppercase font-bold text-white shadow-md"
                style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
              >
                <i className="fas fa-cog"></i>
                Admin
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
