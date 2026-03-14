export interface SessionContext {
  sessionId: string;
  userId: string;
  broker: string;
  permissions: string[];
  createdAt: Date;
}