import ImageCard from "./ImageCard";

type Props = {
  images: string[];
  loading: boolean;
  error: string | null;
};

export default function ImageGrid({ images, loading, error }: Props) {
  if (error) {
    return (
      <div style={{ textAlign: "center", color: "red" }}>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 10,
        marginTop: 20,
      }}
    >
      {loading &&
        Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            style={{
              height: 200,
              background: "#2a2a35",
              borderRadius: 12,
              animation: "pulse 1.2s infinite",
            }}
          />
        ))}

      {!loading && images.map((img, i) => <ImageCard key={i} url={img} />)}
    </div>
  );
}
