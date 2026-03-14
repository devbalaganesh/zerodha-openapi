import { ProfileTool } from "../../tools/account/ProfileTool";
import { MarginsTool } from "../../tools/account/MarginsTool";
import { LtpTool } from "../../tools/market/LtpTool";
import { OrdersTool } from "../../tools/orders/OrdersTool";
import { TradesTool } from "../../tools/orders/TradesTool";

export class ToolRegistry {
  static resolve(intent: string) {
    switch (intent) {
      case "GET_PROFILE": return new ProfileTool();
      case "GET_MARGINS": return new MarginsTool();
      case "GET_LTP": return new LtpTool();
      case "GET_ORDERS": return new OrdersTool();
      case "GET_TRADES": return new TradesTool();
      default: return null;
    }
  }
}