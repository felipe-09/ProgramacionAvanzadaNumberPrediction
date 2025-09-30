import fs from "fs/promises";
import path from "path";

export type HistoryItem = {
  id: string;
  label: string;
  confidence: number | null;
  imageName: string | null;
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "history.json");

async function ensureFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.access(FILE);
  } catch {
    await fs.writeFile(FILE, "[]", "utf-8");
  }
}

export async function getHistory(): Promise<HistoryItem[]> {
  await ensureFile();
  const raw = await fs.readFile(FILE, "utf-8");
  try {
    return JSON.parse(raw) as HistoryItem[];
  } catch {
    return [];
  }
}

export async function addHistory(item: HistoryItem): Promise<void> {
  const list = await getHistory();
  list.unshift(item);
  await fs.writeFile(FILE, JSON.stringify(list, null, 2), "utf-8");
}