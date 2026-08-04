import {
  PLAYERS,
  GAMES,
  SPECIAL_AWARDS,
  type LeaderboardData,
  type PlayerName,
  type GameId,
  type AwardId,
  type PlayerRanking,
} from "./config";

export function computeRankings(data: LeaderboardData): PlayerRanking[] {
  const totals: Record<PlayerName, number> = {} as Record<PlayerName, number>;
  const gameScores: Record<PlayerName, Record<GameId, number>> = {} as Record<
    PlayerName,
    Record<GameId, number>
  >;
  const awards: Record<PlayerName, AwardId[]> = {} as Record<PlayerName, AwardId[]>;

  for (const player of PLAYERS) {
    totals[player.name] = 0;
    gameScores[player.name] = {} as Record<GameId, number>;
    awards[player.name] = [];
  }

  for (const game of data.games) {
    for (const player of PLAYERS) {
      const score = game.scores[player.name] ?? 0;
      gameScores[player.name][game.gameId] = score;
      totals[player.name] += score;
    }
  }

  for (const award of SPECIAL_AWARDS) {
    const winner = data.awards[award.id];
    if (winner) {
      totals[winner] += award.bonus;
      awards[winner].push(award.id);
    }
  }

  const sorted = PLAYERS.map((player) => ({
    name: player.name,
    total: totals[player.name],
    color: player.color,
    emoji: player.emoji,
    avatar: player.avatar,
    gameScores: gameScores[player.name],
    awards: awards[player.name],
    rank: 0,
  })).sort((a, b) => b.total - a.total);

  let currentRank = 1;
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i].total < sorted[i - 1].total) {
      currentRank = i + 1;
    }
    sorted[i].rank = currentRank;
  }

  return sorted;
}

export function getGameName(gameId: GameId): string {
  return GAMES.find((g) => g.id === gameId)?.name ?? gameId;
}

export function getGameEmoji(gameId: GameId): string {
  return GAMES.find((g) => g.id === gameId)?.emoji ?? "🎮";
}

export function getAwardInfo(awardId: AwardId) {
  return SPECIAL_AWARDS.find((a) => a.id === awardId);
}

export function getPlayerColor(name: PlayerName): string {
  return PLAYERS.find((p) => p.name === name)?.color ?? "#888";
}

export function getPlayerAvatar(name: PlayerName): string {
  return PLAYERS.find((p) => p.name === name)?.avatar ?? "/images/arthur.jpg";
}
