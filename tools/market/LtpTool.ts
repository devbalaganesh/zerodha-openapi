export class LtpTool {
  async execute(payload: { symbol: string }) {
    return {
      symbol: payload.symbol,
      ltp: Math.floor(Math.random() * 2000) + 500
    };
  }
}