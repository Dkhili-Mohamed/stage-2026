import React from "react";
import { Link } from "react-router-dom";
import IndexNavbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import evenementsData from "data/evenements.js";
import articlesData from "data/articles.js";

export default function Index() {
  const evenements = evenementsData.slice(0, 3);
  const articles = articlesData.slice(0, 3);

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
          50%       { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(16px) rotate(-8deg); }
        }
        .btn-lire-plus {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: linear-gradient(135deg, #0ea5e9, #3b82f6);
          color: white !important;
          font-weight: 600;
          font-size: 0.82rem;
          letter-spacing: 0.02em;
          padding: 9px 20px;
          border-radius: 50px;
          margin-top: 16px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
          box-shadow: 0 4px 14px rgba(14, 165, 233, 0.35);
          text-decoration: none;
        }
        .btn-lire-plus:hover {
          transform: translateX(5px);
          box-shadow: 0 7px 20px rgba(14, 165, 233, 0.55);
          background: linear-gradient(135deg, #0284c7, #2563eb);
          color: white !important;
        }
      `}</style>
      <IndexNavbar fixed />

      {/* Hero */}
      <section
        className="pt-16 relative overflow-hidden"
        style={{
          background: "linear-gradient(-45deg, #1e3a8a, #2563eb, #4f46e5, #7c3aed)",
          backgroundSize: "400% 400%",
          animation: "heroGradient 10s ease infinite",
          minHeight: "520px",
          paddingBottom: "70px",
        }}
      >
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Floating tech icons */}
        <i className="fas fa-code absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "3rem", top: "18%", left: "6%", opacity: 0.1, animation: "floatA 6s ease-in-out infinite" }} />
        <i className="fas fa-microchip absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "2.5rem", top: "65%", left: "12%", opacity: 0.1, animation: "floatB 7.5s ease-in-out infinite" }} />
        <i className="fas fa-rocket absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "2rem", top: "15%", right: "8%", opacity: 0.1, animation: "floatA 5.5s ease-in-out infinite 1s" }} />
        <i className="fas fa-shield-alt absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "2.5rem", top: "62%", right: "10%", opacity: 0.1, animation: "floatB 8s ease-in-out infinite 0.5s" }} />
        <i className="fas fa-cloud absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "3.5rem", top: "40%", left: "1%", opacity: 0.08, animation: "floatA 9s ease-in-out infinite 2s" }} />
        <i className="fas fa-laptop-code absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2.5rem", top: "20%", right: "22%", opacity: 0.08, animation: "floatB 6s ease-in-out infinite 1.5s" }} />
        <i className="fas fa-database absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2rem", top: "70%", right: "27%", opacity: 0.08, animation: "floatA 7s ease-in-out infinite 3s" }} />
        <i className="fas fa-wifi absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2rem", top: "55%", left: "27%", opacity: 0.08, animation: "floatB 8.5s ease-in-out infinite 2.5s" }} />

        {/* Content */}
        <div
          className="container mx-auto text-center px-4 relative flex flex-col items-center justify-center"
          style={{ minHeight: "450px" }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            Bienvenue sur{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #93c5fd, #c4b5fd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              TechSphere
            </span>
          </h1>
          <p className="mt-5 text-lg max-w-lg mx-auto" style={{ color: "#bfdbfe" }}>
            Restez informé des dernières actualités et événements IT en Tunisie
          </p>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "70px" }}>
            <path d="M0,35 C240,70 480,0 720,35 C960,70 1200,0 1440,35 L1440,70 L0,70 Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* Section Articles */}
      <section className="py-20 bg-blueGray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold text-blueGray-700 mb-8 text-center">
            Derniers Articles
          </h2>
          <div className="flex flex-wrap justify-center">
            {articles.map(article => (
              <div key={article.id} className="w-full md:w-4/12 px-4 mb-6">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <span className="bg-lightBlue-500 text-white text-xs px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <h3 className="text-xl font-semibold text-blueGray-700 mt-4">
                    {article.title}
                  </h3>
                  <p className="text-blueGray-500 mt-3 text-sm leading-relaxed"
                     style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {article.excerpt}
                  </p>
                  <p className="text-blueGray-400 mt-3 text-xs">
                    <i className="far fa-calendar-alt mr-1"></i>{article.date}
                    <span className="mx-2">·</span>
                    <i className="far fa-clock mr-1"></i>{article.readTime}
                  </p>
                  <Link
                    to={`/articles/${article.id}`}
                    className="btn-lire-plus"
                  >
                    <i className="fas fa-book-open" style={{ fontSize: "0.78rem" }}></i>
                    Lire plus
                    <i className="fas fa-arrow-right" style={{ fontSize: "0.72rem" }}></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/articles"
              className="text-white font-bold px-8 py-3 rounded-lg shadow hover:shadow-lg hover:opacity-90 transition-opacity inline-block"
              style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
            >
              Voir tous les Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Section Événements */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold text-blueGray-700 mb-8 text-center">
            Prochains Événements
          </h2>
          <div className="flex flex-wrap justify-center">
            {evenements.map(evenement => (
              <div key={evenement.id} className="w-full md:w-4/12 px-4 mb-6">
                <div className="bg-blueGray-50 rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-blueGray-700">
                    {evenement.title}
                  </h3>
                  <p className="text-blueGray-500 mt-2">📅 {evenement.date}</p>
                  <p className="text-blueGray-500">📍 {evenement.location}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/evenements"
              className="text-white font-bold px-8 py-3 rounded-lg shadow hover:shadow-lg hover:opacity-90 transition-opacity inline-block"
              style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
            >
              Voir tous les Événements
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
