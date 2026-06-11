import React from "react";
import { Link } from "react-router-dom";
import IndexDropdown from "components/Dropdowns/IndexDropdown.js";

export default function Navbar(props) {
  const [navbarOpen, setNavbarOpen] = React.useState(false);
  return (
    <>
      <nav className="top-0 fixed z-50 w-full flex flex-wrap items-center justify-between px-2 py-3 navbar-expand-lg bg-blueGray-800 shadow">
        <div className="container px-4 mx-auto flex flex-wrap items-center justify-between">

          {/* Logo */}
          <div className="w-full relative flex justify-between lg:w-auto lg:static lg:block lg:justify-start">
            <Link
              to="/"
              className="text-red-500 text-sm font-bold leading-relaxed inline-block mr-4 py-2 whitespace-nowrap uppercase"
            >
              IT News
            </Link>
            <button
              className="cursor-pointer text-xl leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block lg:hidden outline-none focus:outline-none text-white"
              type="button"
              onClick={() => setNavbarOpen(!navbarOpen)}
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>

          {/* Liens */}
          <div
            className={
              "lg:flex flex-grow items-center bg-blueGray-800 lg:bg-opacity-0 lg:shadow-none" +
              (navbarOpen ? " block" : " hidden")
            }
          >
            {/* Liens gauche */}
            <ul className="flex flex-col lg:flex-row list-none mr-auto">
              <li className="flex items-center">
                <Link
                  to="/articles"
                  className="hover:text-blueGray-300 text-white px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                >
                  Articles
                </Link>
              </li>
              <li className="flex items-center">
                <Link
                  to="/evenements"
                  className="hover:text-blueGray-300 text-white px-3 py-4 lg:py-2 flex items-center text-xs uppercase font-bold"
                >
                  Événements
                </Link>
              </li>
              {/* Demo Pages dropdown */}
              
            </ul>

            
          </div>

        </div>
      </nav>
    </>
  );
}