import React, { useState } from "react";
import IndexNavbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";

export default function Profile() {
  const [adresse, setAdresse] = useState({
    rue: "12 Rue de la République",
    ville: "Tunis",
    codePostal: "1000",
    pays: "Tunisie",
  });

  const [mdp, setMdp] = useState({
    actuel: "",
    nouveau: "",
    confirmation: "",
  });

  const [adresseMsg, setAdresseMsg] = useState(null);
  const [mdpMsg, setMdpMsg] = useState(null);

  function handleAdresseSubmit(e) {
    e.preventDefault();
    setAdresseMsg({ type: "success", text: "Adresse mise à jour avec succès." });
    setTimeout(() => setAdresseMsg(null), 3000);
  }

  function handleMdpSubmit(e) {
    e.preventDefault();
    if (mdp.nouveau !== mdp.confirmation) {
      setMdpMsg({ type: "error", text: "Les mots de passe ne correspondent pas." });
      return;
    }
    if (mdp.nouveau.length < 6) {
      setMdpMsg({ type: "error", text: "Le mot de passe doit contenir au moins 6 caractères." });
      return;
    }
    setMdpMsg({ type: "success", text: "Mot de passe modifié avec succès." });
    setMdp({ actuel: "", nouveau: "", confirmation: "" });
    setTimeout(() => setMdpMsg(null), 3000);
  }

  return (
    <>
      <style>{`
        @keyframes heroGradient {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatA {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(-18px) rotate(8deg); }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(14px) rotate(-6deg); }
        }
      `}</style>
      <IndexNavbar fixed />
      <div className="pt-16 min-h-screen bg-blueGray-50">

        {/* En-tête profil */}
        <div
          className="w-full relative overflow-hidden"
          style={{
            background: "linear-gradient(-45deg, #1e3a8a, #2563eb, #4f46e5, #7c3aed)",
            backgroundSize: "400% 400%",
            animation: "heroGradient 10s ease infinite",
            paddingBottom: "60px",
          }}
        >
          {/* Dot grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Floating icons */}
          <i className="fas fa-user-circle absolute text-white pointer-events-none hidden md:block"
             style={{ fontSize: "5rem", top: "10%", right: "5%", opacity: 0.08, animation: "floatA 7s ease-in-out infinite" }} />
          <i className="fas fa-envelope absolute text-white pointer-events-none hidden md:block"
             style={{ fontSize: "2.5rem", top: "60%", left: "7%", opacity: 0.1, animation: "floatB 6s ease-in-out infinite 1s" }} />
          <i className="fas fa-id-card absolute text-white pointer-events-none hidden md:block"
             style={{ fontSize: "3rem", top: "15%", left: "8%", opacity: 0.1, animation: "floatA 8s ease-in-out infinite 0.5s" }} />
          <i className="fas fa-lock absolute text-white pointer-events-none hidden lg:block"
             style={{ fontSize: "2rem", top: "50%", right: "18%", opacity: 0.08, animation: "floatB 9s ease-in-out infinite 2s" }} />
          <i className="fas fa-shield-alt absolute text-white pointer-events-none hidden lg:block"
             style={{ fontSize: "1.5rem", top: "22%", right: "28%", opacity: 0.08, animation: "floatA 5s ease-in-out infinite 1.5s" }} />

          {/* Avatar + infos */}
          <div className="py-16 flex items-center justify-center relative">
            <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-white bg-opacity-20 flex items-center justify-center mx-auto mb-4 border-4 border-white border-opacity-40">
                <i className="fas fa-user text-white text-4xl"></i>
              </div>
              <h1 className="text-3xl font-bold text-white">Mohamed Dkhili</h1>
              <p className="mt-1" style={{ color: "#bfdbfe" }}>dkhilimohamed@gmail.com</p>
              <span className="mt-3 inline-block px-4 py-1 rounded-full text-xs font-bold bg-white bg-opacity-20 text-white uppercase tracking-wider">
                Membre
              </span>
            </div>
          </div>

          {/* Wave divider */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
            <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "60px" }}>
              <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill="#f8fafc" />
            </svg>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12 max-w-3xl">

          {/* Informations personnelles (lecture seule) */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-xl font-bold text-blueGray-700 mb-6 flex items-center gap-2">
              <i className="fas fa-user-circle text-lightBlue-500"></i>
              Informations personnelles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Prénom</label>
                <p className="text-blueGray-700 font-semibold bg-blueGray-50 rounded-lg px-4 py-3">Mohamed</p>
              </div>
              <div>
                <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Nom</label>
                <p className="text-blueGray-700 font-semibold bg-blueGray-50 rounded-lg px-4 py-3">Dkhili</p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Adresse e-mail</label>
                <p className="text-blueGray-700 font-semibold bg-blueGray-50 rounded-lg px-4 py-3">dkhilimohamed@gmail.com</p>
              </div>
              <div>
                <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Membre depuis</label>
                <p className="text-blueGray-700 font-semibold bg-blueGray-50 rounded-lg px-4 py-3">Janvier 2025</p>
              </div>
            </div>
          </div>

          {/* Modifier l'adresse */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-xl font-bold text-blueGray-700 mb-6 flex items-center gap-2">
              <i className="fas fa-map-marker-alt text-lightBlue-500"></i>
              Modifier l'adresse
            </h2>
            {adresseMsg && (
              <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-semibold ${adresseMsg.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
                {adresseMsg.text}
              </div>
            )}
            <form onSubmit={handleAdresseSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Rue</label>
                  <input
                    type="text"
                    value={adresse.rue}
                    onChange={e => setAdresse({ ...adresse, rue: e.target.value })}
                    className="w-full border border-blueGray-200 rounded-lg px-4 py-3 text-blueGray-700 focus:outline-none focus:border-lightBlue-400 transition-colors"
                    placeholder="Numéro et nom de rue"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Ville</label>
                  <input
                    type="text"
                    value={adresse.ville}
                    onChange={e => setAdresse({ ...adresse, ville: e.target.value })}
                    className="w-full border border-blueGray-200 rounded-lg px-4 py-3 text-blueGray-700 focus:outline-none focus:border-lightBlue-400 transition-colors"
                    placeholder="Ville"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Code postal</label>
                  <input
                    type="text"
                    value={adresse.codePostal}
                    onChange={e => setAdresse({ ...adresse, codePostal: e.target.value })}
                    className="w-full border border-blueGray-200 rounded-lg px-4 py-3 text-blueGray-700 focus:outline-none focus:border-lightBlue-400 transition-colors"
                    placeholder="Code postal"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Pays</label>
                  <input
                    type="text"
                    value={adresse.pays}
                    onChange={e => setAdresse({ ...adresse, pays: e.target.value })}
                    className="w-full border border-blueGray-200 rounded-lg px-4 py-3 text-blueGray-700 focus:outline-none focus:border-lightBlue-400 transition-colors"
                    placeholder="Pays"
                  />
                </div>
              </div>
              <div className="mt-6 text-right">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-lg text-white text-sm font-bold shadow-md hover:shadow-lg hover:opacity-90 transition-all"
                  style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
                >
                  <i className="fas fa-save mr-2"></i>
                  Enregistrer l'adresse
                </button>
              </div>
            </form>
          </div>

          {/* Changer le mot de passe */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-xl font-bold text-blueGray-700 mb-6 flex items-center gap-2">
              <i className="fas fa-lock text-lightBlue-500"></i>
              Changer le mot de passe
            </h2>
            {mdpMsg && (
              <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-semibold ${mdpMsg.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
                {mdpMsg.text}
              </div>
            )}
            <form onSubmit={handleMdpSubmit}>
              <div className="flex flex-col gap-5">
                <div>
                  <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Mot de passe actuel</label>
                  <input
                    type="password"
                    value={mdp.actuel}
                    onChange={e => setMdp({ ...mdp, actuel: e.target.value })}
                    required
                    className="w-full border border-blueGray-200 rounded-lg px-4 py-3 text-blueGray-700 focus:outline-none focus:border-lightBlue-400 transition-colors"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Nouveau mot de passe</label>
                  <input
                    type="password"
                    value={mdp.nouveau}
                    onChange={e => setMdp({ ...mdp, nouveau: e.target.value })}
                    required
                    className="w-full border border-blueGray-200 rounded-lg px-4 py-3 text-blueGray-700 focus:outline-none focus:border-lightBlue-400 transition-colors"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blueGray-500 uppercase mb-1">Confirmer le nouveau mot de passe</label>
                  <input
                    type="password"
                    value={mdp.confirmation}
                    onChange={e => setMdp({ ...mdp, confirmation: e.target.value })}
                    required
                    className="w-full border border-blueGray-200 rounded-lg px-4 py-3 text-blueGray-700 focus:outline-none focus:border-lightBlue-400 transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <div className="mt-6 text-right">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-lg text-white text-sm font-bold shadow-md hover:shadow-lg hover:opacity-90 transition-all"
                  style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
                >
                  <i className="fas fa-key mr-2"></i>
                  Changer le mot de passe
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}
