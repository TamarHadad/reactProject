import axios from "axios";

const BASE_URL = "https://pixabay.com/api/";
const CACHE_PREFIX = "pixa_cache:";

function cacheKey(query) {
  return `${CACHE_PREFIX}${(query || "").trim().toLowerCase()}`;
}

function readCache(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.hits)) return parsed.hits;
    return null;
  } catch {
    return null;
  }
}

function writeCache(key, hits) {
  try {
    localStorage.setItem(key, JSON.stringify(hits));
  } catch {}
}

export async function fetchPixaImages(query) {
  const q = (query || "").trim();
  if (!q) return [];
  const key = cacheKey(q);
  const cached = readCache(key);
  if (cached) return cached;
  const { data } = await axios.get(BASE_URL, {
    params: {
      key: process.env.REACT_APP_PIXABAY_KEY,
      q,
      image_type: "photo",
      per_page: 24,
      safesearch: true,
      orientation: "horizontal"
    }
  });
  const hits = data?.hits || [];
  writeCache(key, hits);
  return hits;
}

