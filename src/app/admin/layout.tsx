import {
  BoxesIcon,
  GaugeIcon,
  Layers3Icon,
  PackageIcon,
  PercentIcon,
} from "lucide-react";
import Link from "next/link";

import { requireAdmin } from "@/server/admin-auth";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: GaugeIcon },
  { href: "/admin/products", label: "Produtos", icon: PackageIcon },
  { href: "/admin/categories", label: "Categorias", icon: Layers3Icon },
  { href: "/admin/promotions", label: "Promocoes", icon: PercentIcon },
  { href: "/admin/stock", label: "Estoque", icon: BoxesIcon },
];

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <main className="min-h-screen bg-[#f6f6f4] text-[#111111]">
      <div className="mx-auto grid max-w-[1440px] gap-0 md:grid-cols-[260px_1fr]">
        <aside className="border-b border-black/10 bg-white p-5 md:min-h-screen md:border-r md:border-b-0">
          <Link href="/" className="text-xl font-black tracking-normal">
            BEWEAR Admin
          </Link>
          <p className="mt-2 text-xs font-medium text-black/55">
            {session.user.email}
          </p>

          <nav className="mt-8 grid gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-black/70 transition-colors hover:bg-[#edebe9] hover:text-black"
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0 px-5 py-6 md:px-8 md:py-8">
          {children}
        </section>
      </div>
    </main>
  );
}
