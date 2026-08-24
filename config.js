/**
 * NyayaRAG Configuration Loader
 * For vanilla HTML/JS projects (no build tool)
 * 
 * Loads defaults. Optional config.local.js can override these values.
 */

// Default configuration (fallbacks)
const CONFIG = {
  supabase: {
    url: 'YOUR_SUPABASE_URL',
    anonKey: 'YOUR_SUPABASE_ANON_KEY',
  },
  groq: {
    apiKey: 'YOUR_GROQ_API_KEY',
    model: 'groq/compound',
  },
  app: {
    env: 'development',
    isDev: true,
  },
};

// Note: Not frozen, so config.local.js can override values
