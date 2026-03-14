export class QuotesTools {

  static async getLTP(symbol: string) {
    return {
      symbol,
      ltp: Math.round(1000 + Math.random() * 2000),
      timestamp: new Date().toISOString()
    };
  }

  static async getQuotes(symbol: string) {
    return {
      symbol,
      open: 2500,
      high: 2550,
      low: 2480,
      close: 2522,
      volume: 345678,
      depth: {
        buy: [{ price: 2521, quantity: 50 }],
        sell: [{ price: 2523, quantity: 40 }]
      }
    };
  }

  static async getOHLC(symbol: string) {
    return {
      symbol,
      ohlc: {
        open: 2490,
        high: 2555,
        low: 2475,
        close: 2522
      }
    };
  }
}