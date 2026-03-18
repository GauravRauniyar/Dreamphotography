"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Images, 
  Plus, 
  TrendingUp, 
  Camera,
  Layers,
  ArrowUpRight
} from "lucide-react";
import { motion } from "framer-motion";
import { 
  getPortfolioItems, 
  getCategoryStats, 
  CATEGORIES,
  type PortfolioItem 
} from "@/lib/portfolioStore";

export default function AdminDashboard() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [stats, setStats] = useState<Record<string, number>>({});

  useEffect(() => {
    setItems(getPortfolioItems());
    setStats(getCategoryStats());
  }, []);

  const totalPhotos = items.length;
  const categoriesUsed = Object.values(stats).filter((v) => v > 0).length;
  const recentPhotos = items.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-white mb-1">Dashboard</h1>
          <p className="font-sans text-sm text-brand-secondary/50">
            Welcome back. Manage your portfolio from here.
          </p>
        </div>
        <Link
          href="/admin/portfolio/add"
          className="flex items-center gap-2 px-5 py-2.5 bg-brand-accent text-brand-bg font-sans text-sm font-medium uppercase tracking-wider rounded-lg hover:bg-brand-cta-hover transition-colors duration-200"
        >
          <Plus className="w-4 h-4" />
          Add Photo
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { 
            label: "Total Photos", 
            value: totalPhotos, 
            icon: Images, 
            color: "from-brand-accent/20 to-brand-accent/5",
            iconColor: "text-brand-accent",
            borderColor: "border-brand-accent/15"
          },
          { 
            label: "Categories Used", 
            value: categoriesUsed, 
            icon: Layers, 
            color: "from-emerald-500/20 to-emerald-500/5",
            iconColor: "text-emerald-400",
            borderColor: "border-emerald-500/15"
          },
          { 
            label: "Total Categories", 
            value: CATEGORIES.length, 
            icon: Camera, 
            color: "from-violet-500/20 to-violet-500/5",
            iconColor: "text-violet-400",
            borderColor: "border-violet-500/15"
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`relative overflow-hidden rounded-xl border ${stat.borderColor} bg-gradient-to-br ${stat.color} p-6`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-sans text-xs uppercase tracking-wider text-brand-secondary/50 mb-2">
                  {stat.label}
                </p>
                <p className="font-serif text-4xl text-white font-bold">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center ${stat.iconColor}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <span className="text-xs text-emerald-400 font-sans">Active</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Category Breakdown & Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="rounded-xl border border-brand-accent/10 bg-[#141010] p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl text-white">Category Breakdown</h2>
            <Link
              href="/admin/portfolio"
              className="text-xs text-brand-accent uppercase tracking-wider hover:text-brand-cta-hover transition-colors flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {CATEGORIES.map((cat) => {
              const count = stats[cat] || 0;
              const maxCount = Math.max(...Object.values(stats), 1);
              const percentage = (count / maxCount) * 100;

              return (
                <div key={cat} className="group">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-sans text-sm text-brand-secondary/70 group-hover:text-brand-secondary transition-colors">
                      {cat}
                    </span>
                    <span className="font-sans text-sm text-brand-accent font-medium">
                      {count}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-brand-accent to-brand-cta-hover rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Photos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="rounded-xl border border-brand-accent/10 bg-[#141010] p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl text-white">Recent Photos</h2>
            <Link
              href="/admin/portfolio/add"
              className="text-xs text-brand-accent uppercase tracking-wider hover:text-brand-cta-hover transition-colors flex items-center gap-1"
            >
              Add New <Plus className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentPhotos.length > 0 ? (
              recentPhotos.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-sans text-sm text-brand-secondary truncate">
                      {item.title}
                    </p>
                    <p className="font-sans text-xs text-brand-secondary/40">
                      {item.category}
                    </p>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-brand-accent/60 bg-brand-accent/10 px-2 py-1 rounded font-sans">
                    {item.category}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Images className="w-8 h-8 text-brand-secondary/20 mx-auto mb-3" />
                <p className="text-sm text-brand-secondary/40">No photos yet</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="rounded-xl border border-brand-accent/10 bg-[#141010] p-6"
      >
        <h2 className="font-serif text-xl text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/portfolio/add"
            className="flex items-center gap-3 p-4 rounded-lg border border-dashed border-brand-accent/20 hover:border-brand-accent/50 hover:bg-brand-accent/5 transition-all duration-200 group"
          >
            <Plus className="w-5 h-5 text-brand-accent" />
            <div>
              <p className="font-sans text-sm text-brand-secondary group-hover:text-white transition-colors">Upload New Photo</p>
              <p className="font-sans text-xs text-brand-secondary/40">Add to portfolio</p>
            </div>
          </Link>
          <Link
            href="/admin/portfolio"
            className="flex items-center gap-3 p-4 rounded-lg border border-dashed border-emerald-500/20 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all duration-200 group"
          >
            <Images className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="font-sans text-sm text-brand-secondary group-hover:text-white transition-colors">Manage Gallery</p>
              <p className="font-sans text-xs text-brand-secondary/40">Edit or remove photos</p>
            </div>
          </Link>
          <Link
            href="/portfolio"
            className="flex items-center gap-3 p-4 rounded-lg border border-dashed border-violet-500/20 hover:border-violet-500/50 hover:bg-violet-500/5 transition-all duration-200 group"
          >
            <ArrowUpRight className="w-5 h-5 text-violet-400" />
            <div>
              <p className="font-sans text-sm text-brand-secondary group-hover:text-white transition-colors">View Live Portfolio</p>
              <p className="font-sans text-xs text-brand-secondary/40">See public page</p>
            </div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
