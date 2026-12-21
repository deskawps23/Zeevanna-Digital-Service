export function Footer() {
  return (
    <footer className="bg-[#16030a] border-t border-[#55162b] text-[#d6b6c0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <p className="text-xs sm:text-sm text-[#f6e7cb] font-medium">
          created design &amp; development by deskawps Zeevanna digital &amp; service - ASAS, inc. - ASAS group global world
        </p>
        <a
          href="https://deskawpsid.web.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[#f48fb1] hover:text-[#f8ecec] transition-colors whitespace-nowrap shrink-0"
        >
          deskawpsid.web.app
        </a>
      </div>
    </footer>
  );
}
