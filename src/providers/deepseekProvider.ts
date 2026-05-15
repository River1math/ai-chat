import type { ChatProvider, ChatMessage } from "./types";
import {useSettingsStore} from "../store/settings";


export const deepseekProvider: ChatProvider = {
    async sendMessage({ messages}) {
        const {apiKey, model}= useSettingsStore.getState();

        if(!apiKey) {
            throw new Error("Please input API key in settings.");
        }

        const res = await fetch("https://api.deepseek.com/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: model || "deepseek-v4-flash",
                messages: messages.map((m) => ({
                    role: m.role,
                    content: m.content,
                })),
                stream: false,
            }),
        });

        if (!res.ok) {
            const errText = await res.text();
            throw new Error(`DeepSeek API ${res.status}: ${errText}`);
        }

        const data = await res.json();
        const content: string = data?.choices?.[0]?.message?.content ?? "";

        const reply: ChatMessage = {
            id: crypto.randomUUID(),
            role: "assistant",
            content,
        };
        return { message: reply };
    },
};