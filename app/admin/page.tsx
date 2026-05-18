import Link from "next/link";
import { AdminClientShell } from "./admin-client-shell";

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(45,212,191,0.14),_transparent_24%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-4 py-6 text-white sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-medium text-slate-300 hover:text-white">
            ← Back to home
          </Link>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
            Admin dashboard
          </span>
        </div>
        <AdminClientShell />
      </div>
    </main>
  );
}
