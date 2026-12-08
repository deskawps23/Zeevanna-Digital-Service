import React from "react";

export default function AppFooter({
  onOpenZeevannaAdmin,
  onOpenAsasPortal,
}) {
  const handleZeevannaClick = (e) => {
    e.preventDefault();
    if (typeof onOpenZeevannaAdmin === "function") {
      onOpenZeevannaAdmin();
    }
  };

  const handleAsasClick = (e) => {
    e.preventDefault();
    if (typeof onOpenAsasPortal === "function") {
      onOpenAsasPortal();
    }
  };

  return (
    <footer className="zv-site-footer" aria-label="Footer Zeevanna dan ASAS, Inc.">
      <p className="zv-footer-brand">
        <button
          type="button"
          className="zv-footer-action"
          onClick={handleZeevannaClick}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            color: "inherit",
            font: "inherit",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          Zeevanna digital &amp; service
        </button>
        {" - "}
        <button
          type="button"
          className="zv-footer-action"
          onClick={handleAsasClick}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            color: "inherit",
            font: "inherit",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          ASAS, inc.
        </button>
        {" - ASAS group global world"}
      </p>
      <p className="zv-footer-credit">created design &amp; development by deskawps</p>
    </footer>
  );
}
