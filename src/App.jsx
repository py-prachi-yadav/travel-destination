import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import DestinationList from "./components/DestinationList";
import ImageGallery from "./components/ImageGallery";
import Wishlist from "./components/Wishlist";
import "./App.css";

export default function App() {
  const [destinations, setDestinations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [nameSort, setNameSort] = useState("default");
  const [budgetSort, setBudgetSort] = useState("default");
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/destinations")
      .then((r) => r.json())
      .then((data) => setDestinations(data))
      .catch((err) => console.error("Error loading destinations:", err));
  }, []);

  const categories = ["All", ...Array.from(new Set(destinations.map(d => d.category)))];

  const addToWishlist = (place) => {
    if (!wishlist.some((p) => p.id === place.id)) {
      setWishlist(prev => [...prev, place]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(prev => prev.filter(p => p.id !== id));
  };

  let visible = destinations.filter(d =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  if (categoryFilter !== "All") {
    visible = visible.filter(d => d.category === categoryFilter);
  }

  if (nameSort === "az") {
    visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
  } else if (nameSort === "za") {
    visible = [...visible].sort((a, b) => b.name.localeCompare(a.name));
  }

  if (budgetSort === "low-high") {
    visible = [...visible].sort((a, b) => Number(a.budget) - Number(b.budget));
  } else if (budgetSort === "high-low") {
    visible = [...visible].sort((a, b) => Number(b.budget) - Number(a.budget));
  }

  return (
    <div className="app-root">
      <Navbar />
      <div className="container">
        <div className="controls-row">
          <SearchBar setSearchTerm={setSearchTerm} />
          <FilterBar
            categories={categories}
            setCategoryFilter={setCategoryFilter}
            setNameSort={setNameSort}
            setBudgetSort={setBudgetSort}
            nameSort={nameSort}
            budgetSort={budgetSort}
          />
        </div>

        <ImageGallery destinations={destinations} />

        <div className="content-area">
          <DestinationList
            destinations={visible}
            addToWishlist={addToWishlist}
          />
          <Wishlist
            wishlist={wishlist}
            removeFromWishlist={removeFromWishlist}
          />
        </div>
      </div>
    </div>
  );
}
