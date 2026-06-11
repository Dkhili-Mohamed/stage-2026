import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "assets/styles/tailwind.css";

import { AuthProvider } from "context/AuthContext.js";

// layouts

import Admin from "layouts/Admin.js";
import Auth from "layouts/Auth.js";

// views without layouts

import Landing from "views/Landing.js";
import Profile from "views/Profile.js";
import Index from "views/Index.js";
import Evenements from "views/Evenements.js";
import Articles from "views/Articles.js";
import ArticleDetail from "views/ArticleDetail.js";
ReactDOM.render(
  <BrowserRouter>
    <AuthProvider>
    <Switch>
      {/* add routes with layouts */}
      <Route path="/admin" component={Admin} />
      <Route path="/auth" component={Auth} />
      {/* add routes without layouts */}
      <Route path="/landing" exact component={Landing} />
      <Route path="/profile" exact component={Profile} />
      <Route path="/evenements" exact component={Evenements} />
      <Route path="/articles/:id" exact component={ArticleDetail} />
      <Route path="/articles" exact component={Articles} />
      <Route path="/" exact component={Index} />
      {/* add redirect for first page */}
      <Redirect from="*" to="/" />
    </Switch>
    </AuthProvider>
  </BrowserRouter>,
  document.getElementById("root")
);
