import { useState } from "react";
import { fetchPlaylist,searchSongs } from "../services/youtube";
import { logOut ,saveToPlaylist} from "../services/firebase";
import "./MoodPicker.css";
import CameraDetect from "./CameraDetect";

const moods = [
  { id: "happy",     emoji: "😄", label: "Happy",     color: "#FAEEDA", text: "#633806" },
  { id: "sad",       emoji: "😢", label: "Sad",       color: "#E6F1FB", text: "#0C447C" },
  { id: "energetic", emoji: "⚡", label: "Energetic", color: "#FCEBEB", text: "#853232" },
  { id: "calm",      emoji: "😌", label: "Calm",      color: "#E1F5EE", text: "#085041" },
  { id: "angry",     emoji: "😤", label: "Angry",     color: "#FAECE7", text: "#712B13" },
  { id: "romantic",  emoji: "💖", label: "Romantic",  color: "#FBEAF0", text: "#72243E" },
  { id: "focused",   emoji: "🎯", label: "Focused",   color: "#EEEDFE", text: "#3C3489" },
  { id: "nostalgic", emoji: "🌅", label: "Nostalgic", color: "#F1EFE8", text: "#444441" },
];




function MoodPicker({ user,onViewPlaylist }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const [activeTab, setActiveTab] = useState(null);
  const [videos, setVideos] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const current = moods.find((m) => m.id === selectedMood);

  // Step 1 — user picks a mood
  function handleMoodClick(moodId) {
    setSelectedMood(moodId);
    setShowOptions(true);
    setActiveTab(null);
    setVideos([]);
    setSearchResults([]);
  }

  function handleMoodDetected(mood) {
  setShowCamera(false);
  handleMoodClick(mood);
}

  // Step 2a — user picks "Get Suggestions"
  async function handleSuggestions() {
    setActiveTab("suggestions");
    setShowOptions(false);
    setLoading(true);
    const results = await fetchPlaylist(selectedMood);
    setVideos(results);
    setLoading(false);
  }

  // Step 2b — user picks "Build My Playlist"
  function handleBuild() {
    setActiveTab("build");
    setShowOptions(false);
  }

  // Search YouTube for a song
  async function handleSearch() {
    if (!searchQuery) return;
    setLoading(true);
    const results = await searchSongs(searchQuery);
    setSearchResults(results);
    setLoading(false);
  }

  // Add song to playlist (Firebase coming next!)
  function addToPlaylist(video) {
    console.log("Adding:", video.title, "to", current?.label, "playlist");
    alert(`✅ Added "${video.title}" to your ${current?.label} playlist!`);
  }

  async function addToPlaylist(video) {
  try {
    await saveToPlaylist(user.uid, selectedMood, video);
    alert(`✅ Added "${video.title}" to your ${current?.label} playlist!`);
  } catch (err) {
    console.error("Error saving:", err);
    alert("❌ Couldn't save the song. Try again!");
  }
}

  return (
    <div
      className="mood-app"
      style={{
        background: current ? current.color : "#E1F5EE",
        color: current ? current.text : "#085041",
      }}
    >
      {/* TOP BAR */}
      <div className="topbar">
        <p>Hi, {user.displayName} 👋</p>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={onViewPlaylist}>🎵 My Playlist</button>
          <button onClick={logOut}>Sign Out</button>
        </div>
      </div>

      {/* MOOD GRID — always visible */}
      <h1>How are you feeling?</h1>
      <p className="subtitle">Pick a mood to get started</p>
      <button className="camera-trigger" onClick={() => setShowCamera(true)}>
  📷 Detect My Mood Automatically
</button>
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
        {showCamera && (
  <CameraDetect
    onMoodDetected={handleMoodDetected}
    onClose={() => setShowCamera(false)}
  />
)}
      </div>

      {/* STEP 2 — Two options */}
      {showOptions && (
        <div className="options-container">
          <h2>You're feeling {current?.label} {current?.emoji}</h2>
          <p className="options-subtitle">What would you like to do?</p>
          <div className="options-grid">
            <button className="option-card" onClick={handleBuild}>
              <span className="option-icon">📋</span>
              <h3>Build My Playlist</h3>
              <p>Search and add your own favourite songs</p>
            </button>
            <button className="option-card" onClick={handleSuggestions}>
              <span className="option-icon">💡</span>
              <h3>Get Suggestions</h3>
              <p>We'll find the perfect songs for your mood</p>
            </button>
          </div>
        </div>
      )}

      {/* SUGGESTIONS TAB */}
      {activeTab === "suggestions" && (
        <div>
          <button className="back-btn" onClick={() => {
            setShowOptions(true);
            setActiveTab(null);
            setVideos([]);
            setSearchResults([]);
            }}>
              ← Back to Options
              </button>
          <h3 className="tab-title">
            {current?.emoji} Suggested songs for your {current?.label} mood
          </h3>
          {loading && <p className="loading">🎵 Finding your playlist...</p>}
          <div className="video-grid">
            {videos.map((video) => (
              <div key={video.id} className="video-card">
                <a
                 href={`https://youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={video.thumbnail} alt={video.title} />
                </a>
                <div className="video-info">
                  <p className="video-title">{video.title}</p>
                  <p className="video-channel">{video.channel}</p>
                  <button className="add-btn" onClick={() => addToPlaylist(video)}>
                    + Add to {current?.label} Playlist
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BUILD MY PLAYLIST TAB */}
      {activeTab === "build" && (
        <div className="build-container">
          <h3 className="tab-title">
            Build your {current?.label} Playlist {current?.emoji}
          </h3>
          <button className="back-btn" onClick={() => {
            setShowOptions(true);
            setActiveTab(null);
            setVideos([]);
            setSearchResults([]);
            }}>
              ← Back to Options
              </button>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for a song..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button onClick={handleSearch}>Search</button>
          </div>
          {loading && <p className="loading">🔍 Searching...</p>}
          <div className="video-grid">
            {searchResults.map((video) => (
              <div key={video.id} className="video-card">
                <a
                  href={`https://youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={video.thumbnail} alt={video.title} />
                </a>
                <div className="video-info">
                  <p className="video-title">{video.title}</p>
                  <p className="video-channel">{video.channel}</p>
                  <button className="add-btn" onClick={() => addToPlaylist(video)}>
                    + Add to {current?.label} Playlist
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MoodPicker;