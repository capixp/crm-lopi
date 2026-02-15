import Link from "next/link";

function navItem(active?: boolean) {
  return [
    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium",
    active ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-50",
  ].join(" ");
}

function sectionTitle(label: string) {
  return (
    <div className="px-3 pt-4 pb-2 text-[11px] uppercase tracking-wide text-slate-400">
      {label}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-[260px] border-r border-slate-200 bg-white flex flex-col">
      <div className="h-14 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-blue-600 text-white grid place-items-center font-bold">
            L
          </div>
          <div className="font-semibold text-slate-900">Lopi</div>
        </div>
        <div className="text-slate-400">⎘</div>
      </div>

      <nav className="px-3 pb-3">
        {sectionTitle("Workspace")}
        <Link className={navItem(false)} href="/dashboard">
          📊 Dashboard
        </Link>
        <Link className={navItem(true)} href="/inbox">
          💬 Comunicaciones
        </Link>
        <div className="pl-3 mt-1 space-y-1">
          <Link className={navItem(true)} href="/inbox">
            Inbox de chat
          </Link>
          <Link className={navItem(false)} href="/inbox-email">
            Inbox de correo
          </Link>
          <Link className={navItem(false)} href="/team-chats">
            Chats de equipo
          </Link>
        </div>

        {sectionTitle("CRM")}
        <Link className={navItem(false)} href="/pipelines">
          📌 Pipelines
        </Link>
        <Link className={navItem(false)} href="/contacts">
          👤 Contactos
        </Link>
        <Link className={navItem(false)} href="/companies">
          🏢 Empresas
        </Link>
        <Link className={navItem(false)} href="/tasks">
          ✅ Tareas
        </Link>

        {sectionTitle("System")}
        <Link className={navItem(false)} href="/integrations">
          🔌 Integraciones
        </Link>
        <Link className={navItem(false)} href="/settings">
          ⚙️ Ajustes
        </Link>
      </nav>

      <div className="mt-auto p-3">
        <div className="border border-slate-200 rounded-lg p-3 text-xs text-slate-600">
          <div className="font-medium text-slate-900">Wagner</div>
          <div>@warnerxp</div>
        </div>
      </div>
    </aside>
  );
}
