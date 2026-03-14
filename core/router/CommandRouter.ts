import { ToolRegistry } from "../../mcp-layer/registry/ToolRegistry";
import { ResponseFormatter } from "../ai/ResponseFormatter";

export class CommandRouter {
  static async handle(intent: string, payload?: any) {
    const tool = ToolRegistry.resolve(intent);

    if (!tool) {
      return {
        status: "ERROR",
        message: "No tool registered for this request"
      };
    }

    const result = await tool.execute(payload);
    return ResponseFormatter.format(intent, result);
  }
}