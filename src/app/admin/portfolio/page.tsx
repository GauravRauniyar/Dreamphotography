"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { 
  Plus,
  Trash2,
  Filter,
  Search,
  Grid3X3,
  List,
  X,
  AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  getPortfolioItems, 
  deletePortfolioItem,
  CATEGORIES,
  type PortfolioItem 
} from "@/lib/portfolioStore";

export default function ManagePortfolio() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const loadItems = useCallback(() => {
    const loaded = getPortfolioItems();
    setItems(loaded);
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeFilter === "All" || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDelete = async (id: string) => {
    // Find the item to get its image URL
    const item = items.find((i) => i.id === id);
    
    // Delete from localStorage
    deletePortfolioItem(id);
    
    // If it's an uploaded file, delete from server too
    if (item && item.imageUrl.startsWith("/uploads/")) {
      try {
        await fetch("/api/delete-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl: item.imageUrl }),
        });
      } catch {
        // Ignore server delete errors
      }
    }
    
    // Reload items from localStorage
    const updatedItems = getPortfolioItems();
    setItems(updatedItems);
    setDeleteConfirm(null);
    setSuccessMsg("Photo deleted successfully!");
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Success Toast */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-6 py-3 rounded-lg font-sans text-sm backdrop-blur-sm"
          >
            ✓ {successMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-white mb-1">Manage Photos</h1>
          <p className="font-sans text-sm text-brand-secondary/50">
            {filteredItems.length} of {items.length} photos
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

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary/30" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search photos..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/5 border border-brand-accent/10 text-brand-secondary font-sans text-sm placeholder:text-brand-secondary/30 focus:outline-none focus:border-brand-accent/30 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-secondary/30 hover:text-brand-secondary"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-brand-accent/10">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-md transition-colors ${
              viewMode === "grid" ? "bg-brand-accent/20 text-brand-accent" : "text-brand-secondary/40 hover:text-brand-secondary"
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-md transition-colors ${
              viewMode === "list" ? "bg-brand-accent/20 text-brand-accent" : "text-brand-secondary/40 hover:text-brand-secondary"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-4 h-4 text-brand-secondary/30 mr-1" />
        <button
          onClick={() => setActiveFilter("All")}
          className={`px-4 py-1.5 rounded-full font-sans text-xs uppercase tracking-wider transition-all duration-200 ${
            activeFilter === "All"
              ? "bg-brand-accent/20 text-brand-accent border border-brand-accent/30"
              : "bg-white/5 text-brand-secondary/50 border border-transparent hover:text-brand-secondary hover:border-white/10"
          }`}
        >
          All ({items.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = items.filter((i) => i.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full font-sans text-xs uppercase tracking-wider transition-all duration-200 ${
                activeFilter === cat
                  ? "bg-brand-accent/20 text-brand-accent border border-brand-accent/30"
                  : "bg-white/5 text-brand-secondary/50 border border-transparent hover:text-brand-secondary hover:border-white/10"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Photos Grid / List */}
      {viewMode === "grid" ? (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group rounded-xl overflow-hidden border border-brand-accent/10 bg-[#141010]"
              >
                {/* Image */}
                <div className="relative w-full h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setDeleteConfirm(item.id)}
                      className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 hover:bg-red-500/40 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-sans text-sm text-brand-secondary truncate mb-1">{item.title}</h3>
                  <span className="text-[10px] uppercase tracking-wider text-brand-accent/70 bg-brand-accent/10 px-2 py-0.5 rounded font-sans">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center gap-4 p-4 rounded-xl border border-brand-accent/10 bg-[#141010] hover:border-brand-accent/20 transition-colors group"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-sans text-sm text-brand-secondary truncate">{item.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] uppercase tracking-wider text-brand-accent/70 bg-brand-accent/10 px-2 py-0.5 rounded font-sans">
                      {item.category}
                    </span>
                    <span className="text-xs text-brand-secondary/30 font-sans">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setDeleteConfirm(item.id)}
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-brand-secondary/20 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-brand-secondary/20" />
          </div>
          <p className="font-sans text-brand-secondary/40 mb-2">No photos found</p>
          <p className="font-sans text-sm text-brand-secondary/20 mb-6">
            {searchQuery ? "Try a different search term" : "Add some photos to get started"}
          </p>
          <Link
            href="/admin/portfolio/add"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-accent text-brand-bg font-sans text-sm font-medium uppercase tracking-wider rounded-lg hover:bg-brand-cta-hover transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Photo
          </Link>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1412] border border-red-500/20 rounded-xl p-6 max-w-sm w-full"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="font-serif text-lg text-white">Delete Photo?</h3>
              </div>
              <p className="font-sans text-sm text-brand-secondary/60 mb-6">
                This action cannot be undone. The photo will be permanently removed from your portfolio.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-brand-accent/20 text-brand-secondary/70 font-sans text-sm hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 font-sans text-sm hover:bg-red-500/30 transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
