import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Ponto de entrada principal da aplicação React
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Criação do root e renderização do App dentro de StrictMode
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
