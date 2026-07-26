import { useState, useEffect } from "react";
import { auth } from "./services/firebase";
import { onAuthStateChanged } from "firebase/auth";
import MoodPicker from "./components/MoodPicker";
import Login from "./components/Login";
import MyPlaylist from "./pages/MyPlaylist";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (!user) return <Login />;

  if (page === "playlist") {
    return <MyPlaylist user={user} onBack={() => setPage("home")} />;
  }

  return <MoodPicker user={user} onViewPlaylist={() => setPage("playlist")} />;
}

export default App;