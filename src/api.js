const BASE = "https://images-api.nasa.gov";

/**
 * Search endpoint
 * q: query string
 * page: 1-based page number
 */
export async function searchImages(q = "", page = 1) {
  const params = new URLSearchParams({
    q,
    media_type: "image",
    page: String(page),
  });
  const res = await fetch(`${BASE}/search?${params.toString()}`);
  if (!res.ok) throw new Error(`Search error: ${res.status}`);
  const json = await res.json();
  return json.collection; // contains items, metadata
}

/**
 * Get asset URLs for a nasa_id
 * returns object with .items (array of urls)
 */
export async function fetchAssetUrls(nasa_id) {
  const res = await fetch(`${BASE}/asset/${encodeURIComponent(nasa_id)}`);
  if (!res.ok) throw new Error(`Asset error: ${res.status}`);
  const json = await res.json();
  return json.collection;
}
