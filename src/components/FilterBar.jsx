// FilterBar.jsx – Bonus: Vegetarian filter toggle
export default function FilterBar({ filterVeg, onToggle }) {
    return (
        <div className="filter-bar">
            <span className="filter-label">Filter:</span>
            <button
                id="veg-filter-btn"
                className={`filter-pill ${filterVeg ? "active" : ""}`}
                onClick={onToggle}
            >
                🥦 Vegetarian only
                {filterVeg && <span className="pill-check"> ✓</span>}
            </button>
        </div>
    );
}
