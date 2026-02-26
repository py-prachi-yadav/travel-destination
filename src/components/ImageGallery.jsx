
import React from "react";

export default function ImageGallery({ destinations = [] }) {
  const sample = destinations.slice(0, 6);
  return (
    <section className="image-gallery">
      {sample.map((d) => (
        <div key={d.id} className="gallery-item">
          <img src={d.image} alt={d.name} />
          <div className="gallery-caption">{d.name}</div>
        </div>
      ))}
    </section>
  );
}