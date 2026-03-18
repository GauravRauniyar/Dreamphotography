"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Images, 
  Plus, 
  ArrowLeft,
  Camera
} from "lucide-react";

const sidebarLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/portfolio", label: "Manage Photos", icon: Images },
  { href: "/admin/portfolio/add", label: "Add Photo", icon: Plus },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#0D0A08]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#141010] border-r border-brand-accent/10 flex flex-col z-50">
        {/* Brand */}
        <div className="p-6 border-b border-brand-accent/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-accent/20 flex items-center justify-center">
              <Camera className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <h1 className="font-serif text-lg text-white leading-tight">Dream</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-brand-accent">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-sans text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-brand-accent/15 text-brand-accent border border-brand-accent/20"
                    : "text-brand-secondary/50 hover:text-brand-secondary hover:bg-white/5 border border-transparent"
                }`}
              >
                <link.icon className={`w-4 h-4 ${isActive ? "text-brand-accent" : ""}`} />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Back to Site */}
        <div className="p-4 border-t border-brand-accent/10">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg font-sans text-sm text-brand-secondary/40 hover:text-brand-accent hover:bg-brand-accent/5 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
