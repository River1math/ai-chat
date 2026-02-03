import { create } from "zustand";
import { persist } from "zustand/middleware";

type SettingsState = {
  apiKey: string;
  model: string;
  setApiKey: (v: string) => void;
  setModel: (v: string) => void;
  clear: () => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      apiKey: "",
      model: "gemini-2.0-flash",
      setApiKey: (v) => set({ apiKey: v }),
      setModel: (v) => set({ model: v }),
      clear: () => set({ apiKey: "", model: "gemini-2.0-flash" }),
    }),
    { name: "ai-chat-local:settings" }
  )
);
