export const PLAYERS = [
  { name: "Arthur", color: "#3B82F6", emoji: "🎯", avatar: "/images/arthur.jpg" },
  { name: "Vic", color: "#22C55E", emoji: "⚡", avatar: "/images/vic.jpg" },
  { name: "Orlane", color: "#EC4899", emoji: "🌸", avatar: "/images/orlane.jpg" },
  { name: "Raph", color: "#F97316", emoji: "🔥", avatar: "/images/raph.jpg" },
  { name: "Jean", color: "#A855F7", emoji: "🎸", avatar: "/images/jean.jpg" },
  { name: "Pl", color: "#06B6D4", emoji: "🎲", avatar: "/images/pl.png" },
] as const;

export const GAMES = [
  { id: "tir-arc", name: "Tir à l'arc", emoji: "🏹" },
  { id: "foot", name: "Foot", emoji: "⚽" },
  { id: "basket-tirs", name: "Basket tirs", emoji: "🏀" },
  { id: "basket-3v3", name: "Basket 3v3", emoji: "🏀" },
  { id: "cocktails", name: "Cocktails", emoji: "🍹" },
  { id: "cache-cache", name: "Cache-cache", emoji: "🙈" },
  { id: "poker", name: "Poker", emoji: "🃏" },
  { id: "natation", name: "Natation désynchronisée", emoji: "🏊" },
  { id: "coin-coin", name: "Coin coin géant", emoji: "🦆" },
  { id: "coin-coin-table", name: "Coin coin table", emoji: "🦆" },
  { id: "roulage", name: "Concours de vitesse de roulage", emoji: "🛞" },
  { id: "pharmacie", name: "Pharmacie Orlane", emoji: "💊" },
  { id: "flip-pong", name: "Flip pong", emoji: "🥤" },
  { id: "beer-pong", name: "Beer pong", emoji: "🍺" },
  { id: "karting", name: "Karting", emoji: "🏎️" },
] as const;

export const SPECIAL_AWARDS = [
  { id: "baton", name: "Beau Bâton", emoji: "🪵", bonus: 3 },
  { id: "caillou", name: "Beau Caillou", emoji: "🪨", bonus: 3 },
  { id: "photo", name: "Belle photo", emoji: "📸", bonus: 3 },
] as const;

export type PlayerName = (typeof PLAYERS)[number]["name"];
export type GameId = (typeof GAMES)[number]["id"];
export type AwardId = (typeof SPECIAL_AWARDS)[number]["id"];

export interface GameScore {
  gameId: GameId;
  scores: Record<PlayerName, number>;
}

export interface LeaderboardData {
  games: GameScore[];
  awards: Record<AwardId, PlayerName | null>;
  lastUpdated?: string;
}

export interface PlayerRanking {
  name: PlayerName;
  total: number;
  rank: number;
  color: string;
  emoji: string;
  avatar: string;
  gameScores: Record<GameId, number>;
  awards: AwardId[];
}
