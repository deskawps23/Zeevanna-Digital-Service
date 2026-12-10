import React from "react";

export default function AppFooter({
  onOpenAgenApeet,
  onOpenAsasPortal,
  onOpenSuperAdmin,
  onOpenZeevannaAdmin,
}) {
  const handleAgenApeetClick = (e) => {
    if (e && typeof e.stopPropagation === "function") e.stopPropagation();
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    if (typeof onOpenAgenApeet === "function") {
      onOpenAgenApeet();
    } else if (typeof onOpenZeevannaAdmin === "function") {
      onOpenZeevannaAdmin();
    }
  };

  const handleAsasClick = (e) => {
    if (e && typeof e.stopPropagation === "function") e.stopPropagation();
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    if (typeof onOpenAsasPortal === "function") {
      onOpenAsasPortal();
    }
  };

  const handleSuperAdminClick = (e) => {
    if (e && typeof e.stopPropagation === "function") e.stopPropagation();
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    if (typeof onOpenSuperAdmin === "function") {
      onOpenSuperAdmin();
    } else if (typeof onOpenAsasPortal === "function") {
      onOpenAsasPortal();
    }
  };

  return (
    <footer className="zv-site-footer">
      <p className="zv-footer-brand">
        <button
          type="button"
          className="zv-footer-action"
          onClick={handleAgenApeetClick}
        >
          Zeevanna Digital & Service
        </button>
        {" - "}
        <button
          type="button"
          className="zv-footer-action"
          onClick={handleAsasClick}
        >
          ASAS, inc.
        </button>
        {" - ASAS group global world • "}
</p>
      <p className="zv-footer-credit">created design &amp; development by deskawps Zeevanna digital &amp; service - ASAS, inc. - ASAS group global world</p>
    </footer>
  );
}
