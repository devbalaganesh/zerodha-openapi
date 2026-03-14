export class ProfileTools {

  static async getProfile() {
    return {
      user_id: "AB1234",
      user_name: "Demo User",
      email: "demo@kite.ai",
      broker: "Zerodha",
      products: ["CNC", "MIS", "NRML"],
      exchanges: ["NSE", "BSE"],
      account_type: "Individual"
    };
  }

  static async getMargins() {
    return {
      available: {
        cash: 250000,
        collateral: 50000
      },
      utilised: {
        debits: 42000,
        exposure: 18000
      }
    };
  }

  static async getHoldings() {
    return [
      {
        symbol: "RELIANCE",
        quantity: 2,
        avg_price: 2450.5,
        ltp: 2522.0,
        pnl: 143
      },
      {
        symbol: "TCS",
        quantity: 1,
        avg_price: 3450,
        ltp: 3578,
        pnl: 128
      }
    ];
  }

  static async getPositions() {
    return {
      day: [],
      net: []
    };
  }
}