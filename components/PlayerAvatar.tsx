import Image from "next/image";
import type { PlayerName } from "@/lib/config";
import { getPlayerAvatar, getPlayerColor } from "@/lib/rankings";

interface PlayerAvatarProps {
  name: PlayerName;
  size?: "sm" | "md" | "lg";
  className?: string;
  ring?: boolean;
}

const SIZES = {
  sm: { px: 40, class: "h-10 w-10" },
  md: { px: 56, class: "h-14 w-14" },
  lg: { px: 48, class: "h-12 w-12 sm:h-14 sm:w-14" },
} as const;

export function PlayerAvatar({ name, size = "sm", className = "", ring = true }: PlayerAvatarProps) {
  const avatar = getPlayerAvatar(name);
  const color = getPlayerColor(name);
  const { px, class: sizeClass } = SIZES[size];

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full shadow-md ${sizeClass} ${ring ? "ring-2 ring-white/30" : ""} ${className}`}
      style={{ backgroundColor: color }}
    >
      <Image
        src={avatar}
        alt={name}
        width={px}
        height={px}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
