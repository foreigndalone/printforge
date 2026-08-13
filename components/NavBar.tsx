import Image from "next/image";
import Link from "next/link";
import logo from "../public/printforge-logo.svg";

export default function NavBar() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <nav
        className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6"
        aria-label="Main navigation"
      >
        <Link
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          href="/"
          aria-label="PrintForge home"
        >
          <Image src={logo} alt="PrintForge" height={38} priority />
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-neutral-600 sm:gap-8 sm:text-base">
          <Link
            className="transition-colors hover:text-blue-600 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            href="/about"
          >
            About
          </Link>
          <Link
            className="whitespace-nowrap transition-colors hover:text-blue-600 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            href="/#models"
          >
            3D Models
          </Link>
        </div>
      </nav>
    </header>
  );
}
