import Sidebar from "@/src/components/lopi/Sidebar";
import InboxList from "@/src/components/lopi/InboxList";
import ChatPanel from "@/src/components/lopi/ChatPanel";
import { mockConversations, mockMessages } from "@/src/components/lopi/mock";

export default async function InboxPage({
  searchParams,
}: {
  searchParams: Promise<{ c?: string; q?: string }>;
}) {
  const { c, q } = await searchParams;

  const query = (q ?? "").trim().toLowerCase();

  const filtered = query
    ? mockConversations.filter((x) =>
        [x.title, x.lastMessage ?? ""].some((v) =>
          v.toLowerCase().includes(query),
        ),
      )
    : mockConversations;

  const activeId = c ?? filtered[0]?.id; // si no hay seleccionado, abre el primero
  const conversation = filtered.find((x) => x.id === activeId);
  const messages = conversation
    ? mockMessages.filter((m) => m.conversationId === conversation.id)
    : [];

  return (
    <div className="h-screen flex">
      <Sidebar />
      <InboxList conversations={filtered} activeId={activeId} q={q} />
      <ChatPanel conversation={conversation} messages={messages} />
    </div>
  );
}
