const PokemonSearch = ({
  value = "",
  onChange,
  onSubmit,
  isLoading = false,
  options = [],
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();

    const cleaned = value.trim().toLowerCase();
    if (!cleaned) return;

    
    onSubmit?.(cleaned);
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <label htmlFor="pokemonInput">Search Pokémon</label>

      <div className="search-row">
        <input
          id="pokemonInput"
          list="pokemon-options"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder="Start typing..."
          disabled={isLoading}
          autoComplete="off"
        />

        <datalist id="pokemon-options">
          {options.map((p) => (
            <option key={p.value} value={p.value} />
          ))}
        </datalist>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Loading..." : "Search"}
        </button>
      </div>
    </form>
  );
};

export default PokemonSearch;
