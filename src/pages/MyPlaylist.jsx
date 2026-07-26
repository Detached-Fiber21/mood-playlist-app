import { useState, useEffect } from "react";
import { getPlaylist, removeFromPlaylist } from "../services/firebase";
import "./MyPlaylist.css";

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

function MyPlaylist({ user, onBack }) {
  const [selectedMood, setSelectedMood] = useState("happy");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);

  const current = moods.find((m) => m.id === selectedMood);

 useEffect(() => {
    loadSongs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMood]);
  
  async function loadSongs() {
    setLoading(true);
    const results = await getPlaylist(user.uid, selectedMood);
    setSongs(results);
    setLoading(false);
  }

  async function handleRemove(docId) {
    await removeFromPlaylist(docId);
    setSongs(songs.filter((s) => s.id !== docId));
  }

  return (
    <div
      className="playlist-page"
      style={{
        background: current ? current.color : "#E1F5EE",
        color: current ? current.text : "#085041",
      }}
    >
      {/* TOP BAR */}
      <div className="topbar">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <p>Hi, {user.displayName} 👋</p>
      </div>

      <h1>My Playlists 🎵</h1>
      <p className="subtitle">Your saved songs by mood</p>

      {/* MOOD TABS */}
      <div className="mood-tabs">
        {moods.map((mood) => (
          <button
            key={mood.id}
            className={`mood-tab ${selectedMood === mood.id ? "active" : ""}`}
            onClick={() => setSelectedMood(mood.id)}
          >
            {mood.emoji} {mood.label}
          </button>
        ))}
      </div>

      {/* SONGS */}
      {loading && <p className="loading">Loading your {current?.label} playlist...</p>}

      {!loading && songs.length === 0 && (
        <div className="empty-state">
          <p>No songs in your {current?.label} playlist yet!</p>
          <p>Go back and add some 🎵</p>
        </div>
      )}

      <div className="song-list">
        {songs.map((song) => (
          <div key={song.id} className="song-card">
            <a
              href={`https://youtube.com/watch?v=${song.videoId}`}
              target="_blank"
              rel="noreferrer"
            >
              <img src={song.thumbnail} alt={song.title} />
            </a>
            <div className="song-info">
              <p className="song-title">{song.title}</p>
              <p className="song-channel">{song.channel}</p>
            </div>
            <button
              className="remove-btn"
              onClick={() => handleRemove(song.id)}
            >
              🗑️ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyPlaylist;