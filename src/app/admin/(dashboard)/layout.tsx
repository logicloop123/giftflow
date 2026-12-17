import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/shell";
import { ADMIN_COOKIE, verifySession } from "@/lib/admin-auth";
import { AdminStoreProvider } from "@/lib/admin-store";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Defence in depth: the Proxy already guards /admin, but verify again on the server.
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!(await verifySession(token))) redirect("/admin/login");

  return (
    <AdminStoreProvider>
      <AdminShell>{children}</AdminShell>
    </AdminStoreProvider>
  );
}
