export class McpClient {
  async request(endpoint: string, payload?: any) {
    // Simulated MCP-style communication
    return {
      endpoint,
      payload,
      receivedAt: new Date()
    };
  }
}