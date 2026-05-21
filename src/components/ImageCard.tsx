type Props = {
  url: string;
};

export default function ImageCard({ url }: Props) {
  return (
    <div>
      <img
        src={url}
        alt="vibe"
        style={{
          width: "100%",
          borderRadius: 12,
        }}
      />
    </div>
  );
}
