import React from "react";

export default function FooterAdmin() {
  return (
    <footer className="block py-4">
      <div className="container mx-auto px-4">
        <hr className="mb-4 border-b-1 border-blueGray-200" />
        <div className="flex items-center justify-center">
          <div className="text-sm text-blueGray-500 font-semibold py-1 text-center">
            Copyright © {new Date().getFullYear()}{" "}
            <span className="text-blueGray-700 font-bold">TechSphere</span>
            {" "}— Tous droits réservés
          </div>
        </div>
      </div>
    </footer>
  );
}
