-- 1. ENUMS
CREATE TYPE medication_enum AS ENUM ('MOUNJARO', 'OZEMPIC', 'WEGOVY', 'SAXENDA', 'MANIPULATED');
CREATE TYPE body_site_enum AS ENUM (
  'ABDOMEN_UPPER_LEFT', 'ABDOMEN_UPPER_RIGHT', 
  'ABDOMEN_LOWER_LEFT', 'ABDOMEN_LOWER_RIGHT',
  'THIGH_LEFT', 'THIGH_RIGHT',
  'ARM_LEFT', 'ARM_RIGHT'
);
CREATE TYPE bowel_status_enum AS ENUM ('NORMAL', 'CONSTIPATED', 'LOOSE');

-- 2. USER PROFILES TABLE
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name VARCHAR(100),
  gender VARCHAR(20),
  birth_date DATE,
  height_cm INT NOT NULL,
  current_weight_kg DECIMAL(5,2) NOT NULL,
  target_weight_kg DECIMAL(5,2) NOT NULL,
  current_medication medication_enum NOT NULL DEFAULT 'MOUNJARO',
  current_dose_mg DECIMAL(4,2) NOT NULL,
  injection_interval_days INT DEFAULT 7,
  daily_protein_target_g INT NOT NULL DEFAULT 90,
  daily_water_target_ml INT NOT NULL DEFAULT 2500,
  is_premium BOOLEAN DEFAULT FALSE,
  trial_ends_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '7 days'),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. INJECTIONS HISTORY TABLE
CREATE TABLE injections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  applied_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  medication medication_enum NOT NULL,
  dose_mg DECIMAL(4,2) NOT NULL,
  body_site body_site_enum NOT NULL,
  pain_level INT CHECK (pain_level BETWEEN 1 AND 5),
  has_bruise BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_injections_user_applied ON injections (user_id, applied_at DESC);

-- 4. DAILY LOGS & NUTRITION TABLE
CREATE TABLE daily_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  log_date DATE NOT NULL DEFAULT CURRENT_DATE,
  nausea_level INT CHECK (nausea_level BETWEEN 1 AND 5) DEFAULT 1,
  energy_level INT CHECK (energy_level BETWEEN 1 AND 5) DEFAULT 5,
  bowel_status bowel_status_enum DEFAULT 'NORMAL',
  protein_consumed_g INT DEFAULT 0 CHECK (protein_consumed_g >= 0),
  water_consumed_ml INT DEFAULT 0 CHECK (water_consumed_ml >= 0),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT unique_user_daily_log UNIQUE (user_id, log_date)
);

-- 5. ROW LEVEL SECURITY (RLS)
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE injections ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Own Profile Access" ON user_profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Own Injections Access" ON injections FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Own Logs Access" ON daily_logs FOR ALL USING (auth.uid() = user_id);
