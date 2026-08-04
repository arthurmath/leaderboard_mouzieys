import { getLeaderboardData } from "@/lib/storage";
import { computeRankings } from "@/lib/rankings";
import { Podium } from "@/components/Podium";
import { RankingsList, GameScores } from "@/components/GameScores";
import { SpecialAwards } from "@/components/SpecialAwards";
import { Confetti } from "@/components/Confetti";
import { AdminButton } from "@/components/AdminButton";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getLeaderboardData();
  const rankings = computeRankings(data);
  const topThree = rankings.filter((r) => r.rank <= 3);

  return (
    <main className="relative min-h-screen bg-olympic overflow-hidden">
      <Confetti />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:py-12">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/70 backdrop-blur-sm">
            <span>🏖️</span>
            <span>Vacances Mouzieys 2026</span>
            <span>🏖️</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-cyan-400 drop-shadow-lg">
            Olympiades
          </h1>
          <p className="mt-2 text-lg text-white/60">
            Qui sera le champion de l&apos;été ? 🏆
          </p>
        </header>

        {/* Podium */}
        <section className="glass-card mb-8 p-6 sm:p-8">
          <h2 className="section-title mb-6 text-center">🏅 Podium</h2>
          <Podium topThree={topThree} />
        </section>

        {/* Full rankings */}
        <section className="glass-card mb-8 p-6 sm:p-8">
          <h2 className="section-title mb-6">📊 Classement général</h2>
          <RankingsList rankings={rankings} />
        </section>

        {/* Game breakdown */}
        <section className="glass-card mb-8 p-6 sm:p-8">
          <h2 className="section-title mb-6">🎮 Scores par épreuve</h2>
          <GameScores rankings={rankings} />
        </section>

        {/* Special awards */}
        <section className="glass-card mb-8 p-6 sm:p-8">
          <h2 className="section-title mb-2">✨ Finale — Prix spéciaux</h2>
          <p className="mb-6 text-sm text-white/50">
            Les trophées bonus de la grande finale !
          </p>
          <SpecialAwards awards={data.awards} />
        </section>

        {/* Footer */}
        <footer className="text-center pb-8 space-y-4">
          {data.lastUpdated && (
            <p className="text-xs text-white/30">
              Dernière mise à jour :{" "}
              {new Date(data.lastUpdated).toLocaleString("fr-FR")}
            </p>
          )}
          <AdminButton />
          <p className="text-sm text-white/30">Fait avec ❤️ pour les Mouzieys</p>
        </footer>
      </div>
    </main>
  );
}
