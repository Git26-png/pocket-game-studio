import { Link } from "@tanstack/react-router";
import { BarChart3, BookMarked, Home, Zap } from "lucide-react";

const items = [
  { to: "/", label: "Home", Icon: Home },
  { to: "/quiz", label: "Quiz", Icon: Zap },
  { to: "/study", label: "Study Bank", Icon: BookMarked },
  { to: "/stats", label: "Stats", Icon: BarChart3 },
] as const;

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/85 backdrop-blur-lg" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {items.map(({ to, label, Icon }) => (
          <li key={to}>
            <Link to={to} activeOptions={{ exact: to === "/" }} className="flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-muted-foreground transition-colors data-[status=active]:text-primary [&[data-status=active]_svg]:drop-shadow-[0_0_8px_var(--primary)]">
              <Icon className="size-6" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
