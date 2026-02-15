import type { Conversation, Message } from "./types";

export default function ChatPanel({
  conversation,
  messages,
}: {
  conversation?: Conversation;
  messages: Message[];
}) {
  if (!conversation) {
    return (
      <section className="flex-1 bg-slate-50">
        <div className="h-full grid place-items-center">
          <div className="text-center max-w-xl px-6">
            <div className="text-slate-900 font-semibold text-lg">
              Conecta tus canales para recibir y responder mensajes en un solo
              lugar
            </div>
            <div className="mt-2 text-slate-600 text-sm">
              WhatsApp, TikTok, Instagram, Facebook y correo.
            </div>

            <div className="mt-5 flex flex-wrap gap-2 justify-center">
              <button className="px-3 py-2 rounded border border-slate-200 bg-white text-sm hover:bg-slate-50">
                Conectar WhatsApp
              </button>
              <button className="px-3 py-2 rounded border border-slate-200 bg-white text-sm hover:bg-slate-50">
                Conectar TikTok
              </button>
              <button className="px-3 py-2 rounded border border-slate-200 bg-white text-sm hover:bg-slate-50">
                Conectar Instagram
              </button>
              <button className="px-3 py-2 rounded border border-slate-200 bg-white text-sm hover:bg-slate-50">
                Conectar Facebook
              </button>
              <button className="px-3 py-2 rounded border border-slate-200 bg-white text-sm hover:bg-slate-50">
                Ver todos los canales
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="flex-1 bg-slate-50 flex flex-col">
      <header className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between">
        <div className="min-w-0">
          <div className="font-medium text-slate-900 truncate">
            {conversation.title}
          </div>
          <div className="text-xs text-slate-500">
            Canal: {conversation.channel} • Estado: {conversation.status}
          </div>
        </div>
        <div className="text-slate-500 text-sm">•••</div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={[
              "max-w-[72%] rounded-lg px-3 py-2 text-sm leading-relaxed",
              m.direction === "out"
                ? "ml-auto bg-blue-600 text-white"
                : "bg-white border border-slate-200 text-slate-900",
            ].join(" ")}
          >
            {m.text}
          </div>
        ))}

        {messages.length === 0 && (
          <div className="text-sm text-slate-500">Sin mensajes aún.</div>
        )}
      </div>

      <footer className="bg-white border-t border-slate-200 p-3">
        <form className="flex items-center gap-2">
          <input
            className="h-10 flex-1 rounded-md border border-slate-200 px-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Escribe un mensaje..."
          />
          <button
            type="button"
            className="h-10 px-4 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
          >
            Enviar
          </button>
        </form>
      </footer>
    </section>
  );
}
