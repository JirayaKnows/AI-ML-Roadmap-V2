export const PLAYLIST_ID = "PLaldQ9PzZd9qT0KsKJ7yCq70iFFP3MFJ5";
export const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;
export const PLAYLIST_VIDEO_COUNT = 9;

export const videos = {
  p1: { id: "1L420xXpDTg", title: "Part 1: Foundation", inSeries: true },
  p2: { id: "Lb0JzFtTmBs", title: "Part 2: Supervised Learning, Regression", inSeries: true },
  p3: { id: "omGvjpmPDoY", title: "Part 3: Supervised Learning, Classification", inSeries: true },
  p4: { id: "UFAHXZW2hU8", title: "Part 4: Model Tuning, Ensemble and Unsupervised Learning", inSeries: true },
  numpy: { id: "Utgwk0r9Zq4", title: "NumPy course from the same channel", inSeries: false },
  pandas: { id: "QUaSmqBeR9w", title: "Pandas course from the same channel", inSeries: false },
} as const;

export type VideoKey = keyof typeof videos;

export const watchUrl = (key: VideoKey, start = 0) => `https://www.youtube.com/watch?v=${videos[key].id}${start ? `&t=${start}s` : ""}`;
export const embedUrl = (key: VideoKey, start = 0) => `https://www.youtube-nocookie.com/embed/${videos[key].id}?rel=0${start ? `&start=${start}` : ""}`;
export const playlistEmbedUrl = `https://www.youtube-nocookie.com/embed/videoseries?list=${PLAYLIST_ID}`;
