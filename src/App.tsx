import { useState } from "react";
import MoodButtons from "./components/MoodButtons";
import ImageGrid from "./components/ImageGrid";
import useVibeImages from "./hooks/useVibeImages";
import "./index.css";

const moods = ["calm", "loud", "warm", "lonely", "bright"];

export default function App() {
  const [mood, setMood] = useState("calm");

  const { images, loading, error, fetchImages } = useVibeImages();

  const handleMoodChange = (newMood: string) => {
    setMood(newMood);
    fetchImages(newMood);
  };

  return (
    <div className="container">
      <h1>The Vibe Atlas</h1>

      <p className="subtitle">Pick a mood. Watch the internet respond.</p>

      <MoodButtons
        moods={moods}
        activeMood={mood}
        onSelect={handleMoodChange}
      />

      <ImageGrid images={images} loading={loading} error={error} />
    </div>
  );
}
