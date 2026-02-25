// RecipeCard.jsx – Individual recipe card with toggle and favorite
export default function RecipeCard({
    meal,
    isExpanded,
    isFavorite,
    onToggleExpand,
    onToggleFavorite,
}) {
    // Build ingredient list from TheMealDB structure (strIngredient1..20)
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ing = meal[`strIngredient${i}`];
        const meas = meal[`strMeasure${i}`];
        if (ing && ing.trim()) {
            ingredients.push(`${meas ? meas.trim() + " " : ""}${ing.trim()}`);
        }
    }

    return (
        <div className={`recipe-card ${isExpanded ? "expanded" : ""}`} id={`card-${meal.idMeal}`}>
            {/* Thumbnail */}
            <div className="card-img-wrapper">
                <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="card-img"
                    loading="lazy"
                />
                {meal.strCategory && (
                    <span className="category-badge">{meal.strCategory}</span>
                )}
                {meal.strArea && (
                    <span className="area-badge">{meal.strArea}</span>
                )}
            </div>

            {/* Body */}
            <div className="card-body">
                <h2 className="card-title">{meal.strMeal}</h2>

                <div className="card-actions">
                    {/* Show Details Toggle */}
                    <button
                        className={`details-btn ${isExpanded ? "active" : ""}`}
                        onClick={onToggleExpand}
                        id={`toggle-${meal.idMeal}`}
                    >
                        {isExpanded ? "Hide Details ▲" : "Show Details ▼"}
                    </button>

                    {/* Favorite Button */}
                    <button
                        className={`fav-btn ${isFavorite ? "active" : ""}`}
                        onClick={onToggleFavorite}
                        id={`fav-${meal.idMeal}`}
                        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    >
                        {isFavorite ? "❤️ Saved" : "🤍 Favorite"}
                    </button>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                    <div className="card-details">
                        <section className="detail-section">
                            <h3>🧂 Ingredients</h3>
                            <ul className="ingredients-list">
                                {ingredients.map((ing, idx) => (
                                    <li key={idx}>{ing}</li>
                                ))}
                            </ul>
                        </section>

                        <section className="detail-section">
                            <h3>📖 Instructions</h3>
                            <p className="instructions-text">{meal.strInstructions}</p>
                        </section>

                        {meal.strYoutube && (
                            <a
                                href={meal.strYoutube}
                                target="_blank"
                                rel="noreferrer"
                                className="youtube-link"
                            >
                                ▶ Watch on YouTube
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
