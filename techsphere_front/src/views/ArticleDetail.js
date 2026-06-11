import React from "react";
import { Link, useParams } from "react-router-dom";
import IndexNavbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import articlesData from "data/articles.js";

export default function ArticleDetail() {
  const { id } = useParams();
  const article = articlesData.find((a) => a.id === parseInt(id));

  if (!article) {
    return (
      <>
        <IndexNavbar fixed />
        <section className="pt-32 pb-20 bg-blueGray-50 min-h-screen">
          <div className="container mx-auto px-4 text-center">
            <i className="fas fa-exclamation-circle text-6xl text-blueGray-300 mb-6"></i>
            <h2 className="text-3xl font-bold text-blueGray-700 mb-6">Article introuvable</h2>
            <Link to="/articles" className="detail-btn-back">
              <i className="fas fa-arrow-left" style={{ fontSize: "0.78rem" }}></i>
              Retour aux articles
            </Link>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <style>{`
        .detail-btn-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #0ea5e9, #3b82f6);
          color: white !important;
          font-weight: 600;
          font-size: 0.88rem;
          padding: 10px 24px;
          border-radius: 50px;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 4px 14px rgba(14, 165, 233, 0.35);
          text-decoration: none;
        }
        .detail-btn-back:hover {
          transform: translateX(-5px);
          box-shadow: 0 7px 20px rgba(14, 165, 233, 0.55);
          color: white !important;
        }
        .article-meta-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(255,255,255,0.25);
          color: white;
          font-size: 0.82rem;
          padding: 6px 14px;
          border-radius: 50px;
        }
        .article-excerpt-block {
          border-left: 4px solid #3b82f6;
          padding: 14px 20px;
          background: #eff6ff;
          border-radius: 0 10px 10px 0;
          font-style: italic;
          color: #1e40af;
          font-size: 1.05rem;
          line-height: 1.75;
          margin-bottom: 30px;
        }
        .article-body p {
          margin-bottom: 20px;
          color: #475569;
          font-size: 1.02rem;
          line-height: 1.85;
        }
        .author-card {
          display: flex;
          align-items: center;
          gap: 16px;
          background: #f8fafc;
          border-radius: 14px;
          padding: 18px 22px;
          margin-top: 36px;
          border: 1px solid #e2e8f0;
        }
        .author-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0ea5e9, #4f46e5);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.25rem;
          font-weight: 700;
          flex-shrink: 0;
        }
      `}</style>

      <IndexNavbar fixed />

      {/* Hero */}
      <section
        className="relative pt-16"
        style={{ minHeight: "400px", display: "flex", alignItems: "flex-end", paddingBottom: "52px" }}
      >
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url(${article.image})` }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.15) 100%)" }}
        />
        <div className="container mx-auto px-4 relative">
          <span className="bg-lightBlue-500 text-white text-xs px-3 py-1 rounded-full font-bold uppercase mb-4 inline-block">
            {article.category}
          </span>
          <h1
            className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5"
            style={{ maxWidth: "780px" }}
          >
            {article.title}
          </h1>
          <div className="flex flex-wrap gap-3">
            <span className="article-meta-pill">
              <i className="far fa-user"></i> {article.author}
            </span>
            <span className="article-meta-pill">
              <i className="far fa-calendar-alt"></i> {article.date}
            </span>
            <span className="article-meta-pill">
              <i className="far fa-clock"></i> {article.readTime} de lecture
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 bg-blueGray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

              {/* Image inline */}
              <img
                src={article.image}
                alt={article.title}
                style={{ width: "100%", height: "260px", objectFit: "cover", display: "block" }}
              />

              <div style={{ padding: "40px 44px" }}>

                {/* Extrait */}
                <blockquote className="article-excerpt-block">
                  {article.excerpt}
                </blockquote>

                {/* Corps de l'article */}
                <div className="article-body">
                  {article.content.split("\n\n").map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {/* Auteur */}
                <div className="author-card">
                  <div className="author-avatar">
                    {article.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, color: "#1e293b", fontSize: "0.95rem" }}>
                      {article.author}
                    </p>
                  </div>
                </div>

                {/* Retour */}
                <div className="mt-8 pt-6" style={{ borderTop: "1px solid #e2e8f0" }}>
                  <Link to="/articles" className="detail-btn-back">
                    <i className="fas fa-arrow-left" style={{ fontSize: "0.78rem" }}></i>
                    Retour aux articles
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
