import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";

import IndexNavbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import articlesData from "data/articles.js";
import { articleCommentaires } from "data/commentaires.js";
import { useAuth } from "context/AuthContext.js";

function AvatarBadge({ initials }) {
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
      style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
    >
      {initials}
    </div>
  );
}

function CommentaireModal({ article, comments, onClose, onAddComment, userName }) {
  const [text, setText] = useState("");

  const initials = userName
    ? userName.trim().split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAddComment(article.id, {
        id: Date.now(),
        author: userName || "Anonyme",
        avatar: initials,
        date: new Date().toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        text: text.trim(),
      });
      setText("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg mx-auto flex flex-col" style={{ maxHeight: "90vh" }}>
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-blueGray-100">
          <div className="pr-6">
            <h3 className="text-base font-bold text-blueGray-700 flex items-center gap-2">
              <i className="fas fa-comments text-lightBlue-500"></i>
              Commentaires
            </h3>
            <p className="text-xs text-blueGray-400 mt-1 line-clamp-1">{article.title}</p>
          </div>
          <button
            onClick={onClose}
            className="text-blueGray-400 hover:text-blueGray-700 text-2xl font-bold leading-none flex-shrink-0"
          >
            &times;
          </button>
        </div>

        {/* Liste des commentaires */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {comments.length === 0 ? (
            <div className="text-center py-8">
              <i className="far fa-comment-dots text-4xl text-blueGray-200 mb-3"></i>
              <p className="text-blueGray-400 text-sm">Aucun commentaire pour l'instant. Soyez le premier !</p>
            </div>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="flex gap-3">
                <AvatarBadge initials={c.avatar} />
                <div className="flex-1 bg-blueGray-50 rounded-lg px-4 py-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-blueGray-700">{c.author}</span>
                    <span className="text-xs text-blueGray-400">{c.date}</span>
                  </div>
                  <p className="text-sm text-blueGray-600 leading-relaxed">{c.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Formulaire */}
        <div className="border-t border-blueGray-100 p-5">
          <p className="text-xs font-bold text-blueGray-500 uppercase mb-1">Laisser un commentaire</p>
          <p className="text-xs text-blueGray-400 mb-3">Connecté en tant que <span className="font-semibold text-blueGray-600">{userName}</span></p>
          <form onSubmit={handleSubmit} className="space-y-3">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Écrivez votre commentaire..."
              rows={3}
              className="w-full border border-blueGray-300 rounded-lg px-3 py-2 text-sm text-blueGray-600 outline-none focus:ring-1 focus:border-lightBlue-400 resize-none"
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={onClose}
                className="bg-blueGray-100 text-blueGray-600 text-xs font-bold uppercase px-4 py-2 rounded-lg hover:bg-blueGray-200 transition-colors"
              >
                Fermer
              </button>
              <button
                type="submit"
                disabled={!text.trim()}
                className="text-white text-xs font-bold uppercase px-5 py-2 rounded-lg shadow disabled:opacity-40 transition-opacity"
                style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
              >
                <i className="fas fa-paper-plane mr-1"></i>Envoyer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function Articles() {
  const { isLoggedIn, user } = useAuth();
  const history = useHistory();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");
  const [commentModal, setCommentModal] = useState(null);
  const [allComments, setAllComments] = useState(articleCommentaires);

  const categories = ["Tous", "Tech", "IA", "Développement", "Cybersécurité", "Cloud"];

  const articlesFiltres = articlesData.filter((art) => {
    const matchSearch =
      art.title.toLowerCase().includes(search.toLowerCase()) ||
      art.author.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "Tous" || art.category === filter;
    return matchSearch && matchFilter;
  });

  const handleAddComment = (articleId, newComment) => {
    setAllComments((prev) => ({
      ...prev,
      [articleId]: [...(prev[articleId] || []), newComment],
    }));
  };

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

      {/* Header */}
      <section
        className="pt-16 relative overflow-hidden"
        style={{
          background: "linear-gradient(-45deg, #1e3a8a, #2563eb, #4f46e5, #7c3aed)",
          backgroundSize: "400% 400%",
          animation: "heroGradient 10s ease infinite",
          paddingBottom: "60px",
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

        {/* Floating icons */}
        <i className="fas fa-newspaper absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "5rem", top: "8%", right: "5%", opacity: 0.08, animation: "floatA 7s ease-in-out infinite" }} />
        <i className="fas fa-edit absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "3rem", top: "55%", left: "7%", opacity: 0.1, animation: "floatB 6s ease-in-out infinite 1s" }} />
        <i className="fas fa-bookmark absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "2.5rem", top: "15%", left: "8%", opacity: 0.1, animation: "floatA 8s ease-in-out infinite 0.5s" }} />
        <i className="fas fa-tags absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2rem", top: "55%", right: "15%", opacity: 0.08, animation: "floatB 9s ease-in-out infinite 2s" }} />
        <i className="fas fa-lightbulb absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "1.5rem", top: "25%", right: "25%", opacity: 0.08, animation: "floatA 5s ease-in-out infinite 1.5s" }} />

        {/* Content */}
        <div className="container mx-auto text-center px-4 py-16 relative">
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">
            Nos{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #93c5fd, #c4b5fd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Articles Tech
            </span>
          </h1>
          <p className="mt-3 text-lg" style={{ color: "#bfdbfe" }}>
            Découvrez nos derniers articles, tutoriels et actualités IT
          </p>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "60px" }}>
            <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* Recherche + Filtres */}
      <section className="py-12 bg-blueGray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between mb-8">
            {/* Barre de recherche */}
            <div className="w-full md:w-5/12 mb-4 md:mb-0">
              <div className="relative flex w-full flex-wrap items-stretch">
                <span className="z-10 h-full leading-snug font-normal absolute text-center text-blueGray-400 bg-transparent rounded text-base items-center justify-center w-8 pl-3 py-3">
                  <i className="fas fa-search"></i>
                </span>
                <input
                  type="text"
                  placeholder="Rechercher un article..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="px-3 py-3 placeholder-blueGray-300 text-blueGray-600 relative bg-white rounded text-sm border border-blueGray-300 outline-none focus:outline-none focus:ring focus:border-lightBlue-400 w-full pl-10"
                />
              </div>
            </div>

            {/* Filtres par catégorie */}
            <div className="w-full md:w-7/12 flex flex-wrap justify-end gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={
                    "text-xs font-bold uppercase px-4 py-2 rounded-full shadow hover:shadow-md outline-none focus:outline-none transition-all duration-150 " +
                    (filter === cat
                      ? "text-white"
                      : "bg-white text-blueGray-600 hover:bg-blueGray-100")
                  }
                  style={filter === cat ? { background: "linear-gradient(135deg, #2563eb, #4f46e5)" } : {}}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Liste des articles */}
          <div className="flex flex-wrap">
            {articlesFiltres.length === 0 ? (
              <div className="w-full text-center py-16">
                <i className="fas fa-newspaper text-6xl text-blueGray-300 mb-4"></i>
                <p className="text-blueGray-500 text-lg">
                  Aucun article ne correspond à votre recherche.
                </p>
              </div>
            ) : (
              articlesFiltres.map((art) => (
                <div
                  key={art.id}
                  className="w-full md:w-6/12 lg:w-4/12 px-4 mb-8"
                >
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col hover:shadow-2xl transition-shadow duration-300">
                    {/* Image */}
                    <div
                      className="h-48 bg-center bg-cover"
                      style={{ backgroundImage: `url(${art.image})` }}
                    >
                      <div className="p-4">
                        <span className="bg-lightBlue-500 text-white text-xs px-3 py-1 rounded-full font-bold uppercase">
                          {art.category}
                        </span>
                      </div>
                    </div>

                    {/* Contenu */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-semibold text-blueGray-700 mb-3">
                        {art.title}
                      </h3>
                      <p className="text-blueGray-500 text-sm mb-2">
                        <i className="far fa-user mr-2 text-lightBlue-500"></i>
                        {art.author}
                      </p>
                      <p className="text-blueGray-500 text-sm mb-4">
                        <i className="far fa-calendar-alt mr-2 text-lightBlue-500"></i>
                        {art.date}
                      </p>
                      <p className="text-blueGray-600 text-sm flex-1 mb-4">
                        {art.excerpt}
                      </p>
                      <div className="flex gap-2">
                        <Link
                          to={`/articles/${art.id}`}
                          className="flex-1 text-white font-bold uppercase text-xs px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none text-center hover:opacity-90 transition-opacity"
                          style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
                        >
                          Lire l'article
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            if (isLoggedIn) {
                              setCommentModal(art);
                            } else {
                              history.push("/auth/login");
                            }
                          }}
                          className="flex-1 bg-lightBlue-50 text-lightBlue-700 border border-lightBlue-200 hover:bg-lightBlue-100 font-bold uppercase text-xs px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none transition-colors"
                        >
                          <i className="fas fa-comment mr-1"></i>
                          {allComments[art.id]?.length || 0}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <Footer />

      {commentModal && (
        <CommentaireModal
          article={commentModal}
          comments={allComments[commentModal.id] || []}
          onClose={() => setCommentModal(null)}
          onAddComment={handleAddComment}
          userName={user?.name}
        />
      )}
    </>
  );
}
