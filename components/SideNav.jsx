import Link from "next/link";
import { FiHome, FiInfo, FiUsers, FiMail } from "react-icons/fi";

const navItems = [
  { label: "Home", href: "/", icon: FiHome },
  { label: "About", href: "/about", icon: FiInfo },
  { label: "Team", href: "/team", icon: FiUsers },
  { label: "Contact", href: "/contact", icon: FiMail },
];

export default function SideNav() {
  return (
    <aside
      aria-label="Sidebar Navigation"
      className="w-20 shrink-0 border-r border-stone-200 bg-stone-50 py-6 md:w-52"
    >
      <ul className="flex flex-col gap-2 px-3">
        {navItems.map(({ label, href, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex items-center justify-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-[#2b6cb0] hover:text-white md:justify-start"
            >
              <Icon className="h-5 w-5 shrink-0 text-[#013050] group-hover:text-white" />
              <span className="hidden md:inline">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}