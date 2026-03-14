export class TradesTool {
  async execute() {
    return [
      { tradeId: "TRD1001", symbol: "INFY", qty: 10, price: 1450 },
      { tradeId: "TRD1002", symbol: "RELIANCE", qty: 5, price: 2520 }
    ];
  }
}