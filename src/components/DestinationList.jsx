import React from "react";
import DestinationCard from "./DestinationCard";

export default function DestinationList({ destinations = [], addToWishlist }) {
  if (!destinations || destinations.length === 0) {
    return <div className="no-results">No destinations match your search/filter.</div>;
  }

  return (
    <section className="destination-list">
      {destinations.map((place) => (
        <DestinationCard key={place.id} place={place} addToWishlist={addToWishlist} />
      ))}
    </section>
  );
}