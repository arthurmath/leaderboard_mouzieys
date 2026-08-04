import { GAMES, PLAYERS, type PlayerRanking } from "@/lib/config";
import { PlayerAvatar } from "@/components/PlayerAvatar";

interface RankingsListProps {
  rankings: PlayerRanking[];
}

export function RankingsList({ rankings }: RankingsListProps) {
  return (
    <div className="space-y-2">
      {rankings.map((player) => (
        <div
          key={player.name}
          className="group flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-sm px-4 py-3 transition-all hover:bg-white/15 hover:scale-[1.01]"
        >
          <span className="w-8 text-center text-lg font-black text-white/60">
            {player.rank <= 3 ? ["🥇", "🥈", "🥉"][player.rank - 1] : `#${player.rank}`}
          </span>
          <PlayerAvatar name={player.name} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-white truncate">{player.name}</p>
            {player.awards.length > 0 && (
              <p className="text-xs text-white/50 truncate">
                {player.awards.map((a) => {
                  const award = { baton: "🪵", caillou: "🪨", photo: "📸" }[a];
                  return award;
                }).join(" ")}
              </p>
            )}
          </div>
          <div className="text-right">
            <p className="text-xl font-black tabular-nums text-white">{player.total}</p>
            <p className="text-xs text-white/40">points</p>
          </div>
          <div
            className="hidden sm:block h-2 w-24 rounded-full bg-white/10 overflow-hidden"
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${(player.total / (rankings[0]?.total || 1)) * 100}%`,
                backgroundColor: player.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

interface GameScoresProps {
  rankings: PlayerRanking[];
}

export function GameScores({ rankings }: GameScoresProps) {
  const maxPerGame = (gameId: string) => {
    const scores = rankings.map((r) => r.gameScores[gameId as keyof typeof r.gameScores] ?? 0);
    return Math.max(...scores, 1);
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {GAMES.map((game) => {
        const max = maxPerGame(game.id);
        const sorted = [...rankings].sort(
          (a, b) => (b.gameScores[game.id] ?? 0) - (a.gameScores[game.id] ?? 0)
        );
        const winner = sorted[0];

        return (
          <div
            key={game.id}
            className="rounded-2xl bg-white/10 backdrop-blur-sm p-4 transition-all hover:bg-white/15"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="text-2xl">{game.emoji}</span>
              <h3 className="font-bold text-white text-sm leading-tight">{game.name}</h3>
            </div>
            <div className="space-y-1.5">
              {PLAYERS.map((player) => {
                const score = rankings.find((r) => r.name === player.name)?.gameScores[game.id] ?? 0;
                const isWinner = winner?.name === player.name && score > 0;
                return (
                  <div key={player.name} className="flex items-center gap-2">
                    <span className="w-14 text-xs font-semibold text-white/70 truncate">
                      {player.name}
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${isWinner ? "ring-1 ring-yellow-400" : ""}`}
                        style={{
                          width: `${(score / max) * 100}%`,
                          backgroundColor: player.color,
                          opacity: score === 0 ? 0.3 : 1,
                        }}
                      />
                    </div>
                    <span
                      className={`w-6 text-right text-xs font-bold tabular-nums ${isWinner ? "text-yellow-300" : "text-white/60"}`}
                    >
                      {score || "–"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
