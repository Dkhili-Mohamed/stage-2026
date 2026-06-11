import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";

// views

import Login from "views/auth/Login.js";
import forget from "views/auth/forget";
import Register from "views/auth/Register.js";

export default function Auth() {
  return (
    <>
      <main>
        <style>{`
          @keyframes authGradient {
            0%   { background-position: 0% 50%; }
            50%  { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes authFloatA {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50%       { transform: translateY(-16px) rotate(10deg); }
          }
          @keyframes authFloatB {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50%       { transform: translateY(12px) rotate(-8deg); }
          }
        `}</style>
        <section
          className="relative w-full h-full py-40 min-h-screen overflow-hidden"
          style={{
            background: "linear-gradient(-45deg, #1e3a8a, #2563eb, #4f46e5, #7c3aed)",
            backgroundSize: "400% 400%",
            animation: "authGradient 10s ease infinite",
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
          <i className="fas fa-lock absolute text-white pointer-events-none hidden md:block"
             style={{ fontSize: "5rem", top: "12%", right: "6%", opacity: 0.07, animation: "authFloatA 7s ease-in-out infinite" }} />
          <i className="fas fa-shield-alt absolute text-white pointer-events-none hidden md:block"
             style={{ fontSize: "3rem", bottom: "20%", left: "5%", opacity: 0.08, animation: "authFloatB 8s ease-in-out infinite 1s" }} />
          <i className="fas fa-user absolute text-white pointer-events-none hidden lg:block"
             style={{ fontSize: "2.5rem", top: "30%", left: "10%", opacity: 0.07, animation: "authFloatA 6s ease-in-out infinite 0.5s" }} />
          <i className="fas fa-key absolute text-white pointer-events-none hidden lg:block"
             style={{ fontSize: "2rem", bottom: "15%", right: "15%", opacity: 0.07, animation: "authFloatB 9s ease-in-out infinite 2s" }} />

          <Switch>
            <Route path="/auth/login" exact component={Login} />
            <Route path="/auth/forget" exact component={forget} />
            <Route path="/auth/register" exact component={Register} />
            <Redirect from="/auth" to="/auth/login" />
          </Switch>
        </section>
      </main>
    </>
  );
}
