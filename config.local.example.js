/**
 * NyayaRAG Local Configuration
 * 
 * SETUP:
 * 1. Copy this file as config.local.js
 * 2. Replace placeholder values with your actual API keys
 * 3. This file is ignored by Git (.gitignore)
 */

// Override CONFIG with your actual credentials
const CONFIG = {
  supabase: {
    url: 'YOUR_SUPABASE_URL',  // Replace with your actual Supabase URL
    anonKey: 'YOUR_SUPABASE_ANON_KEY',  // Replace with actual anon key
  },
  groq: {
    apiKey: 'YOUR_GROQ_API_KEY',  // Replace with your Groq API key from https://console.groq.com/keys
    model: 'groq/compound',
  },
  app: {
    env: 'development',
    isDev: true,
  },
};

Object.freeze(CONFIG);
Object.freeze(CONFIG.supabase);
Object.freeze(CONFIG.groq);
Object.freeze(CONFIG.app);
