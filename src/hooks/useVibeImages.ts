import { useState } from "react";

export default function useVibeImages() {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = async (mood: string) => {
    setLoading(true);
    setError(null);

    try {
      const newImages = Array.from({ length: 5 }).map(
        (_, i) =>
          `https://picsum.photos/400/400?random=${mood}-${Date.now()}-${i}`,
      );

      await new Promise((res) => setTimeout(res, 500));

      setImages(newImages);
    } catch (err) {
      setError("Failed to load images");
    } finally {
      setLoading(false);
    }
  };

  return { images, loading, error, fetchImages };
}
