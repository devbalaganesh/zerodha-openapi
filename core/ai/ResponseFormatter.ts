export class ResponseFormatter {
  static format(intent: string, data: any) {
    return {
      intent,
      timestamp: new Date().toISOString(),
      result: data,
      status: "SUCCESS"
    };
  }
}