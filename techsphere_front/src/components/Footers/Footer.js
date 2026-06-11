import React from "react";

export default function Footer() {
  return (
    <>
      <style>{`
        @keyframes footerGradient {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatFootA {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(-15px) rotate(8deg); }
        }
        @keyframes floatFootB {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(12px) rotate(-6deg); }
        }
      `}</style>
      <footer
        className="relative pt-16 pb-6 overflow-hidden"
        style={{
          background: "linear-gradient(-45deg, #1e3a8a, #2563eb, #4f46e5, #7c3aed)",
          backgroundSize: "400% 400%",
          animation: "footerGradient 10s ease infinite",
          boxShadow: "0 -8px 30px rgba(30, 41, 59, 0.4)",
        }}
      >
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Floating icons */}
        <i className="fas fa-code absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "3rem", top: "10%", left: "3%", opacity: 0.08, animation: "floatFootA 7s ease-in-out infinite" }} />
        <i className="fas fa-microchip absolute text-white pointer-events-none hidden md:block"
           style={{ fontSize: "2rem", top: "60%", left: "7%", opacity: 0.08, animation: "floatFootB 9s ease-in-out infinite 1s" }} />
        <i className="fas fa-rocket absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2.5rem", top: "15%", right: "4%", opacity: 0.08, animation: "floatFootA 6s ease-in-out infinite 0.5s" }} />
        <i className="fas fa-globe absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "2rem", top: "65%", right: "9%", opacity: 0.08, animation: "floatFootB 8s ease-in-out infinite 2s" }} />
        <i className="fas fa-shield-alt absolute text-white pointer-events-none hidden lg:block"
           style={{ fontSize: "1.5rem", top: "40%", right: "20%", opacity: 0.06, animation: "floatFootA 10s ease-in-out infinite 1.5s" }} />

        <div className="container mx-auto px-4 relative">
          <div className="flex flex-wrap text-center lg:text-left">
            <div className="w-full lg:w-6/12 px-4">
              <h4 className="text-3xl font-semibold text-white">Restons en contact !</h4>
              <h5 className="text-lg mt-0 mb-2" style={{ color: "#bfdbfe" }}>
                Retrouvez-nous sur ces plateformes, nous répondons sous 1 à 2 jours ouvrables.
              </h5>
              <div className="mt-6 lg:mb-0 mb-6">
                <button
                  className="shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2"
                  style={{ background: "rgba(255,255,255,0.15)", color: "#93c5fd", border: "1px solid rgba(255,255,255,0.25)" }}
                  type="button"
                >
                  <i className="fab fa-twitter"></i>
                </button>
                <button
                  className="shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2"
                  style={{ background: "rgba(255,255,255,0.15)", color: "#93c5fd", border: "1px solid rgba(255,255,255,0.25)" }}
                  type="button"
                >
                  <i className="fab fa-facebook-square"></i>
                </button>
                <button
                  className="shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2"
                  style={{ background: "rgba(255,255,255,0.15)", color: "#c4b5fd", border: "1px solid rgba(255,255,255,0.25)" }}
                  type="button"
                >
                  <i className="fab fa-dribbble"></i>
                </button>
                <button
                  className="shadow-lg font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2"
                  style={{ background: "rgba(255,255,255,0.15)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.25)" }}
                  type="button"
                >
                  <i className="fab fa-github"></i>
                </button>
              </div>
            </div>
            <div className="w-full lg:w-6/12 px-4">
              <div className="flex flex-wrap items-top mb-6">
                <div className="w-full lg:w-4/12 px-4 ml-auto">
                  <span className="block uppercase text-xs font-semibold mb-2" style={{ color: "#bfdbfe" }}>
                    Liens utiles
                  </span>
                  <ul className="list-unstyled">
                    <li>
                      <a
                        className="font-semibold block pb-2 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                        onMouseOver={e => e.target.style.color = "#93c5fd"}
                        onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                        href="https://www.creative-tim.com/presentation?ref=nr-footer"
                      >
                        À propos
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-semibold block pb-2 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                        onMouseOver={e => e.target.style.color = "#93c5fd"}
                        onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                        href="https://blog.creative-tim.com?ref=nr-footer"
                      >
                        Blog
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-semibold block pb-2 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                        onMouseOver={e => e.target.style.color = "#93c5fd"}
                        onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                        href="https://www.github.com/creativetimofficial?ref=nr-footer"
                      >
                        Github
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-semibold block pb-2 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                        onMouseOver={e => e.target.style.color = "#93c5fd"}
                        onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                        href="https://www.creative-tim.com/bootstrap-themes/free?ref=nr-footer"
                      >
                        Produits gratuits
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="w-full lg:w-4/12 px-4">
                  <span className="block uppercase text-xs font-semibold mb-2" style={{ color: "#bfdbfe" }}>
                    Autres ressources
                  </span>
                  <ul className="list-unstyled">
                    <li>
                      <a
                        className="font-semibold block pb-2 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                        onMouseOver={e => e.target.style.color = "#93c5fd"}
                        onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                        href="https://github.com/creativetimofficial/notus-react/blob/main/LICENSE.md?ref=nr-footer"
                      >
                        Licence MIT
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-semibold block pb-2 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                        onMouseOver={e => e.target.style.color = "#93c5fd"}
                        onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                        href="https://creative-tim.com/terms?ref=nr-footer"
                      >
                        Conditions générales
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-semibold block pb-2 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                        onMouseOver={e => e.target.style.color = "#93c5fd"}
                        onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                        href="https://creative-tim.com/privacy?ref=nr-footer"
                      >
                        Politique de confidentialité
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-semibold block pb-2 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.8)" }}
                        onMouseOver={e => e.target.style.color = "#93c5fd"}
                        onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                        href="https://creative-tim.com/contact-us?ref=nr-footer"
                      >
                        Contactez-nous
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <hr className="my-6" style={{ borderColor: "rgba(255,255,255,0.2)" }} />
          <div className="flex flex-wrap items-center md:justify-between justify-center">
            <div className="w-full md:w-4/12 px-4 mx-auto text-center">
              <div className="text-sm font-semibold py-1" style={{ color: "#bfdbfe" }}>
                Copyright © {new Date().getFullYear()} TechSphere by{" "}
                <a
                  href="https://www.creative-tim.com?ref=nr-footer"
                  className="text-white"
                  style={{ textDecoration: "underline" }}
                >
                  Creative Tim
                </a>
                .
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
