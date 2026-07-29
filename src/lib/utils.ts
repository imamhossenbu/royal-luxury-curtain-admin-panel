export const getImageUrl = (path: string | undefined): string => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("blob:")) return path;
  const base = process.env.NEXT_PUBLIC_UPLOAD_URL || "";
  if (!base) return path.startsWith("/") ? path : `/${path}`;
  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
};

// Parse sizes safely - handles array, JSON string, or comma-separated string
export const parseSizes = (sizes: unknown): string[] => {
  if (!sizes) return [];

  // Already an array
  if (Array.isArray(sizes)) {
    return sizes
      .map((s) => {
        if (typeof s === "string") {
          // Remove surrounding quotes if present (e.g. "\"4ft x 6ft\"" → "4ft x 6ft")
          const trimmed = s.trim();
          if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
            return trimmed.slice(1, -1).replace(/\\"/g, '"');
          }
          return trimmed;
        }
        return String(s);
      })
      .filter(Boolean);
  }

  // JSON string like '["4ft x 6ft","6ft x 8ft"]'
  if (typeof sizes === "string") {
    try {
      const parsed = JSON.parse(sizes);
      if (Array.isArray(parsed)) return parseSizes(parsed);
      return [parsed].filter(Boolean);
    } catch {
      // Comma separated fallback
      return sizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  return [];
};
