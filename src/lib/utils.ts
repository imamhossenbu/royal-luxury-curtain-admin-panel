export const getImageUrl = (path: string | undefined): string => {
  if (!path) return "";
  // Already absolute URL (Cloudinary, S3, etc.)
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  // Blob URL (locally selected file)
  if (path.startsWith("blob:")) {
    return path;
  }
  // Relative local file
  const base = process.env.NEXT_PUBLIC_UPLOAD_URL || "";
  if (!base) return path.startsWith("/") ? path : `/${path}`;
  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
};
