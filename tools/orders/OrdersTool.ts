export class OrdersTool {
  async execute() {
    return [
      { orderId: "ORD001", symbol: "INFY", status: "COMPLETE" },
      { orderId: "ORD002", symbol: "TCS", status: "OPEN" }
    ];
  }
}