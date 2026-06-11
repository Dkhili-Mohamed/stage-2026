import React, { useState } from "react";

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    setError("");
    onLogin();
  };

  return (
    <div className="relative flex flex-col min-w-0 break-words w-full shadow-2xl rounded-2xl bg-white border-0 overflow-hidden">
      <div className="rounded-t mb-0 px-6 py-6 text-center">
        <h2 className="text-2xl font-bold text-blueGray-700 mb-1">
          <i className="fas fa-lock mr-2 text-indigo-500"></i>Connexion Admin
        </h2>
        <p className="text-blueGray-400 text-sm">Accès réservé aux administrateurs</p>
        <hr className="mt-4 border-b-1 border-blueGray-200" />
      </div>

      <div className="flex-auto px-6 py-8 pt-0">
        <form onSubmit={handleSubmit}>
          <div className="relative w-full mb-4">
            <label className="block uppercase text-blueGray-600 text-xs font-bold mb-2">
              Adresse e-mail
            </label>
            <input
              type="email"
              placeholder="admin@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-blueGray-100 rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
            />
          </div>

          <div className="relative w-full mb-4">
            <label className="block uppercase text-blueGray-600 text-xs font-bold mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-blueGray-100 rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
            />
          </div>

          {error && (
            <p className="text-red-500 text-xs text-center mb-4 font-medium">
              <i className="fas fa-exclamation-circle mr-1"></i>{error}
            </p>
          )}

          <button
            type="submit"
            className="block text-center text-white text-sm font-bold uppercase px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none w-full ease-linear transition-all duration-150"
            style={{ background: "linear-gradient(135deg, #6366f1, #4f46e5)" }}
          >
            <i className="fas fa-sign-in-alt mr-2"></i>Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}
