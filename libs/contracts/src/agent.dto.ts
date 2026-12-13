export interface AskAgentRequest {
  prompt: string;
}

export interface AskAgentResponse {
  answer: string;
  stopReason: string;
  durationMs: number;
}
