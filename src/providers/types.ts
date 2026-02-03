export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export interface ChatProvider {
  sendMessage(input: {
    messages: ChatMessage[];
  }): Promise<{
    message: ChatMessage;
  }>;
}
