import { useSettingsStore } from "../store/settings";

export default function SettingsDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const apiKey = useSettingsStore((s) => s.apiKey);
  const model = useSettingsStore((s) => s.model);
  const setApiKey = useSettingsStore((s) => s.setApiKey);
  const setModel = useSettingsStore((s) => s.setModel);
  const clear = useSettingsStore((s) => s.clear);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* overlay */}
      <button
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-label="Close settings"
      />

      {/* panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl border-l">
        <div className="p-4 border-b flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Settings</div>
            <div className="text-lg font-semibold">API & Model</div>
          </div>
          <button
            className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="p-4 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">DeepSeek API Key</label>
            <input
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-200"
              placeholder="sk-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <p className="mt-2 text-xs text-gray-500">
              Tip: 项目公开部署时为了安全不把 Key 放前端。:contentReference[oaicite:2][index=2] 
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Model</label>
            <input
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-200"
              value={model}
              onChange={(e) => setModel(e.target.value)}
            />
            <p className="mt-2 text-xs text-gray-500">
              e.g：deepseek-chat / deepseek-coder（以官方 models 列表为准）。:contentReference[oaicite:3][index=3]
            </p>
          </div>

          <div className="flex gap-2">
            <button
              className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
              onClick={() => {
                clear();
              }}
              type="button"
            >
              Reset
            </button>

            <button
              className="ml-auto rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
              onClick={onClose}
              type="button"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
