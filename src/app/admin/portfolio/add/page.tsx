"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  ImagePlus,
  X,
  Check,
  Sparkles,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  addPortfolioItem,
  getRandomHeight,
  CATEGORIES,
} from "@/lib/portfolioStore";

export default function AddPhoto() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [uploadMode, setUploadMode] = useState<"file" | "url">("file");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, image: "Please select a valid image file" }));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: "File size must be less than 10MB" }));
      return;
    }

    setSelectedFile(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setImagePreview(result);
      setErrors((prev) => {
        const next = { ...prev };
        delete next.image;
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (url: string) => {
    setImageUrl(url);
    if (url) {
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.image;
      return next;
    });
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = "Title is required";
    if (!category) newErrors.category = "Please select a category";
    
    if (uploadMode === "file" && !selectedFile && !imageUrl) {
      newErrors.image = "Please upload an image";
    } else if (uploadMode === "url" && !imageUrl) {
      newErrors.image = "Please enter an image URL";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const uploadFile = async (file: File): Promise<string> => {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

      return data.url;
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      let finalImageUrl = imageUrl;

      // If we have a file to upload, upload it first
      if (uploadMode === "file" && selectedFile) {
        finalImageUrl = await uploadFile(selectedFile);
      }

      addPortfolioItem({
        title: title.trim(),
        category,
        imageUrl: finalImageUrl,
        height: getRandomHeight(),
      });

      setIsSubmitting(false);
      setSuccess(true);

      setTimeout(() => {
        router.push("/admin/portfolio");
      }, 1500);
    } catch (err) {
      setIsSubmitting(false);
      setErrors({ image: err instanceof Error ? err.message : "Failed to upload image" });
    }
  };

  const useExistingImage = (img: string) => {
    setImageUrl(img);
    setImagePreview(img);
    setSelectedFile(null);
    setUploadMode("url");
    setErrors((prev) => {
      const next = { ...prev };
      delete next.image;
      return next;
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Success Overlay */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", damping: 10 }}
                className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-10 h-10 text-emerald-400" />
              </motion.div>
              <h2 className="font-serif text-2xl text-white mb-2">Photo Added!</h2>
              <p className="font-sans text-sm text-brand-secondary/50">Redirecting to gallery...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/portfolio"
          className="w-10 h-10 rounded-lg border border-brand-accent/10 flex items-center justify-center text-brand-secondary/40 hover:text-brand-accent hover:border-brand-accent/30 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="font-serif text-3xl text-white mb-1">Add Photo</h1>
          <p className="font-sans text-sm text-brand-secondary/50">
            Add a new photo to your portfolio gallery
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Image Upload Section */}
        <div className="rounded-xl border border-brand-accent/10 bg-[#141010] p-6">
          <h2 className="font-serif text-lg text-white mb-4 flex items-center gap-2">
            <ImagePlus className="w-5 h-5 text-brand-accent" />
            Photo
          </h2>

          {/* Upload Mode Toggle */}
          <div className="flex gap-2 mb-4">
            <button
              type="button"
              onClick={() => { setUploadMode("file"); setImageUrl(""); setImagePreview(null); setSelectedFile(null); }}
              className={`px-4 py-2 rounded-lg font-sans text-xs uppercase tracking-wider transition-all ${
                uploadMode === "file"
                  ? "bg-brand-accent/20 text-brand-accent border border-brand-accent/30"
                  : "bg-white/5 text-brand-secondary/50 border border-transparent"
              }`}
            >
              Upload File
            </button>
            <button
              type="button"
              onClick={() => { setUploadMode("url"); setSelectedFile(null); setImagePreview(null); }}
              className={`px-4 py-2 rounded-lg font-sans text-xs uppercase tracking-wider transition-all ${
                uploadMode === "url"
                  ? "bg-brand-accent/20 text-brand-accent border border-brand-accent/30"
                  : "bg-white/5 text-brand-secondary/50 border border-transparent"
              }`}
            >
              Image URL
            </button>
          </div>

          {uploadMode === "file" ? (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              {!imagePreview ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-64 rounded-xl border-2 border-dashed border-brand-accent/20 flex flex-col items-center justify-center gap-4 hover:border-brand-accent/40 hover:bg-brand-accent/5 transition-all duration-200 group"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-accent/10 flex items-center justify-center group-hover:bg-brand-accent/20 transition-colors">
                    <Upload className="w-8 h-8 text-brand-accent/60 group-hover:text-brand-accent transition-colors" />
                  </div>
                  <div className="text-center">
                    <p className="font-sans text-sm text-brand-secondary/70">Click to upload an image</p>
                    <p className="font-sans text-xs text-brand-secondary/30 mt-1">PNG, JPG, WEBP up to 10MB</p>
                  </div>
                </button>
              ) : (
                <div className="relative rounded-xl overflow-hidden">
                  <div className="relative w-full h-64">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview(null);
                      setImageUrl("");
                      setSelectedFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-red-500/80 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-xs font-sans flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    Image selected
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="Enter image path e.g. /sonuabout.jpg"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-brand-accent/10 text-brand-secondary font-sans text-sm placeholder:text-brand-secondary/30 focus:outline-none focus:border-brand-accent/30 transition-colors"
              />
              {imagePreview && (
                <div className="relative rounded-xl overflow-hidden">
                  <div className="relative w-full h-64">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-xl"
                      onError={() => setImagePreview(null)}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quick use existing images */}
          <div className="mt-4">
            <p className="font-sans text-xs text-brand-secondary/40 mb-2 uppercase tracking-wider">
              Or use existing images:
            </p>
            <div className="flex gap-3">
              {["/sonuabout.jpg", "/sonuabout2.jpg", "/girlhome.jpg"].map((img) => (
                <button
                  type="button"
                  key={img}
                  onClick={() => useExistingImage(img)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    imageUrl === img ? "border-brand-accent" : "border-transparent hover:border-brand-accent/30"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  {imageUrl === img && (
                    <div className="absolute inset-0 bg-brand-accent/30 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {errors.image && (
            <p className="text-red-400 text-xs mt-2 font-sans">{errors.image}</p>
          )}
        </div>

        {/* Details Section */}
        <div className="rounded-xl border border-brand-accent/10 bg-[#141010] p-6">
          <h2 className="font-serif text-lg text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-accent" />
            Details
          </h2>

          <div className="space-y-5">
            {/* Title */}
            <div>
              <label className="font-sans text-xs uppercase tracking-wider text-brand-secondary/50 mb-2 block">
                Photo Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) {
                    setErrors((prev) => {
                      const next = { ...prev };
                      delete next.title;
                      return next;
                    });
                  }
                }}
                placeholder="e.g., Wedding Ceremony at Sunset"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-brand-accent/10 text-brand-secondary font-sans text-sm placeholder:text-brand-secondary/30 focus:outline-none focus:border-brand-accent/30 transition-colors"
              />
              {errors.title && (
                <p className="text-red-400 text-xs mt-1 font-sans">{errors.title}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="font-sans text-xs uppercase tracking-wider text-brand-secondary/50 mb-2 block">
                Category
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => {
                      setCategory(cat);
                      if (errors.category) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.category;
                          return next;
                        });
                      }
                    }}
                    className={`px-4 py-2.5 rounded-lg font-sans text-xs uppercase tracking-wider text-center transition-all duration-200 ${
                      category === cat
                        ? "bg-brand-accent/20 text-brand-accent border border-brand-accent/40 shadow-[0_0_15px_rgba(200,164,90,0.15)]"
                        : "bg-white/5 text-brand-secondary/50 border border-transparent hover:text-brand-secondary hover:border-white/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              {errors.category && (
                <p className="text-red-400 text-xs mt-2 font-sans">{errors.category}</p>
              )}
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4">
          <Link
            href="/admin/portfolio"
            className="px-6 py-3 rounded-lg border border-brand-accent/20 text-brand-secondary/60 font-sans text-sm hover:bg-white/5 hover:text-brand-secondary transition-all"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || isUploading}
            className="flex-1 px-6 py-3 rounded-lg bg-brand-accent text-brand-bg font-sans text-sm font-medium uppercase tracking-wider hover:bg-brand-cta-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting || isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isUploading ? "Uploading..." : "Adding..."}
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                Add to Portfolio
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
