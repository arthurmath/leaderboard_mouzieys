import { SPECIAL_AWARDS, type LeaderboardData, type PlayerName } from "@/lib/config";
import { getPlayerColor } from "@/lib/rankings";
import { PlayerAvatar } from "@/components/PlayerAvatar";

interface SpecialAwardsProps {
  awards: LeaderboardData["awards"];
}

export function SpecialAwards({ awards }: SpecialAwardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {SPECIAL_AWARDS.map((award) => {
        const winner = awards[award.id];
        const color = winner ? getPlayerColor(winner) : "#666";

        return (
          <div
            key={award.id}
            className="relative overflow-hidden rounded-2xl p-5 text-center transition-transform hover:scale-[1.02]"
            style={{
              background: winner
                ? `linear-gradient(135deg, ${color}33, ${color}11)`
                : "rgba(255,255,255,0.08)",
              border: winner ? `2px solid ${color}66` : "2px dashed rgba(255,255,255,0.15)",
            }}
          >
            {winner && (
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${color}, transparent 70%)`,
                }}
              />
            )}
            <div className="relative">
              <span className="text-4xl">{award.emoji}</span>
              <h3 className="mt-2 font-bold text-white">{award.name}</h3>
              <p className="mt-1 text-xs text-white/50">+{award.bonus} pts bonus</p>
              {winner ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-bold text-white"
                  style={{ backgroundColor: color }}
                >
                  <PlayerAvatar name={winner as PlayerName} size="sm" ring={false} className="!h-7 !w-7" />
                  🏆 {winner}
                </div>
              ) : (
                <p className="mt-3 text-sm text-white/30 italic">En attente…</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
