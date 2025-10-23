// src/components/ImageCard.jsx
import React from "react";
import { Link } from "react-router-dom";

function getThumb(item) {
  // prefer links array href
  const link = item.links && item.links.find((l) => l.render === "image");
  return link ? link.href : null;
}

export default function ImageCard({ item }) {
  const data = item.data[0];
  const thumb = getThumb(item);
  const id = data.nasa_id;
  const title = data.title || "Untitled";
  const date = data.date_created ? new Date(data.date_created).toLocaleDateString() : "";

  return (
    <article className="image-card">
      <Link to={`/image/${encodeURIComponent(id)}`} className="card-link">
        <div className="card-inner">
          <div className="card-front">
            {thumb ? <img src={thumb} alt={title} /> : <div className="no-thumb">No image</div>}
          </div>
          <div className="card-back">
            <h3 className="card-title">{title}</h3>
            <p className="card-date">{date}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}
