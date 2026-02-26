import React from "react";

export default function SearchBar({ setSearchTerm }) {
  return (
    <div className="searchbar">
      <input
        type="search"
        placeholder="Search destinations..."
        onChange={(e) => setSearchTerm(e.target.value)}
        aria-label="Search destinations"
      />
    </div>
  );
}