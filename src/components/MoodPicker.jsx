import { useState } from "react";
import { fetchPlaylist } from "../services/youtube";
import "./MoodPicker.css";
import { logOut } from "../services/firebase";


const moods = [
  { id: "happy",     emoji: "😄", label: "Happy",     color: "#FAEEDA", text: "#633806" },
  { id: "sad",       emoji: "😢", label: "Sad",       color: "#E6F1FB", text: "#0C447C" },
  { id: "energetic", emoji: "⚡", label: "Energetic", color: "#FCEBEB", text: "#791F1F" },
  { id: "calm",      emoji: "😌", label: "Calm",      color: "#E1F5EE", text: "#085041" },
  { id: "angry",     emoji: "😤", label: "Angry",     color: "#FAECE7", text: "#712B13" },
  { id: "romantic",  emoji: "💖", label: "Romantic",  color: "#FBEAF0", text: "#72243E" },
  { id: "focused",   emoji: "🎯", label: "Focused",   color: "#EEEDFE", text: "#3C3489" },
  { id: "nostalgic", emoji: "🌅", label: "Nostalgic", color: "#F1EFE8", text: "#444441" },
];

function MoodPicker({user}) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const current = moods.find((m) => m.id === selectedMood);

  async function handleMoodClick(moodId) {
    setSelectedMood(moodId);
    setLoading(true);
    setVideos([]);
    setError(null);
    try {
      const results = await fetchPlaylist(moodId);
      setVideos(results);
    } catch (err) {
      console.error("Failed to fetch playlist:", err);
      setError("Couldn't load videos. Check your API key!");
    }
    setLoading(false);
  }


  return (
    <div
      className="mood-app"
      style={{
        background: current ? current.color : "#E1F5EE",
        color: current ? current.text : "#085041",
      }}
    >
      <div className="topbar">
      <p>Hi, {user.displayName} 👋</p>
      <button onClick={logOut}>Sign Out</button>
      </div>


      <h1>How are you feeling?</h1>
      <p className="subtitle">Pick a mood and we'll build your playlist</p>

      <div className="mood-grid">
        {moods.map((mood) => (
          <button
            key={mood.id}
            className={`mood-btn ${selectedMood === mood.id ? "active" : ""}`}
            onClick={() => handleMoodClick(mood.id)}
          >
            <span className="emoji">{mood.emoji}</span>
            <span>{mood.label}</span>
          </button>
        ))}
      </div>

   {loading && <p className="loading">🎵 Finding your playlist...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {videos.length > 0 && (
        <div className="video-grid">
          {videos.map((video) => (
            <a
              key={video.id}
              href={`https://youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noreferrer"
              className="video-card"
            >
              <img src={video.thumbnail} alt={video.title} />
              <div className="video-info">
                <p className="video-title">{video.title}</p>
                <p className="video-channel">{video.channel}</p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default MoodPicker;