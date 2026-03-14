export class IntentResolver {
  static resolve(prompt: string): string {
    const q = prompt.toLowerCase();

    if (q.includes("profile")) return "GET_PROFILE";
    if (q.includes("margin")) return "GET_MARGINS";
    if (q.includes("holding")) return "GET_HOLDINGS";
    if (q.includes("position")) return "GET_POSITIONS";
    if (q.includes("ltp")) return "GET_LTP";
    if (q.includes("quote")) return "GET_QUOTES";
    if (q.includes("order")) return "GET_ORDERS";
    if (q.includes("trade")) return "GET_TRADES";

    return "UNKNOWN";
  }
}