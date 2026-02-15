import type { ReactNode } from "react";
//import AppShell from "@/components/lopi/AppShell";
import AppShell from "@/src/components/lopi/AppShell";

export default function AppLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
