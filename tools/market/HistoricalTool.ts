export class HistoricalTools {

  static async getHistoricalData(
    symbol: string,
    interval: string
  ) {
    const candles = [];

    for (let i = 0; i < 10; i++) {
      candles.push({
        time: new Date(Date.now() - i * 86400000).toISOString(),
        open: 2400 + i * 5,
        high: 2450 + i * 5,
        low: 2380 + i * 5,
        close: 2420 + i * 5,
        volume: 100000 + i * 1000
      });
    }

    return {
      symbol,
      interval,
      candles
    };
  }
}