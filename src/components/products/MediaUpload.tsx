"use client";

import { useRef, useState } from "react";
import { Upload, X, Film } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

interface Props {
  newImages: File[];
  onChangeNewImages: (files: File[]) => void;
  existingImages: string[];
  onRemoveExisting: (index: number) => void;
  video: File | null;
  onChangeVideo: (file: File | null) => void;
  existingVideo?: string;
  onRemoveExistingVideo?: () => void;
}

export function MediaUpload({
  newImages,
  onChangeNewImages,
  existingImages,
  onRemoveExisting,
  video,
  onChangeVideo,
  existingVideo,
  onRemoveExistingVideo,
}: Props) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  // Images
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    onChangeNewImages([...newImages, ...Array.from(files)]);
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const removeNewImage = (index: number) => {
    onChangeNewImages(newImages.filter((_, i) => i !== index));
  };

  // Video
  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onChangeVideo(file);
    setVideoPreview(URL.createObjectURL(file));
    if (videoInputRef.current) videoInputRef.current.value = "";
  };

  const removeVideo = () => {
    onChangeVideo(null);
    if (videoPreview) URL.revokeObjectURL(videoPreview);
    setVideoPreview(null);
    if (videoInputRef.current) videoInputRef.current.value = "";
  };

  const totalImages = existingImages.length + newImages.length;

  return (
    <div className="space-y-5">
      {/* Images Section */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-black/80">
          Product Images <span className="text-orange">*</span>
        </label>

        <input
          ref={imageInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/jpg"
          onChange={handleImageChange}
          className="hidden"
        />

        {totalImages === 0 ? (
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className="w-full py-8 border-2 border-dashed border-peach/40 rounded-xl flex flex-col items-center gap-2 text-black/40 hover:border-orange hover:text-orange transition-colors bg-white"
          >
            <Upload size={24} />
            <span className="text-sm font-medium">Click to upload images</span>
            <span className="text-xs text-black/25">Up to 6 images</span>
          </motion.button>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {existingImages.map((src, i) => (
              <div
                key={`existing-${i}`}
                className="relative aspect-square rounded-xl overflow-hidden border border-peach/20 bg-white"
              >
                <Image
                  src={getImageUrl(src)}
                  alt="Existing"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <button
                  type="button"
                  onClick={() => onRemoveExisting(i)}
                  className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-lg hover:bg-red-500 transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            ))}

            {newImages.map((file, i) => (
              <div
                key={`new-${file.name}-${i}`}
                className="relative aspect-square rounded-xl overflow-hidden border border-peach/20 bg-white"
              >
                <Image
                  src={URL.createObjectURL(file)}
                  alt="New"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <button
                  type="button"
                  onClick={() => removeNewImage(i)}
                  className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-lg hover:bg-red-500 transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            ))}

            {totalImages < 6 && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => imageInputRef.current?.click()}
                className="aspect-square rounded-xl border-2 border-dashed border-peach/40 flex items-center justify-center text-black/30 hover:border-orange hover:text-orange transition-colors bg-white"
              >
                <Upload size={20} />
              </motion.button>
            )}
          </div>
        )}
      </div>

      {/* Video Section */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-black/80">
          Product Video{" "}
          <span className="text-black/30 font-normal">(optional)</span>
        </label>

        <input
          ref={videoInputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime"
          onChange={handleVideoChange}
          className="hidden"
        />

        {!existingVideo && !video ? (
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => videoInputRef.current?.click()}
            className="w-full py-6 border-2 border-dashed border-peach/40 rounded-xl flex flex-col items-center gap-2 text-black/40 hover:border-orange hover:text-orange transition-colors bg-white"
          >
            <Film size={24} />
            <span className="text-sm font-medium">Add product video</span>
            <span className="text-xs text-black/25">Max 50MB</span>
          </motion.button>
        ) : (
          <div className="relative rounded-xl overflow-hidden border border-peach/20 bg-black">
            {video ? (
              <video
                src={videoPreview || URL.createObjectURL(video)}
                controls
                className="w-full aspect-video"
              />
            ) : existingVideo ? (
              <video
                src={getImageUrl(existingVideo)}
                controls
                className="w-full aspect-video"
              />
            ) : null}
            <button
              type="button"
              onClick={removeVideo}
              className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-lg hover:bg-red-500 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
