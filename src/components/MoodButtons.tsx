type Props = {
  moods: string[];
  activeMood: string;
  onSelect: (mood: string) => void;
};

export default function MoodButtons({ moods, activeMood, onSelect }: Props) {
  return (
    <div>
      {moods.map((mood) => (
        <button
          key={mood}
          onClick={() => onSelect(mood)}
          style={{
            margin: 5,
            padding: "10px 14px",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.15)",
            cursor: "pointer",
            background:
              mood === activeMood ? "#ffffff" : "rgba(255,255,255,0.08)",
            color: mood === activeMood ? "#0f0f14" : "#ffffff",
            transform: mood === activeMood ? "scale(1.05)" : "scale(1)",
            transition: "all 0.2s ease",
          }}
        >
          {mood}
        </button>
      ))}
    </div>
  );
}
