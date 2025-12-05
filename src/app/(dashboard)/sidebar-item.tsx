import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  href: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const SidebarItem = ({
  icon: Icon,
  label,
  href,
  isActive,
  onClick,
}: SidebarItemProps) => {
  return (
    <Link href={href} onClick={onClick}>
      <div
        className={cn(
          "flex items-center px-4 py-3 rounded-lg bg-transparent hover:bg-white/10 transition-all duration-200 text-white",
          isActive && "bg-white/20 font-semibold"
        )}
      >
        <Icon className="size-5 mr-3 stroke-2" />
        <span className="text-base font-medium">{label}</span>
      </div>
    </Link>
  );
};
