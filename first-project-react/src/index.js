import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./router";
import GlobalStyle from "./containers/styles/globalStyles";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <BrowserRouter>
    <GlobalStyle />
    <AppRoutes />
  </BrowserRouter>
);