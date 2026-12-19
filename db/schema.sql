-- Task Share Application(仮) - Cloudflare D1 Schema
-- Run locally:  npx wrangler d1 execute task-share-db --local --file=./db/schema.sql
-- Run remotely: npx wrangler d1 execute task-share-db --remote --file=./db/schema.sql

CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  tag TEXT NOT NULL,
  is_current_user INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS process_matrix (
  process_code TEXT PRIMARY KEY,
  process_name TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  official_rule TEXT NOT NULL,
  person_a_method TEXT NOT NULL,
  person_b_method TEXT NOT NULL,
  my_confirmed_rule TEXT NOT NULL,
  gap_point TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS workflow_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  process_code TEXT NOT NULL,
  base_tag TEXT NOT NULL,          -- '@A', '@B', '@ル', '@自'
  status TEXT NOT NULL,            -- 'confirmed' (✓確定ルール) | 'pending' (？未確定)
  fact TEXT NOT NULL,
  thought TEXT,
  helpful_count INTEGER NOT NULL DEFAULT 0,
  author_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (process_code) REFERENCES process_matrix(process_code),
  FOREIGN KEY (author_id) REFERENCES members(id)
);

CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id TEXT NOT NULL,
  work_date TEXT NOT NULL,         -- YYYY-MM-DD
  process_code TEXT NOT NULL,
  title TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (member_id) REFERENCES members(id)
);

CREATE TABLE IF NOT EXISTS checkins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id TEXT NOT NULL,
  work_date TEXT NOT NULL,         -- YYYY-MM-DD
  slot_label TEXT NOT NULL,        -- e.g. '14:30〜15:00'
  process_code TEXT NOT NULL,
  has_tacit_rule INTEGER NOT NULL DEFAULT 0,
  note TEXT,                       -- max 15 chars recommended
  status TEXT NOT NULL DEFAULT 'submitted', -- 'submitted' | 'alert' | 'locked'
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (member_id) REFERENCES members(id)
);

CREATE TABLE IF NOT EXISTS weekly_alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id TEXT NOT NULL,
  week_start TEXT NOT NULL,        -- YYYY-MM-DD (Monday)
  mon INTEGER NOT NULL DEFAULT 0,
  tue INTEGER NOT NULL DEFAULT 0,
  wed INTEGER NOT NULL DEFAULT 0,
  thu INTEGER NOT NULL DEFAULT 0,
  fri INTEGER NOT NULL DEFAULT 0,
  monthly_total INTEGER NOT NULL DEFAULT 0,
  tacit_count INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (member_id) REFERENCES members(id)
);

CREATE TABLE IF NOT EXISTS weekly_summaries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  week_start TEXT NOT NULL,
  author_id TEXT NOT NULL,
  summary TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
