import Image from "next/image";
import type { PlayerRanking } from "@/lib/config";

const MEDALS = ["🥇", "🥈", "🥉"];

const RANK_HEIGHTS: Record<number, string> = {
  1: "h-40",
  2: "h-28",
  3: "h-24",
};

interface PodiumProps {
  topThree: PlayerRanking[];
}

export function Podium({ topThree }: PodiumProps) {
  const rankOrder = [2, 1, 3];
  const columns = rankOrder.flatMap((rank) =>
    topThree.filter((p) => p.rank === rank)
  );

  if (columns.length === 0) return null;

  return (
    <div className="flex items-end justify-center gap-3 sm:gap-6 px-2 flex-wrap">
      {columns.map((player, i) => {
        const isFirst = player.rank === 1;
        const height = RANK_HEIGHTS[player.rank] ?? "h-24";

        return (
          <div
            key={player.name}
            className="flex flex-col items-center"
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
              className={`w-20 sm:w-28 ${height} rounded-t-2xl flex items-end justify-center pb-3 transition-all duration-500 ${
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
