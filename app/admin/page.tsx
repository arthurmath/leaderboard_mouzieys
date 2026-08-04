import { isAdminAuthenticated } from "@/lib/auth";
import { getLeaderboardData } from "@/lib/storage";
import { AdminLogin } from "@/components/AdminLogin";
import { AdminTable } from "@/components/AdminTable";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const data = await getLeaderboardData();

  return (
    <main className="relative min-h-screen bg-olympic">
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:py-12">
        {authenticated ? <AdminTable initialData={data} /> : <AdminLogin />}
      </div>
    </main>
  );
}
