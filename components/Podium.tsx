import Image from "next/image";
import type { PlayerRanking } from "@/lib/config";

const MEDALS = ["🥇", "🥈", "🥉"];

interface PodiumProps {
  topThree: PlayerRanking[];
}

export function Podium({ topThree }: PodiumProps) {
  const ordered = [
    topThree.find((p) => p.rank === 2),
    topThree.find((p) => p.rank === 1),
    topThree.find((p) => p.rank === 3),
  ].filter(Boolean) as PlayerRanking[];

  const heights = ["h-28", "h-40", "h-24"];
  const delays = ["animation-delay-200", "animation-delay-0", "animation-delay-400"];

  return (
    <div className="flex items-end justify-center gap-3 sm:gap-6 px-2">
      {ordered.map((player, i) => {
        const isFirst = player.rank === 1;
        return (
          <div
            key={player.name}
            className={`flex flex-col items-center ${delays[i]}`}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div
              className={`mb-2 text-3xl sm:text-4xl ${isFirst ? "animate-float" : ""}`}
            >
              {MEDALS[player.rank - 1] ?? player.emoji}
            </div>
            <div
              className="mb-1 relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-full shadow-lg ring-4 ring-white/30"
              style={{ backgroundColor: player.color }}
            >
              <Image
                src={player.avatar}
                alt={player.name}
                width={56}
                height={56}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mb-1 text-sm sm:text-base font-bold text-white">{player.name}</p>
            <p
              className="mb-2 text-lg sm:text-2xl font-black tabular-nums"
              style={{ color: player.color }}
            >
              {player.total} pts
            </p>
            <div
              className={`w-20 sm:w-28 ${heights[i]} rounded-t-2xl flex items-end justify-center pb-3 transition-all duration-500 ${
                isFirst ? "animate-pulse-glow" : ""
              }`}
              style={{
                background: `linear-gradient(to top, ${player.color}99, ${player.color})`,
                boxShadow: isFirst ? `0 0 30px ${player.color}66` : undefined,
              }}
            >
              <span className="text-2xl sm:text-3xl font-black text-white/90">
                {player.rank}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
