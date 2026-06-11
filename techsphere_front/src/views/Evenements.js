import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import { useAuth } from "context/AuthContext.js";

import IndexNavbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import evenementsData from "data/evenements.js";
import { evenementCommentaires } from "data/commentaires.js";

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

function InscriptionModal({ evenement, userName, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-auto text-center p-8">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
        >
          <i className="fas fa-check text-white text-2xl"></i>
        </div>
        <h3 className="text-xl font-bold text-blueGray-800 mb-2">Inscription confirmée !</h3>
        <p className="text-blueGray-500 text-sm mb-1">
          Bonjour <span className="font-semibold text-blueGray-700">{userName}</span>,
        </p>
        <p className="text-blueGray-500 text-sm mb-6">
          Votre inscription à <span className="font-semibold text-blueGray-700">« {evenement.title} »</span> a bien été enregistrée.
        </p>
        <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-6 text-left">
          <p className="text-xs text-green-700 font-semibold flex items-center gap-2">
            <i className="fas fa-calendar-check text-green-500"></i>
            {evenement.date} — {evenement.location}
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-full text-white font-bold uppercase text-sm px-6 py-3 rounded-xl shadow hover:opacity-90 transition-opacity"
          style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}
        >
          Fermer
        </button>
      </div>
    </div>
  );
}

function CommentaireModal({ evenement, comments, onClose, onAddComment, userName }) {
  const [text, setText] = useState("");

  const initials = userName
    ? userName.trim().split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAddComment(evenement.id, {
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
            <p className="text-xs text-blueGray-400 mt-1 line-clamp-1">{evenement.title}</p>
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

export default function Evenements() {
  const { isLoggedIn, user } = useAuth();
  const history = useHistory();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");
  const [commentModal, setCommentModal] = useState(null);
  const [allComments, setAllComments] = useState(evenementCommentaires);
  const [inscriptions, setInscriptions] = useState(new Set());
  const [inscriptionConfirm, setInscriptionConfirm] = useState(null);

  const handleInscrire = (ev) => {
    if (!isLoggedIn) {
      history.push("/auth/login");
      return;
    }
    if (!inscriptions.has(ev.id)) {
      setInscriptions((prev) => new Set([...prev, ev.id]));
      setInscriptionConfirm(ev);
    }
  };

  const categories = ["Tous", "Hackathon", "Conférence", "Workshop", "Meetup"];

  const evenementsFiltres = evenementsData.filter((ev) => {
    const matchSearch =
      ev.title.toLowerCase().includes(search.toLowerCase()) ||
      ev.location.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "Tous" || ev.category === filter;
    return matchSearch && matchFilter;
  });

  const handleAddComment = (eventId, newComment) => {
    setAllComments((prev) => ({
      ...prev,
      [eventId]: [...(prev[eventId] || []), newComment],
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
        <i className="fas fa-calendar-alt absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "5rem", top: "8%", right: "5%", opacity: 0.08, animation: "floatA 7s ease-in-out infinite" }} />
        <i className="fas fa-map-marker-alt absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "3rem", top: "55%", left: "7%", opacity: 0.1, animation: "floatB 6s ease-in-out infinite 1s" }} />
        <i className="fas fa-users absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "2.5rem", top: "15%", left: "8%", opacity: 0.1, animation: "floatA 8s ease-in-out infinite 0.5s" }} />
        <i className="fas fa-ticket-alt absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2rem", top: "55%", right: "15%", opacity: 0.08, animation: "floatB 9s ease-in-out infinite 2s" }} />
        <i className="fas fa-star absolute text-white pointer-events-none hidden lg:block"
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
              Événements IT
            </span>
          </h1>
          <p className="mt-3 text-lg" style={{ color: "#bfdbfe" }}>
            Découvrez tous les événements tech à venir en Tunisie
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
                  placeholder="Rechercher un événement..."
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

          {/* Liste des événements */}
          <div className="flex flex-wrap">
            {evenementsFiltres.length === 0 ? (
              <div className="w-full text-center py-16">
                <i className="fas fa-calendar-times text-6xl text-blueGray-300 mb-4"></i>
                <p className="text-blueGray-500 text-lg">
                  Aucun événement ne correspond à votre recherche.
                </p>
              </div>
            ) : (
              evenementsFiltres.map((ev) => (
                <div
                  key={ev.id}
                  className="w-full md:w-6/12 lg:w-4/12 px-4 mb-8"
                >
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col hover:shadow-2xl transition-shadow duration-300">
                    {/* Image */}
                    <div
                      className="h-48 bg-center bg-cover relative"
                      style={{ backgroundImage: `url(${ev.image})` }}
                    >
                      <div className="p-4 flex items-start justify-between">
                        <span className="bg-lightBlue-500 text-white text-xs px-3 py-1 rounded-full font-bold uppercase">
                          {ev.category}
                        </span>
                        {inscriptions.has(ev.id) && (
                          <span className="flex items-center gap-1 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg">
                            <i className="fas fa-check-circle"></i>
                            Inscrit
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Contenu */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-semibold text-blueGray-700 mb-3">
                        {ev.title}
                      </h3>
                      <p className="text-blueGray-500 text-sm mb-2">
                        <i className="far fa-calendar-alt mr-2 text-lightBlue-500"></i>
                        {ev.date}
                      </p>
                      <p className="text-blueGray-500 text-sm mb-4">
                        <i className="fas fa-map-marker-alt mr-2 text-lightBlue-500"></i>
                        {ev.location}
                      </p>
                      <p className="text-blueGray-600 text-sm flex-1 mb-4">
                        {ev.description}
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleInscrire(ev)}
                          disabled={inscriptions.has(ev.id)}
                          className="flex-1 font-bold uppercase text-xs px-4 py-2 rounded shadow outline-none focus:outline-none transition-all"
                          style={
                            inscriptions.has(ev.id)
                              ? { background: "#dcfce7", color: "#16a34a", border: "1px solid #86efac", cursor: "default" }
                              : { background: "linear-gradient(135deg, #2563eb, #4f46e5)", color: "#fff" }
                          }
                        >
                          {inscriptions.has(ev.id) ? (
                            <><i className="fas fa-check mr-1"></i>Inscrit</>
                          ) : (
                            "S'inscrire"
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (isLoggedIn) {
                              setCommentModal(ev);
                            } else {
                              history.push("/auth/login");
                            }
                          }}
                          className="flex-1 bg-lightBlue-50 text-lightBlue-700 border border-lightBlue-200 hover:bg-lightBlue-100 font-bold uppercase text-xs px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none transition-colors"
                        >
                          <i className="fas fa-comment mr-1"></i>
                          {allComments[ev.id]?.length || 0}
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
          evenement={commentModal}
          comments={allComments[commentModal.id] || []}
          onClose={() => setCommentModal(null)}
          onAddComment={handleAddComment}
          userName={user?.name}
        />
      )}

      {inscriptionConfirm && (
        <InscriptionModal
          evenement={inscriptionConfirm}
          userName={user?.name}
          onClose={() => setInscriptionConfirm(null)}
        />
      )}
    </>
  );
}
