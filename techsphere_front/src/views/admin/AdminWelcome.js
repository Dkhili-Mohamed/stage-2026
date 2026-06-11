import React from "react";

export default function AdminWelcome() {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="bg-white rounded-2xl shadow-lg px-10 py-10 text-center w-full max-w-lg">
        <h1 className="text-3xl font-black text-blueGray-800 mb-2">
          Bienvenue !
        </h1>
        <p className="text-blueGray-500 text-base">
          Vous êtes connecté à l'espace d'administration de{" "}
          <span className="font-bold text-indigo-600">TechSphere</span>.
        </p>
      </div>
    </div>
  );
}
