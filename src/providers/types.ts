export type ChatMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
};

export interface ChatProvider {
  sendMessage(input: {
    messages: ChatMessage[];
  }): Promise<{
    message: ChatMessage;
  }>;
}
