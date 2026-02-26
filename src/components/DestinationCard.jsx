import React from "react";

export default function DestinationCard({ place, addToWishlist }) {
  // place.itinerary keys: 1_day, 2_day, 3_day
  return (
    <article className="card">
      <div className="card-image-wrap">
        <img src={place.image} alt={place.name} className="card-img" />
      </div>

      <div className="card-body">
        <h3 className="card-title">{place.name}</h3>
        <p className="about"><strong>About:</strong> {place.about}</p>
        <p className="meta"><strong>Category:</strong> {place.category} • <strong>Budget:</strong> ₹{place.budget}</p>

        <div className="itinerary-block">
          <strong>Itinerary:</strong>
          <ul>
            <li><strong>1 day:</strong> {place.itinerary["1_day"]}</li>
            <li><strong>2 day:</strong> {place.itinerary["2_day"]}</li>
            <li><strong>3 day:</strong> {place.itinerary["3_day"]}</li>
          </ul>
        </div>

        <div className="card-actions">
          <button onClick={() => addToWishlist(place)} className="btn-wish">❤️ Add to Wishlist</button>
        </div>
      </div>
    </article>
  );
}