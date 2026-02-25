// SearchBar.jsx – Search input + button
export default function SearchBar({ query, onChange, onSearch, onKeyDown }) {
    return (
        <div className="search-wrapper">
            <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Enter an ingredient (e.g. chicken, pasta…)"
                    value={query}
                    onChange={onChange}
                    onKeyDown={onKeyDown}
                    id="search-input"
                />
                {query && (
                    <button
                        className="clear-btn"
                        onClick={() => onChange({ target: { value: "" } })}
                        aria-label="Clear search"
                    >
                        ✕
                    </button>
                )}
            </div>
            <button className="search-btn" onClick={onSearch} id="search-btn">
                Search
            </button>
        </div>
    );
}
