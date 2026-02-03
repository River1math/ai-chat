export default function Sidebar({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <aside className="w-72 border-r bg-yellow-300 flex flex-col">
      {/* Top */}
      <div className="p-4 border-b flex items-start justify-between gap-3">
        <div className="text-sm text-gray-500">AI Chat</div>
        <div className="text-lg font-semibold">Sessions</div>
      </div>

      <button
          className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
          onClick={onOpenSettings}
          type="button"
        >
          Settings
        </button>

      {/* New chat */}
      <div className="p-4">
        <button
          type="button"
          className="w-full rounded-lg border px-3 py-2 text-sm hover:bg-gray-50 active:bg-gray-100"
          onClick={() => {
            // Day 4: create new session (save to IndexedDB)
            alert("Day 4: New session will be created and saved locally.");
          }}
        >
          + New chat
        </button>
      </div>

      {/* Session list (mock now) */}
      <div className="px-2 pb-2 overflow-auto">
        <SessionItem title="Mock Session A" active />
        <SessionItem title="Mock Session B" />
        <SessionItem title="Mock Session C" />
      </div>

      {/* Bottom */}
      <div className="mt-auto p-4 border-t text-xs text-gray-500">
        Local-first: sessions will be stored in IndexedDB (Day 4).
      </div>
    </aside>
  );
}

function SessionItem({ title, active }: { title: string; active?: boolean }) {
  return (
    <button
      type="button"
      className={[
        "w-full text-left rounded-lg px-3 py-2 text-sm mb-1 border",
        active ? "bg-gray-100" : "bg-white hover:bg-gray-50",
      ].join(" ")}
      onClick={() => {
        // Day 4: load session messages
      }}
    >
      <div className="font-medium truncate">{title}</div>
      <div className="text-xs text-gray-500 truncate">
        Click to open (mock)
      </div>
    </button>
  );
}
