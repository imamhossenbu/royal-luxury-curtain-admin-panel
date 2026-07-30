/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, Loader2, User } from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";
import { authApi, AdminProfile } from "@/lib/api/auth";
import { useAuth } from "@/context/AuthProvider";
import { getImageUrl } from "@/lib/utils";

export function ProfileUpdateForm() {
  const { updateAdminData } = useAuth();
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [newImage, setNewImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    authApi
      .getMe()
      .then((res) => {
        const data: AdminProfile = res.data?.data || res.data;
        setProfile(data);
        setName(data.name);
      })
      .catch(() => toast.error("Failed to load profile"))
      .finally(() => setLoading(false));
  }, []);

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setNewImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name can't be empty");
      return;
    }

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      if (newImage) {
        formData.append("image", newImage);
      }

      const res = await authApi.updateProfile(formData);
      const updated: AdminProfile = res.data?.data || res.data;
      setProfile(updated);
      setNewImage(null);
      setPreviewUrl(null);

      // Push the change into the shared auth context — this is what makes
      // the Topbar (and anything else reading useAuth().admin) update
      // immediately, instead of only being visible after a page reload.
      updateAdminData({ name: updated.name, image: updated.image });

      toast.success("Profile updated");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-center">
          <Skeleton circle height={88} width={88} />
        </div>
        <Skeleton height={48} borderRadius={12} />
        <Skeleton height={48} borderRadius={12} />
      </div>
    );
  }

  const avatarSrc =
    previewUrl || (profile?.image ? getImageUrl(profile.image) : null);

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Avatar — large tap target for mobile, camera badge to change */}
      <div className="flex flex-col items-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="relative w-22 h-22 rounded-full overflow-hidden border-2 border-peach/40 bg-cream flex items-center justify-center active:scale-95 transition-transform"
            style={{ width: 88, height: 88 }}
          >
            {avatarSrc ? (
              <Image
                src={avatarSrc}
                alt="Profile"
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <User size={32} className="text-black/20" />
            )}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 w-8 h-8 bg-orange text-white rounded-full flex items-center justify-center border-2 border-white shadow-sm active:scale-90 transition-transform"
          >
            <Camera size={14} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImagePick}
            className="hidden"
          />
        </div>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="text-xs font-semibold text-orange"
        >
          {avatarSrc ? "Change photo" : "Add photo"}
        </button>
      </div>

      {/* Name */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-black/80">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full px-4 py-3.5 bg-white border border-peach/40 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all"
        />
      </div>

      {/* Email — read-only, changing it isn't supported by this endpoint */}
      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-black/80">Email</label>
        <input
          type="email"
          value={profile?.email || ""}
          disabled
          className="w-full px-4 py-3.5 bg-cream/60 border border-peach/20 rounded-xl text-sm text-black/40 cursor-not-allowed"
        />
        <p className="text-xs text-black/30">Email can't be changed here.</p>
      </div>

      <motion.button
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={saving}
        className="w-full h-12 bg-orange text-white font-semibold rounded-xl flex items-center justify-center gap-2 disabled:opacity-60 transition-opacity"
      >
        {saving ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Saving...
          </>
        ) : (
          "Save Changes"
        )}
      </motion.button>
    </form>
  );
}
