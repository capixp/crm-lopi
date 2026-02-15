import type { Conversation } from "./types";

function channelEmoji(channel: Conversation["channel"]) {
  const map: Record<string, string> = {
    whatsapp: "🟢",
    instagram: "🟣",
    tiktok: "⚫️",
    facebook: "🔵",
    email: "✉️",
  };
  return map[channel] ?? "💬";
}

function statusPill(status: Conversation["status"]) {
  const base = "text-[11px] px-2 py-0.5 rounded-full border";
  if (status === "open")
    return `${base} border-emerald-200 bg-emerald-50 text-emerald-700`;
  if (status === "pending")
    return `${base} border-amber-200 bg-amber-50 text-amber-700`;
  return `${base} border-slate-200 bg-slate-50 text-slate-600`;
}

export default function InboxList({
  conversations,
  activeId,
  q,
}: {
  conversations: Conversation[];
  activeId?: string;
  q?: string;
}) {
  return (
    <section className="w-[360px] border-r border-slate-200 bg-white flex flex-col">
      <div className="h-14 px-4 flex items-center gap-3">
        <input
          name="q"
          defaultValue={q ?? ""}
          placeholder="Buscar..."
          className="h-9 w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div className="px-4 pb-2 text-xs text-slate-500 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 bg-lime-100 text-lime-800 px-2 py-1 rounded">
          Chats abiertos
        </span>
        <span>Total: {conversations.length}</span>
      </div>

      <div className="overflow-y-auto flex-1">
        {conversations.map((c) => {
          const isActive = c.id === activeId;
          return (
            <a
              key={c.id}
              href={`/inbox?c=${c.id}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              className={[
                "block px-4 py-3 border-b border-slate-100",
                isActive ? "bg-slate-50" : "hover:bg-slate-50",
              ].join(" ")}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{channelEmoji(c.channel)}</div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <div className="font-medium text-slate-900 truncate">
                      {c.title}
                    </div>
                    <span className={statusPill(c.status)}>{c.status}</span>

                    {c.unreadCount ? (
                      <span className="ml-auto text-xs bg-blue-600 text-white rounded-full px-2 py-0.5">
                        {c.unreadCount}
                      </span>
                    ) : null}
                  </div>

                  <div className="text-sm text-slate-600 truncate">
                    {c.lastMessage ?? "—"}
                  </div>
                </div>
              </div>
            </a>
          );
        })}

        {conversations.length === 0 && (
          <div className="p-6 text-sm text-slate-500">
            No se encontraron conversaciones.
          </div>
        )}
      </div>
    </section>
  );
}
