export const AppConfig = {
  appName: "KiteAI MCP Server",
  version: "1.0.0",

  server: {
    port: 4000,
    env: "development"
  },

  mcp: {
    provider: "Zerodha Kite",
    mode: "read-only", // academic safety
    sessionTimeoutMinutes: 30
  },

  limits: {
    maxSymbolsPerRequest: 20,
    historicalMaxDays: 365
  }
};