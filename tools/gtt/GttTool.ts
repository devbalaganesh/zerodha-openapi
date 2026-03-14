

export interface GttOrder {
  gttId: string;
  symbol: string;
  triggerType: "SINGLE" | "OCO";
  triggerValues: number[];
  lastPrice: number;
  status: "ACTIVE" | "TRIGGERED" | "CANCELLED";
  createdAt: string;
}

export class GttTool {

  /**
   * Fetch all active GTT orders
   */
  async getAll(): Promise<GttOrder[]> {
    return [
      {
        gttId: "GTT1001",
        symbol: "RELIANCE",
        triggerType: "SINGLE",
        triggerValues: [2500],
        lastPrice: 2522,
        status: "ACTIVE",
        createdAt: new Date().toISOString()
      },
      {
        gttId: "GTT1002",
        symbol: "TCS",
        triggerType: "OCO",
        triggerValues: [3400, 3600],
        lastPrice: 3578,
        status: "ACTIVE",
        createdAt: new Date().toISOString()
      }
    ];
  }

 
  async getById(gttId: string): Promise<GttOrder | null> {
    const all = await this.getAll();
    return all.find(g => g.gttId === gttId) || null;
  }

  /**
   * Create a new GTT order (simulated / disabled in demo)
   */
  async create(payload: {
    symbol: string;
    triggerType: "SINGLE" | "OCO";
    triggerValues: number[];
  }) {
    return {
      message: "GTT creation simulated",
      note: "Order placement is disabled in academic mode",
      data: {
        gttId: "GTT_SIM_001",
        symbol: payload.symbol,
        triggerType: payload.triggerType,
        triggerValues: payload.triggerValues,
        status: "ACTIVE"
      }
    };
  }

  /**
   * Modify an existing GTT order (simulated)
   */
  async modify(gttId: string, triggerValues: number[]) {
    return {
      message: "GTT modification simulated",
      gttId,
      updatedTriggers: triggerValues
    };
  }

  /**
   * Delete / Cancel a GTT order (simulated)
   */
  async delete(gttId: string) {
    return {
      message: "GTT cancelled successfully (simulated)",
      gttId,
      status: "CANCELLED"
    };
  }

  /**
   * Default MCP execution entry
   * Used by ToolRegistry → CommandRouter
   */
  async execute(payload?: any) {
    if (!payload || !payload.action) {
      return this.getAll();
    }

    switch (payload.action) {
      case "GET_BY_ID":
        return this.getById(payload.gttId);

      case "CREATE":
        return this.create(payload);

      case "MODIFY":
        return this.modify(payload.gttId, payload.triggerValues);

      case "DELETE":
        return this.delete(payload.gttId);

      default:
        return { error: "Unsupported GTT action" };
    }
  }
}