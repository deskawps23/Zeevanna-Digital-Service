export default function AppFooter({ onOpenAsas }) {
  const asasGroupGlobalUrl = "https://deskawps23.github.io/asas-group/";

  const handleAsasClick = (e) => {
    if (typeof onOpenAsas === "function") {
      e.preventDefault();
      onOpenAsas();
    }
  };

  return (
    <footer className="zv-site-footer" aria-label="Footer Zeevanna dan ASAS, Inc.">
      <p className="zv-footer-brand">
        <a
          href={asasGroupGlobalUrl}
          className="zv-footer-link"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleAsasClick}
        >
          zeevanna digital &amp; service - ASAS, Inc. ASAS group global world
        </a>
      </p>
      <p className="zv-footer-credit">
        created design &amp; development by deskawps
      </p>
    </footer>
  );
}
