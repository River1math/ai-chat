import type { ChatProvider, ChatMessage } from "./types";

export const mockProvider: ChatProvider = {
  async sendMessage({ messages }) {
    const lastUserMessage = messages[messages.length - 1];

    // 模拟网络延迟（让 UI 有“发送中”的真实感觉）
    await new Promise((r) => setTimeout(r, 600));

    const reply: ChatMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: `🤖 Mock reply to: "${lastUserMessage?.content ?? ""}"

(Day 2: Provider abstraction ✔️
Day 3: Streaming UI
Day 4: IndexedDB sessions)`,
    };

    return { message: reply };
  },
};
