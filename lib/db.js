import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const DB_FILE = join(process.cwd(), 'data', 'db.json');

// Ensure data directory exists
function ensureDir() {
  const dir = join(process.cwd(), 'data');
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

// Read the full DB
function readDB() {
  ensureDir();
  try {
    const { readFileSync } = require('fs');
    const raw = readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return { portfolios: [] };
  }
}

// Write the full DB
function writeDB(data) {
  ensureDir();
  const { writeFileSync } = require('fs');
  writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export function getPortfolio(username) {
  const db = readDB();
  return db.portfolios.find(p => p.username === username) || null;
}

export function savePortfolio(username, data) {
  const db = readDB();
  const now = new Date().toISOString();
  const idx = db.portfolios.findIndex(p => p.username === username);

  if (idx >= 0) {
    db.portfolios[idx] = { username, data, created_at: db.portfolios[idx].created_at, updated_at: now };
  } else {
    db.portfolios.push({ username, data, created_at: now, updated_at: now });
  }

  writeDB(db);
  return { username, data };
}

export function getAllPortfolios() {
  const db = readDB();
  return db.portfolios
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 20)
    .map(({ username, created_at }) => ({ username, created_at }));
}
