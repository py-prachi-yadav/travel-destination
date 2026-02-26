import React from "react";

export default function FilterBar({
  categories = [],
  setCategoryFilter,
  setNameSort,
  setBudgetSort,
  nameSort,
  budgetSort
}) {
  return (
    <div className="filterbar">
      <label>
        Category:
        <select onChange={(e) => setCategoryFilter(e.target.value)}>
          {categories.map((c, idx) => (
            <option key={idx} value={c}>{c}</option>
          ))}
        </select>
      </label>

      <label>
        Sort by Name:
        <select value={nameSort} onChange={(e) => setNameSort(e.target.value)}>
          <option value="default">Default</option>
          <option value="az">A → Z</option>
          <option value="za">Z → A</option>
        </select>
      </label>

      <label>
        Sort by Budget:
        <select value={budgetSort} onChange={(e) => setBudgetSort(e.target.value)}>
          <option value="default">Default</option>
          <option value="low-high">Low → High</option>
          <option value="high-low">High → Low</option>
        </select>
      </label>
    </div>
  );
}