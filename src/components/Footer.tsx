import BrandMark from "./BrandMark";

export default function Footer() {
  return (
    <footer className="bg-[#061526] py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <BrandMark variant="dark" />

        <div className="flex items-center gap-6 text-sm text-slate-400">
          <a
            href="https://x.com/northbridgelabs"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            X
          </a>
          <a
            href="https://linkedin.com/company/northbridgelabs"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/northbridgelabs"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            GitHub
          </a>
        </div>

        <p className="font-mono text-xs text-slate-500">
          &copy; 2026 Northbridge Labs. All rights reserved.
        </p>
      </div>
    </footer>
  );
}