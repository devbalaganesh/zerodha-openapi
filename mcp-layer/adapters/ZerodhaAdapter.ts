import { McpClient } from "../client/McpClient";

export class ZerodhaAdapter {
  private client = new McpClient();

  async fetch(resource: string, params?: any) {
    return this.client.request(resource, params);
  }
}