import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await currentAdmin();
  if (!user) redirect("/admin-login");
  return (
    <>
      <header className="admin-topbar">
        <strong>PW-Surge Owner Console</strong>
        <span>{user.email}</span>
      </header>
      {children}
    </>
  );
}
