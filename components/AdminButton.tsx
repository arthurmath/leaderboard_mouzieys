import Link from "next/link";

export function AdminButton() {
  return (
    <Link
      href="/admin"
      className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white/50 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/20 hover:text-white hover:border-white/20"
    >
      ⚙️ Admin
    </Link>
  );
}
