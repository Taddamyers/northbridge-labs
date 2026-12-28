import Link from "next/link";
import BrandMark from "./BrandMark";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#061526]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="shrink-0">
          <BrandMark variant="dark" />
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#architecture" className="transition hover:text-white">
            Architecture
          </a>
          <a href="#services" className="transition hover:text-white">
            Capabilities
          </a>
          <a href="#case-studies" className="transition hover:text-white">
            Blueprints
          </a>
          <a href="#how-it-works" className="transition hover:text-white">
            Sprints
          </a>
          <a
            href="#contact"
            className="rounded-md border border-cyan/50 bg-cyan/15 px-4 py-1.5 font-medium text-white transition hover:bg-cyan hover:text-[#061526]"
          >
            Book a Call
          </a>
        </nav>

        <a
          href="#contact"
          className="rounded-md border border-cyan/50 bg-cyan/15 px-3 py-1.5 text-xs font-medium text-white md:hidden"
        >
          Book a Call
        </a>
      </div>
    </header>
  );
}