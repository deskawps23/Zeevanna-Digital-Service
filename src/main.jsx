import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/animasiMasuk.css";
import App from "./App.jsx";
import CustomerIdentity from "./CustomerIdentity.jsx";
import "./styles/mobile-responsive.css";
import "./styles/mobile-overflow-fixes.css";
import "./styles/marquee-heading.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <>
      <App />
      <CustomerIdentity />
    </>
  </StrictMode>
);
