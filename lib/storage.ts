import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import { head, put } from "@vercel/blob";
import {
  GAMES,
  PLAYERS,
  SPECIAL_AWARDS,
  type LeaderboardData,
  type PlayerName,
  type GameId,
  type AwardId,
} from "./config";

const BLOB_PATHNAME = "scores.json";
const LOCAL_PATH = path.join(process.cwd(), "data", "scores.json");

function emptyScores(): Record<PlayerName, number> {
  return Object.fromEntries(PLAYERS.map((p) => [p.name, 0])) as Record<PlayerName, number>;
}

function defaultData(): LeaderboardData {
  return {
    games: GAMES.map((g) => ({ gameId: g.id, scores: emptyScores() })),
    awards: { baton: null, caillou: null, photo: null },
    lastUpdated: undefined,
  };
}

function normalizeData(raw: Partial<LeaderboardData>): LeaderboardData {
  const base = defaultData();

  for (const game of base.games) {
    const saved = raw.games?.find((g) => g.gameId === game.gameId);
    if (saved) {
      for (const player of PLAYERS) {
        game.scores[player.name] = Number(saved.scores?.[player.name]) || 0;
      }
    }
  }

  for (const award of SPECIAL_AWARDS) {
    const winner = raw.awards?.[award.id];
    base.awards[award.id] = PLAYERS.some((p) => p.name === winner)
      ? (winner as PlayerName)
      : null;
  }

  base.lastUpdated = raw.lastUpdated ?? undefined;
  return base;
}

async function readFromBlob(): Promise<LeaderboardData | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const meta = await head(BLOB_PATHNAME, {
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
    const res = await fetch(meta.url);
    if (!res.ok) return null;
    return normalizeData(await res.json());
  } catch {
    return null;
  }
}

async function writeToBlob(data: LeaderboardData): Promise<void> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error("BLOB_READ_WRITE_TOKEN manquant — requis pour sauvegarder sur Vercel");
  }
  await put(BLOB_PATHNAME, JSON.stringify(data, null, 2), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    token: process.env.BLOB_READ_WRITE_TOKEN,
    contentType: "application/json",
  });
}

async function readFromFile(): Promise<LeaderboardData> {
  try {
    const raw = await readFile(LOCAL_PATH, "utf-8");
    return normalizeData(JSON.parse(raw));
  } catch {
    return defaultData();
  }
}

async function writeToFile(data: LeaderboardData): Promise<void> {
  await mkdir(path.dirname(LOCAL_PATH), { recursive: true });
  await writeFile(LOCAL_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getLeaderboardData(): Promise<LeaderboardData> {
  const fromBlob = await readFromBlob();
  if (fromBlob) return fromBlob;
  return readFromFile();
}

export async function saveLeaderboardData(data: LeaderboardData): Promise<LeaderboardData> {
  const toSave: LeaderboardData = {
    ...normalizeData(data),
    lastUpdated: new Date().toISOString(),
  };

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    await writeToBlob(toSave);
  } else {
    await writeToFile(toSave);
  }

  return toSave;
}

export function buildEmptyGrid(): LeaderboardData {
  return defaultData();
}

export type { GameId, AwardId, PlayerName };
