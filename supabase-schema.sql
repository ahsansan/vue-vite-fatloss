-- ============================================================
-- RAMADAN CUTTING PWA - Supabase Schema
-- Jalankan ini di Supabase SQL Editor
-- ============================================================

-- daily_logs: satu baris per device per hari
CREATE TABLE daily_logs (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id   TEXT        NOT NULL,
  log_date    DATE        NOT NULL DEFAULT CURRENT_DATE,
  checklist   JSONB       NOT NULL DEFAULT '{}',
  deviation   TEXT,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now(),
  CONSTRAINT daily_logs_device_date_unique UNIQUE (device_id, log_date)
);

-- cheat_meals: satu baris per cheat event
CREATE TABLE cheat_meals (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id   TEXT        NOT NULL,
  cheat_date  DATE        NOT NULL DEFAULT CURRENT_DATE,
  note        TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- program_meta: menyimpan tanggal mulai program
CREATE TABLE program_meta (
  device_id     TEXT        PRIMARY KEY,
  program_start DATE        NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- ── Auto-update updated_at ────────────────────────────────────
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_daily_logs_updated_at
  BEFORE UPDATE ON daily_logs
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ── Row Level Security ────────────────────────────────────────
ALTER TABLE daily_logs   ENABLE ROW LEVEL SECURITY;
ALTER TABLE cheat_meals  ENABLE ROW LEVEL SECURITY;
ALTER TABLE program_meta ENABLE ROW LEVEL SECURITY;

-- Helper function: baca device_id dari request header
CREATE OR REPLACE FUNCTION current_device_id()
RETURNS TEXT AS $$
  SELECT current_setting('request.headers', true)::json->>'x-device-id';
$$ LANGUAGE sql STABLE;

-- Policies untuk daily_logs
CREATE POLICY "own logs select"
  ON daily_logs FOR SELECT
  USING (device_id = current_device_id());

CREATE POLICY "own logs insert"
  ON daily_logs FOR INSERT
  WITH CHECK (device_id = current_device_id());

CREATE POLICY "own logs update"
  ON daily_logs FOR UPDATE
  USING (device_id = current_device_id())
  WITH CHECK (device_id = current_device_id());

-- Policies untuk cheat_meals
CREATE POLICY "own cheats select"
  ON cheat_meals FOR SELECT
  USING (device_id = current_device_id());

CREATE POLICY "own cheats insert"
  ON cheat_meals FOR INSERT
  WITH CHECK (device_id = current_device_id());

-- Policies untuk program_meta
CREATE POLICY "own meta select"
  ON program_meta FOR SELECT
  USING (device_id = current_device_id());

CREATE POLICY "own meta insert"
  ON program_meta FOR INSERT
  WITH CHECK (device_id = current_device_id());

CREATE POLICY "own meta update"
  ON program_meta FOR UPDATE
  USING (device_id = current_device_id())
  WITH CHECK (device_id = current_device_id());
