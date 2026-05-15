import { useMemo, useState } from "react";
import { chatProvider } from "../providers";
import type { ChatMessage } from "../providers/types";

export default function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content:
        "Hi! This is a mock-backed chat (Day 2). Day 3 we will add streaming, Day 4 we will add IndexedDB sessions.",
    },
  ]);

  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSend = useMemo(
    () => !isSending && text.trim().length > 0,
    [isSending, text]
  );

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();  //阻止textarea的默认换行行为
      if (!canSend) return; //复用之前的发送条件判断
      void handleSend();
    }
  };

  async function handleSend() {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setError(null);

    // 1) 先把用户消息加入 UI
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    };

    // 这一步很关键：先“乐观更新 UI”
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setText("");
    setIsSending(true);

    try {
      // 2) 调用 Provider（现在是 mockProvider）
      const result = await chatProvider.sendMessage({
        messages: nextMessages,
      });

      // 3) 把 assistant 回复加入 UI
      setMessages((prev) => [...prev, result.message]);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Request failed";
      setError(msg);
    } finally {
      setIsSending(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSend) return;
    void handleSend();
  }

  return (
    <main className="flex-1 flex flex-col bg-gray-50">
      {/* 顶部栏 */}
      <div className="h-14 border-b bg-white px-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-500">Current</div>
          <div className="text-base font-semibold">Mock Session A</div>
        </div>
        <div className="text-xs text-gray-500">
          Day 2: Provider • Day 3: Streaming • Day 4: IndexedDB
        </div>
      </div>

      {/* 消息区 */}
      <div className="flex-1 overflow-auto p-6 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
          >
            <div className="max-w-[720px]">
              <div className="text-xs text-gray-500 mb-1">{m.role}</div>
              <div
                className="rounded-2xl border px-4 py-3 text-sm leading-6 bg-white"
                style={{ whiteSpace: "pre-wrap" }}
              >
                {m.content}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 输入区 */}
      <div className="border-t bg-white p-4">
        <form onSubmit={onSubmit} className="flex items-start gap-2">
          <textarea
            className="flex-1 min-h-[44px] max-h-40 resize-none rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-200"
            placeholder="Type your message..."
            value={text}
            onKeyDown={handleKeyDown}
            onChange={(e) => setText(e.target.value)}
            disabled={isSending}
          />

          <button
            type="submit"
            disabled={!canSend}
            className="h-[44px] rounded-xl border px-4 text-sm bg-orange-200"
          >
            {isSending ? "Sending..." : "Send"}
          </button>
        </form>

        {error && <div className="mt-2 text-xs text-red-600">{error}</div>}
      </div>
    </main>
  );
}
