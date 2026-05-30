"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const items = [
  { href: "/dashboard", label: "ホーム", icon: "🏠" },
  { href: "/map", label: "学習", icon: "🗺️" },
  { href: "/mock-exam", label: "模試", icon: "📝" },
  { href: "/review", label: "復習", icon: "🔁" },
  { href: "/anatomy/muscles", label: "図鑑", icon: "📚" },
];

export function BottomNav() {
  const path = usePathname();
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-[#0b1224]/95 backdrop-blur border-t border-[#1f2a44] z-30"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="max-w-2xl mx-auto grid grid-cols-5 text-center text-xs">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              className={cn(
                "flex flex-col items-center justify-center py-3 min-h-[3.25rem]",
                path?.startsWith(i.href) ? "text-quest-accent" : "text-quest-dim"
              )}
            >
              <div className="text-lg leading-none">{i.icon}</div>
              <div className="mt-1">{i.label}</div>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
