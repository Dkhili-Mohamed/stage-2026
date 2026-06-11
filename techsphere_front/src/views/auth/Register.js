import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    rue: "",
    ville: "",
    codePostal: "",
    pays: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "Le prénom est requis";
    if (!formData.lastName.trim()) newErrors.lastName = "Le nom est requis";
    if (!formData.email.trim()) newErrors.email = "L'email est requis";
    if (formData.password.length < 6) newErrors.password = "Le mot de passe doit contenir au moins 6 caractères";
    if (!formData.rue.trim()) newErrors.rue = "La rue est requise";
    if (!formData.ville.trim()) newErrors.ville = "La ville est requise";
    if (!formData.codePostal.trim()) newErrors.codePostal = "Le code postal est requis";
    if (!formData.pays.trim()) newErrors.pays = "Le pays est requis";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Inscription soumise:", formData);
    // TODO: Appel API pour créer le compte
  };

  return (
    <>
      <div className="container mx-auto px-4 h-full">
        <div className="flex content-center items-center justify-center h-full">
          <div className="w-full lg:w-8/12 px-4">
            <div className="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-blueGray-200 border-0">
              <div className="flex-auto px-4 lg:px-10 py-10">
                <h2 className="text-blueGray-800 text-lg font-bold mb-6">Créer un compte</h2>
                <form onSubmit={handleSubmit}>
                  {/* Prénom et Nom */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div>
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="register-firstName"
                      >
                        Prénom
                      </label>
                      <input
                        id="register-firstName"
                        name="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 ${
                          errors.firstName ? "ring-2 ring-red-500" : ""
                        }`}
                        placeholder="Votre prénom"
                      />
                      {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="register-lastName"
                      >
                        Nom
                      </label>
                      <input
                        id="register-lastName"
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 ${
                          errors.lastName ? "ring-2 ring-red-500" : ""
                        }`}
                        placeholder="Votre nom"
                      />
                      {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="relative w-full mb-3">
                    <label
                      className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                      htmlFor="register-email"
                    >
                      Adresse e-mail
                    </label>
                    <input
                      id="register-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 ${
                        errors.email ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="exemple@email.com"
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  {/* Mot de passe */}
                  <div className="relative w-full mb-3">
                    <label
                      className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                      htmlFor="register-password"
                    >
                      Mot de passe
                    </label>
                    <input
                      id="register-password"
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 ${
                        errors.password ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="••••••••"
                    />
                    {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                  </div>

                  {/* Adresse - Rue */}
                  <div className="relative w-full mb-3">
                    <label
                      className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                      htmlFor="register-rue"
                    >
                      Rue
                    </label>
                    <input
                      id="register-rue"
                      name="rue"
                      type="text"
                      value={formData.rue}
                      onChange={handleChange}
                      className={`border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 ${
                        errors.rue ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="Numéro et nom de rue"
                    />
                    {errors.rue && <p className="text-xs text-red-500 mt-1">{errors.rue}</p>}
                  </div>

                  {/* Adresse - Ville, Code Postal */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div>
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="register-ville"
                      >
                        Ville
                      </label>
                      <input
                        id="register-ville"
                        name="ville"
                        type="text"
                        value={formData.ville}
                        onChange={handleChange}
                        className={`border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 ${
                          errors.ville ? "ring-2 ring-red-500" : ""
                        }`}
                        placeholder="Ville"
                      />
                      {errors.ville && <p className="text-xs text-red-500 mt-1">{errors.ville}</p>}
                    </div>
                    <div>
                      <label
                        className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                        htmlFor="register-codePostal"
                      >
                        Code postal
                      </label>
                      <input
                        id="register-codePostal"
                        name="codePostal"
                        type="text"
                        value={formData.codePostal}
                        onChange={handleChange}
                        className={`border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 ${
                          errors.codePostal ? "ring-2 ring-red-500" : ""
                        }`}
                        placeholder="Code postal"
                      />
                      {errors.codePostal && <p className="text-xs text-red-500 mt-1">{errors.codePostal}</p>}
                    </div>
                  </div>

                  {/* Adresse - Pays */}
                  <div className="relative w-full mb-3">
                    <label
                      className="block uppercase text-blueGray-600 text-xs font-bold mb-2"
                      htmlFor="register-pays"
                    >
                      Pays
                    </label>
                    <input
                      id="register-pays"
                      name="pays"
                      type="text"
                      value={formData.pays}
                      onChange={handleChange}
                      className={`border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 ${
                        errors.pays ? "ring-2 ring-red-500" : ""
                      }`}
                      placeholder="Pays"
                    />
                    {errors.pays && <p className="text-xs text-red-500 mt-1">{errors.pays}</p>}
                  </div>

                  {/* Checkbox et bouton */}
                  <div>
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        id="customCheckLogin"
                        type="checkbox"
                        className="form-checkbox border-0 rounded text-blueGray-700 ml-1 w-5 h-5 ease-linear transition-all duration-150"
                        required
                      />
                      <span className="ml-2 text-sm font-semibold text-blueGray-600">
                        J'accepte la{" "}
                        <a
                          href="#pablo"
                          className="text-lightBlue-500"
                          onClick={(e) => e.preventDefault()}
                        >
                          Politique de confidentialité
                        </a>
                      </span>
                    </label>
                  </div>

                  <div className="text-center mt-6">
                    <button
                      className="text-white text-sm font-bold uppercase px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 w-full ease-linear transition-all duration-150"
                      type="submit"
                      style={{ background: "linear-gradient(135deg, #6366f1, #4f46e5)" }}
                    >
                      <i className="fas fa-user-plus mr-2"></i>Créer un compte
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="flex flex-wrap mt-6 relative">
              <div className="w-1/2">
                <Link 
                  to="/auth/forget"
                  className="text-blueGray-200"
                >
                  <small>Mot de passe oublié ?</small>
                </Link>
              </div>
              <div className="w-1/2 text-right">
                <Link to="/auth/login" className="text-blueGray-200">
                  <small>Se connecter</small>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
