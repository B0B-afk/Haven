"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Users, BookOpen } from "lucide-react";

const tabs = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/explore", icon: Compass, label: "Explore" },
  { href: "/community", icon: Users, label: "Community" },
  { href: "/trips", icon: BookOpen, label: "Trips" },
];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#D8CFC4] z-50">
      <div className="max-w-lg mx-auto flex justify-around px-4 py-3">
        {tabs.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className="flex flex-col items-center gap-1 min-w-[56px]">
              <div className={`p-1.5 rounded-xl transition-colors ${active ? "bg-[#F5F0E8]" : ""}`}>
                <Icon size={20} className={active ? "text-[#1B3A2D]" : "text-[#B0A090]"} />
              </div>
              <span className={`text-xs transition-colors ${active ? "text-[#1B3A2D] font-medium" : "text-[#B0A090]"}`}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
