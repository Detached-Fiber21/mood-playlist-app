const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;
const BASE_URL = "https://www.googleapis.com/youtube/v3";

const moodSearchTerms = {
  happy:     "happy feel good pop playlist 2024",
  sad:       "sad emotional songs playlist",
  energetic: "high energy workout music playlist",
  calm:      "calm lofi chill music playlist",
  angry:     "rock metal intense music playlist",
  romantic:  "romantic love songs playlist",
  focused:   "deep focus study music instrumental",
  nostalgic: "90s 2000s throwback hits playlist",
};


export async function searchSongs(query) {
  const url = `${BASE_URL}/search?part=snippet&type=video&maxResults=6&q=${encodeURIComponent(query)}&key=${API_KEY}&videoCategoryId=10`;

  const response = await fetch(url);
  const data = await response.json();

  console.log("Search response:", data);

  return data.items.map((item) => ({
    id: item.id.videoId,
    title: item.snippet.title,
    channel: item.snippet.channelTitle,
    thumbnail: item.snippet.thumbnails.medium.url,
  }));
}

export async function fetchPlaylist(mood) {
  const query = moodSearchTerms[mood];
  const url = `${BASE_URL}/search?part=snippet&type=video&maxResults=6&q=${encodeURIComponent(query)}&key=${API_KEY}`;

  const response = await fetch(url);
  const data = await response.json();

  console.log("YouTube response:", data);

  return data.items.map((item) => ({
    id: item.id.videoId,
    title: item.snippet.title,
    channel: item.snippet.channelTitle,
    thumbnail: item.snippet.thumbnails.medium.url,
  }));
}