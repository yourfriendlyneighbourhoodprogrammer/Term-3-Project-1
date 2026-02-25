import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import RecipeCard from "./components/RecipeCard";
import FavoritesPanel from "./components/FavoritesPanel";
import "./App.css";

function App() {
  // ── State ──────────────────────────────────────────────────────────
  const [query, setQuery] = useState("");           // search input value
  const [recipes, setRecipes] = useState([]);       // all fetched recipes
  const [favorites, setFavorites] = useState([]);   // favorite recipe objects
  const [expandedId, setExpandedId] = useState(null); // which card is expanded
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [filterVeg, setFilterVeg] = useState(false); // bonus: vegetarian filter
  const [showFavPanel, setShowFavPanel] = useState(false);

  // ── API Call ────────────────────────────────────────────────────────
  const fetchRecipes = async (searchTerm) => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    setError("");
    setRecipes([]);
    setSearched(true);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`
      );
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError("Failed to fetch recipes. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // ── Handlers ────────────────────────────────────────────────────────
  const handleSearch = () => fetchRecipes(query);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const toggleFavorite = (meal) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.idMeal === meal.idMeal);
      if (exists) return prev.filter((f) => f.idMeal !== meal.idMeal);
      return [...prev, meal];
    });
  };

  const isFavorite = (id) => favorites.some((f) => f.idMeal === id);

  // ── Filtering (bonus: vegetarian) ───────────────────────────────────
  const displayedRecipes = filterVeg
    ? recipes.filter((r) => r.strCategory === "Vegetarian")
    : recipes;

  // ── Render ──────────────────────────────────────────────────────────
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <span className="logo-icon">🍲</span>
          <div>
            <h1 className="site-title">Recipe Finder</h1>
            <p className="site-subtitle">Discover meals you'll love</p>
          </div>
        </div>
        <button
          className="fav-btn-header"
          onClick={() => setShowFavPanel((p) => !p)}
        >
          ❤️ Favorites
          {favorites.length > 0 && (
            <span className="fav-count-badge">{favorites.length}</span>
          )}
        </button>
      </header>

      {/* Favorites Slide-in Panel */}
      <FavoritesPanel
        favorites={favorites}
        show={showFavPanel}
        onClose={() => setShowFavPanel(false)}
        onRemove={toggleFavorite}
      />

      {/* Search + Filter */}
      <main className="main">
        <SearchBar
          query={query}
          onChange={(e) => setQuery(e.target.value)}
          onSearch={handleSearch}
          onKeyDown={handleKeyDown}
        />

        <FilterBar filterVeg={filterVeg} onToggle={() => setFilterVeg((v) => !v)} />

        {/* Loading */}
        {loading && (
          <div className="status-container">
            <div className="spinner" />
            <p className="status-text">Fetching delicious recipes…</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="error-box">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && searched && displayedRecipes.length === 0 && !error && (
          <div className="empty-state">
            <span className="empty-icon">🍽️</span>
            <p>No recipes found. Try a different ingredient!</p>
          </div>
        )}

        {/* Welcome state */}
        {!loading && !searched && (
          <div className="welcome-state">
            <span className="welcome-icon">👨‍🍳</span>
            <p>Search for an ingredient to discover recipes!</p>
            <div className="suggestion-chips">
              {["chicken", "pasta", "beef", "salmon", "chocolate"].map((s) => (
                <button
                  key={s}
                  className="chip"
                  onClick={() => {
                    setQuery(s);
                    fetchRecipes(s);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Recipe Grid */}
        {!loading && displayedRecipes.length > 0 && (
          <>
            <p className="result-count">
              {displayedRecipes.length} recipe{displayedRecipes.length !== 1 ? "s" : ""} found
              {filterVeg ? " (Vegetarian)" : ""}
            </p>
            <div className="recipe-grid">
              {displayedRecipes.map((meal) => (
                <RecipeCard
                  key={meal.idMeal}
                  meal={meal}
                  isExpanded={expandedId === meal.idMeal}
                  isFavorite={isFavorite(meal.idMeal)}
                  onToggleExpand={() => toggleExpand(meal.idMeal)}
                  onToggleFavorite={() => toggleFavorite(meal)}
                />
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        <p>Powered by <a href="https://www.themealdb.com/" target="_blank" rel="noreferrer">TheMealDB</a> 🍴</p>
      </footer>
    </div>
  );
}

export default App;
