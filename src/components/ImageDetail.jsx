
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchAssetUrls, searchImages } from "../api";

export default function ImageDetail() {
  const { nasaId } = useParams();
  const [item, setItem] = useState(null);
  const [assets, setAssets] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // fetch metadata: use search with nasa_id filter (API supports q but not a direct endpoint for metadata)
  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        // Get metadata via search using the nasa_id as query and filter by nasa_id in returned item
        const collection = await searchImages(nasaId, 1);
        const found = (collection.items || []).find(
          (it) => it.data && it.data[0] && it.data[0].nasa_id === nasaId
        );
        if (mounted) setItem(found || null);

        // fetch asset urls for downloads (this returns collection.items with hrefs)
        const assetCollection = await fetchAssetUrls(nasaId);
        if (mounted) setAssets(assetCollection.items || []);
      } catch (err) {
        console.error(err);
        if (mounted) setError(err.message || "Failed to load");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, [nasaId]);

  async function handleDownload(url, suggestedName) {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = suggestedName || "nasa-image.jpg";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      alert("Download failed: " + err.message);
    }
  }

  if (loading) return <div className="loading">Loading detail...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!item) return (
    <div>
      <p>Image not found.</p>
      <Link to="/">Back</Link>
    </div>
  );

  const data = item.data[0];
  const title = data.title;
  const desc = data.description;
  const date = data.date_created;

  // pick a preview image: assets often include a large jpg first
  const preview = (assets && assets.find((a) => /\.(jpg|jpeg|png)$/i.test(a.href)))?.href;

  return (
    <main className="detail container">
      <Link to="/" className="back-link">← Back</Link>
      <h2>{title}</h2>
      <p className="date">{new Date(date).toLocaleString()}</p>

      <div className="detail-grid">
        <div className="image-wrap">
          {preview ? (
            <img src={preview} alt={title} className="detail-img" />
          ) : (
            <div className="no-image">No preview available</div>
          )}
        </div>

        <div className="meta">
          <h3>Description</h3>
          <p>{desc || "No description."}</p>

          <h4>Downloads</h4>
          {assets && assets.length ? (
            <ul className="assets-list">
              {assets
                .filter((a) => /\.(jpg|jpeg|png|tif|tiff)$/i.test(a.href))
                .map((a) => {
                  // derive a sensible filename
                  const urlParts = a.href.split("/");
                  const name = urlParts[urlParts.length - 1].split("?")[0];
                  return (
                    <li key={a.href}>
                      <button onClick={() => handleDownload(a.href, `${data.nasa_id}-${name}`)}>
                        Download {name}
                      </button>
                    </li>
                  );
                })}
            </ul>
          ) : (
            <div>No downloadable assets found.</div>
          )}
        </div>
      </div>
    </main>
  );
}
