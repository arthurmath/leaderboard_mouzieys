"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  PLAYERS,
  GAMES,
  SPECIAL_AWARDS,
  type LeaderboardData,
  type PlayerName,
  type GameId,
  type AwardId,
} from "@/lib/config";
import { PlayerAvatar } from "@/components/PlayerAvatar";

interface AdminTableProps {
  initialData: LeaderboardData;
}

type Row =
  | { type: "game"; id: GameId; label: string; emoji: string }
  | { type: "award"; id: AwardId; label: string; emoji: string };

const ROWS: Row[] = [
  ...GAMES.map((g) => ({ type: "game" as const, id: g.id, label: g.name, emoji: g.emoji })),
  ...SPECIAL_AWARDS.map((a) => ({
    type: "award" as const,
    id: a.id,
    label: a.name,
    emoji: a.emoji,
  })),
];

export function AdminTable({ initialData }: AdminTableProps) {
  const [data, setData] = useState<LeaderboardData>(initialData);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const router = useRouter();

  function getScore(row: Row, player: PlayerName): number | null {
    if (row.type === "game") {
      const game = data.games.find((g) => g.gameId === row.id);
      return game?.scores[player] ?? 0;
    }
    return data.awards[row.id] === player ? 1 : 0;
  }

  function setScore(row: Row, player: PlayerName, value: string) {
    if (row.type !== "game") return;
    const num = value === "" ? 0 : Math.max(0, parseInt(value, 10) || 0);
    setData((prev) => ({
      ...prev,
      games: prev.games.map((g) =>
        g.gameId === row.id
          ? { ...g, scores: { ...g.scores, [player]: num } }
          : g
      ),
    }));
  }

  function toggleAward(row: Row, player: PlayerName) {
    if (row.type !== "award") return;
    setData((prev) => ({
      ...prev,
      awards: {
        ...prev.awards,
        [row.id]: prev.awards[row.id] === player ? null : player,
      },
    }));
  }

  async function handleSave() {
    setSaving(true);
    setMessage(null);

    const res = await fetch("/api/scores", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setSaving(false);

    if (!res.ok) {
      const err = await res.json();
      setMessage({ type: "err", text: err.error ?? "Erreur de sauvegarde" });
      return;
    }

    const saved = await res.json();
    setData(saved);
    setMessage({ type: "ok", text: "Scores enregistrés !" });
    router.refresh();
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            ⚙️ Administration
          </h1>
          <p className="text-sm text-white/50 mt-1">
            Modifie les scores puis clique sur Enregistrer
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/"
            className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
          >
            ← Classement
          </Link>
          <button
            onClick={handleLogout}
            className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white/60 hover:bg-white/20 hover:text-white transition-colors"
          >
            Déconnexion
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse table-fixed sm:table-auto">
            <thead>
              <tr className="border-b border-white/10">
                <th className="sticky left-0 z-10 w-[140px] bg-[#1e2a4a] px-2 py-3 text-left text-sm font-bold text-white/70 sm:w-auto sm:px-4">
                  Épreuve
                </th>
                {PLAYERS.map((player) => (
                  <th
                    key={player.name}
                    className="px-3 py-3 text-center text-sm font-bold text-white min-w-[72px]"
                    style={{ color: player.color }}
                  >
                    <div className="mb-1 flex justify-center">
                      <PlayerAvatar name={player.name} size="sm" ring={false} />
                    </div>
                    {player.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, rowIndex) => {
                const isAward = row.type === "award";
                const isFirstAward =
                  isAward && rowIndex > 0 && ROWS[rowIndex - 1]?.type === "game";

                return (
                  <Fragment key={`${row.type}-${row.id}`}>
                    {isFirstAward && (
                      <tr>
                        <td
                          colSpan={PLAYERS.length + 1}
                          className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/30 bg-white/5"
                        >
                          ✨ Finale — Prix spéciaux (clique pour attribuer)
                        </td>
                      </tr>
                    )}
                    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="sticky left-0 z-10 w-[140px] bg-[#1a2440] px-2 py-2 text-sm font-semibold text-white sm:w-auto sm:px-4">
                        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
                          <span className="shrink-0">{row.emoji}</span>
                          <span className="truncate sm:overflow-visible sm:text-clip">
                            {row.label}
                          </span>
                        </div>
                      </td>
                      {PLAYERS.map((player) =>
                        isAward ? (
                          <td key={player.name} className="px-3 py-2 text-center">
                            <button
                              type="button"
                              onClick={() => toggleAward(row, player.name)}
                              className={`h-9 w-9 rounded-full text-lg transition-all ${
                                data.awards[row.id as AwardId] === player.name
                                  ? "scale-110 ring-2 ring-yellow-400 shadow-lg"
                                  : "opacity-30 hover:opacity-70"
                              }`}
                              style={{
                                backgroundColor:
                                  data.awards[row.id as AwardId] === player.name
                                    ? player.color
                                    : "rgba(255,255,255,0.1)",
                              }}
                            >
                              {data.awards[row.id as AwardId] === player.name ? "🏆" : "·"}
                            </button>
                          </td>
                        ) : (
                          <td key={player.name} className="px-2 py-2">
                            <input
                              type="number"
                              min={0}
                              value={getScore(row, player.name) || ""}
                              onChange={(e) => setScore(row, player.name, e.target.value)}
                              className="w-full rounded-lg bg-white/10 border border-white/10 px-2 py-1.5 text-center text-sm font-bold text-white focus:outline-none focus:ring-2 focus:border-transparent"
                              style={{ focusRingColor: player.color } as React.CSSProperties}
                            />
                          </td>
                        )
                      )}
                    </tr>
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-8 py-3 font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          {saving ? "Enregistrement…" : "💾 Enregistrer"}
        </button>
        {message && (
          <p className={`text-sm font-semibold ${message.type === "ok" ? "text-green-400" : "text-red-400"}`}>
            {message.text}
          </p>
        )}
      </div>
    </div>
  );
}
