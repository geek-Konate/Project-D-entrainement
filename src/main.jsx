import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/styles/style.css";
import "./assets/styles/custom.css";

import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import CharactereContectProvider from "./assets/context/CharactereContext.jsx";

createRoot(document.getElementById("root")).render(
  <CharactereContectProvider>
    <App />{" "}
  </CharactereContectProvider>
);
