import Link from "next/link";
import Button from "./button";

export default function Header() {
  return (
    <header className="flex w-full items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
      <Link
        href="/"
        className="text-lg font-bold tracking-tight text-[#013050] hover:text-[#2b6cb0]"
      >
        Laurus Personalized Gifts
      </Link>

      <div className="flex items-center gap-6">
        <nav aria-label="Primary Navigation" className="hidden items-center gap-5 md:flex">
          <Link href="/" className="text-sm font-medium text-stone-700 hover:text-[#2b6cb0]">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-stone-700 hover:text-[#2b6cb0]">
            About
          </Link>
          <Link href="/team" className="text-sm font-medium text-stone-700 hover:text-[#2b6cb0]">
            Team
          </Link>
          <Link href="/contact" className="text-sm font-medium text-stone-700 hover:text-[#2b6cb0]">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="secondary">Login</Button>
          <Button variant="primary">Sign Up</Button>
        </div>
      </div>
    </header>
  );
}