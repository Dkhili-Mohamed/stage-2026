import React, { useState } from "react";
import { Switch, Route, Redirect } from "react-router-dom";

import AdminNavbar from "components/Navbars/AdminNavbar.js";
import Sidebar from "components/Sidebar/Sidebar.js";
import FooterAdmin from "components/Footers/FooterAdmin.js";

import Maps from "views/admin/Maps.js";
import Settings from "views/admin/Settings.js";
import Tables from "views/admin/Tables.js";
import AdminArticles from "views/admin/AdminArticles.js";
import AdminEvenements from "views/admin/AdminEvenements.js";
import AdminUtilisateurs from "views/admin/AdminUtilisateurs.js";
import AdminLogin from "views/admin/AdminLogin.js";
import AdminWelcome from "views/admin/AdminWelcome.js";
import NotFound from "views/admin/NotFound.js";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("admin_auth") === "1"
  );

  const handleLogin = () => {
    localStorage.setItem("admin_auth", "1");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{
          background: "linear-gradient(-45deg, #1e3a8a, #2563eb, #4f46e5, #7c3aed)",
          backgroundSize: "400% 400%",
          animation: "adminGradient 10s ease infinite",
        }}
      >
        <style>{`
          @keyframes adminGradient {
            0%   { background-position: 0% 50%; }
            50%  { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes adminFloatA {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50%       { transform: translateY(-16px) rotate(10deg); }
          }
          @keyframes adminFloatB {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50%       { transform: translateY(12px) rotate(-8deg); }
          }
        `}</style>
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Floating icons */}
        <i className="fas fa-lock absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "5rem", top: "12%", right: "6%", opacity: 0.07, animation: "adminFloatA 7s ease-in-out infinite" }} />
        <i className="fas fa-shield-alt absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "3rem", bottom: "20%", left: "5%", opacity: 0.08, animation: "adminFloatB 8s ease-in-out infinite 1s" }} />
        <i className="fas fa-user-cog absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2.5rem", top: "30%", left: "10%", opacity: 0.07, animation: "adminFloatA 6s ease-in-out infinite 0.5s" }} />
        <i className="fas fa-database absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2rem", bottom: "15%", right: "15%", opacity: 0.07, animation: "adminFloatB 9s ease-in-out infinite 2s" }} />

        {/* Bouton retour accueil — coin supérieur gauche fixe */}
        <a
          href="/"
          style={{
            position: "fixed",
            top: "20px",
            left: "20px",
            zIndex: 9999,
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            fontSize: "14px",
            fontWeight: "600",
            padding: "8px 16px",
            borderRadius: "12px",
            textDecoration: "none",
          }}
        >
          <i className="fas fa-arrow-left"></i>
          Retour à l'accueil
        </a>

        <div className="relative z-10 w-full max-w-md px-4">
          {/* Logo */}
          <div className="text-center mb-8">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl"
              style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
            >
              <i className="fas fa-bolt text-white text-2xl"></i>
            </div>
            <p className="text-white text-2xl font-black tracking-tight">TechSphere</p>
            <p className="text-lightBlue-200 text-sm mt-1">Espace Administration</p>
          </div>

          <AdminLogin onLogin={handleLogin} />
        </div>
      </div>
    );
  }

  return (
    <>
      <Sidebar onLogout={handleLogout} />
      <div className="md:ml-64 bg-blueGray-50 min-h-screen flex flex-col">
        <style>{`
          @keyframes adminGradient {
            0%   { background-position: 0% 50%; }
            50%  { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes adminFloatA {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50%       { transform: translateY(-16px) rotate(10deg); }
          }
          @keyframes adminFloatB {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50%       { transform: translateY(12px) rotate(-8deg); }
          }
        `}</style>
        <div
          className="pb-6 relative overflow-hidden"
          style={{
            background: "linear-gradient(-45deg, #1e3a8a, #2563eb, #4f46e5, #7c3aed)",
            backgroundSize: "400% 400%",
            animation: "adminGradient 10s ease infinite",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <i className="fas fa-tachometer-alt absolute text-white pointer-events-none hidden md:block"
             style={{ fontSize: "4rem", bottom: "20%", right: "4%", opacity: 0.08, animation: "adminFloatA 7s ease-in-out infinite" }} />
          <i className="fas fa-cog absolute text-white pointer-events-none hidden md:block"
             style={{ fontSize: "2.5rem", bottom: "30%", left: "5%", opacity: 0.1, animation: "adminFloatB 8s ease-in-out infinite 1s" }} />
          <i className="fas fa-chart-line absolute text-white pointer-events-none hidden lg:block"
             style={{ fontSize: "2rem", bottom: "15%", right: "22%", opacity: 0.08, animation: "adminFloatA 6s ease-in-out infinite 0.5s" }} />
          <i className="fas fa-server absolute text-white pointer-events-none hidden lg:block"
             style={{ fontSize: "1.8rem", bottom: "25%", left: "18%", opacity: 0.08, animation: "adminFloatB 9s ease-in-out infinite 2s" }} />
          <i className="fas fa-users-cog absolute text-white pointer-events-none hidden lg:block"
             style={{ fontSize: "1.8rem", bottom: "10%", right: "35%", opacity: 0.07, animation: "adminFloatA 5.5s ease-in-out infinite 1.5s" }} />
          <i className="fas fa-database absolute text-white pointer-events-none hidden lg:block"
             style={{ fontSize: "1.5rem", bottom: "35%", right: "45%", opacity: 0.07, animation: "adminFloatB 7s ease-in-out infinite 3s" }} />

          <AdminNavbar onLogout={handleLogout} />
        </div>

        <div className="relative px-4 md:px-10 mt-6 flex-1 pb-10">
          <Switch>
            <Route path="/admin/welcome"       exact component={AdminWelcome} />
            <Route path="/admin/maps"          exact component={Maps} />
            <Route path="/admin/settings"      exact component={Settings} />
            <Route path="/admin/tables"        exact component={Tables} />
            <Route path="/admin/articles"      exact component={AdminArticles} />
            <Route path="/admin/evenements"    exact component={AdminEvenements} />
            <Route path="/admin/utilisateurs"  exact component={AdminUtilisateurs} />
            <Redirect from="/admin/login" to="/admin/welcome" />
            <Redirect from="/admin" to="/admin/welcome" exact />
            <Route component={NotFound} />
          </Switch>
        </div>

        <FooterAdmin />
      </div>
    </>
  );
}
