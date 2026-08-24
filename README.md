# NyayaRAG v2.0 — Setup Guide

## 🔑 Required Keys

### 1. Groq API Key
1. Sign up at https://console.groq.com
2. Go to **API Keys** → Create new key (starts with `gsk_...`)
3. Paste in `⚙️ Settings` inside the app, OR replace `YOUR_GROQ_API_KEY` in all 3 HTML files

### 2. Supabase Project
1. Create project at https://app.supabase.com
2. Go to **Settings → API** — copy:
   - `Project URL` → replace `YOUR_SUPABASE_URL`  
   - `anon public key` → replace `YOUR_SUPABASE_ANON_KEY`
3. Run this SQL in **SQL Editor**:

```sql
-- User profiles
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  full_name TEXT,
  email TEXT,
  role TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Query vault
CREATE TABLE queries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  query TEXT NOT NULL,
  response TEXT,
  statute TEXT,
  citations JSONB,
  rating INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE queries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own profile" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users see own queries" ON queries FOR ALL USING (auth.uid() = user_id);
```

## 🚀 Features

- **Real Groq streaming** — llama3-70b, mixtral-8x7b, gemma2 models
- **Supabase auth** — signup/login with email + password
- **Query vault** — saved locally + synced to Supabase
- **Multilingual** — English, Hindi, Tamil
- **Procedure flowcharts** — FIR, Arrest, Bail, POCSO
- **12 statute cards** — clickable quick queries
- **Model switcher** — cycle between 4 Groq models
- **Demo mode** — works without API keys configured

## 📁 Files
- `login.html` — Supabase auth login
- `signup.html` — Supabase auth signup  
- `index.html` — Main dashboard with Groq integration
