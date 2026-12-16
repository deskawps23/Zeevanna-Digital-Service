import React from "react";

export default function AppFooter({ onNavigate }) {
  const handleAsasClick = (e) => {
    if (typeof onOpenAsas === "function") {
      onOpenAsas();
    } else {
      window.dispatchEvent(new CustomEvent("zv:open-asas"));
    }
  };

  return (
    <footer className="zv-site-footer" data-permanent-footer="true">
      <div className="zv-footer-inner">
        <p className="zv-footer-brand">
          <span>zeevanna digital &amp; service - </span>
          <button
            type="button"
            className="zv-footer-action"
            onClick={handleAsasClick}
          >
            ASAS, Inc.
          </button>
          <span> - ASAS Group Global World</span>
        </p>
        <p className="zv-footer-credit">created design &amp; development by deskawps</p>
      </div>
    </footer>
  );
}
