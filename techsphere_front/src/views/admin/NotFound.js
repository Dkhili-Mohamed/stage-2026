import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="bg-white rounded-3xl shadow-xl p-12 text-center max-w-md w-full">
        <p className="text-8xl font-black text-blueGray-100 leading-none mb-6">404</p>
        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <i className="fas fa-exclamation-triangle text-red-500 text-2xl"></i>
        </div>
        <h2 className="text-xl font-black text-blueGray-700 mb-2">Page introuvable</h2>
        <p className="text-blueGray-400 text-sm mb-8">Cette page n'existe pas ou a été déplacée.</p>
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 bg-lightBlue-500 hover:bg-lightBlue-600 text-white font-bold px-6 py-3 rounded-xl shadow transition-all"
        >
          <i className="fas fa-arrow-left text-sm"></i>
          Retour au Dashboard
        </Link>
      </div>
    </div>
  );
}
