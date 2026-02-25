// FavoritesPanel.jsx – Slide-in panel showing favorite recipes
export default function FavoritesPanel({ favorites, show, onClose, onRemove }) {
    return (
        <>
            {/* Backdrop */}
            {show && <div className="fav-backdrop" onClick={onClose} />}

            {/* Panel */}
            <aside className={`fav-panel ${show ? "open" : ""}`} id="favorites-panel">
                <div className="fav-panel-header">
                    <h2>❤️ Favorites ({favorites.length})</h2>
                    <button className="close-panel-btn" onClick={onClose} aria-label="Close panel">
                        ✕
                    </button>
                </div>

                {favorites.length === 0 ? (
                    <div className="fav-empty">
                        <span>😕</span>
                        <p>No favorites yet. Hit the ❤️ on a recipe!</p>
                    </div>
                ) : (
                    <ul className="fav-list">
                        {favorites.map((meal) => (
                            <li key={meal.idMeal} className="fav-item">
                                <img
                                    src={meal.strMealThumb}
                                    alt={meal.strMeal}
                                    className="fav-thumb"
                                />
                                <span className="fav-name">{meal.strMeal}</span>
                                <button
                                    className="remove-fav-btn"
                                    onClick={() => onRemove(meal)}
                                    aria-label="Remove favorite"
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </aside>
        </>
    );
}
