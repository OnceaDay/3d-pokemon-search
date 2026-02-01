import { useEffect, useState } from "react";
import PokemonSearch from "./components/PokemonSearch";
import PokemonLoader from "./components/PokemonLoader";
import PokemonError from "./components/PokemonError";
import PokemonCard from "./components/PokemonCard";

const App = () => {
  const [options, setOptions] = useState([]);

  // inputValue controls the input UI
  const [inputValue, setInputValue] = useState("");

  // query is only for fetching
  const [query, setQuery] = useState("");

  const [pokemon, setPokemon] = useState(null);
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  //  fetch dropdown list on initial load
  useEffect(() => {
    const fetchList = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
        const data = await res.json();

        const mapped = data.results.map((p) => ({
          value: p.name, // keep lowercase for API
          label: p.name[0].toUpperCase() + p.name.slice(1),
        }));

        setOptions(mapped);
      } catch (err) {
        console.log("Failed to load pokemon list:", err);
      }
    };

    fetchList();
  }, []);

 
  const handleSearch = (selectedValue) => {
    setInputValue(selectedValue);
  };

 
 const handleSubmit = (cleanedValue) => {
  if (!cleanedValue) return;

  setQuery(cleanedValue);


    setInputValue("");
  };


  useEffect(() => {
    if (!query) return;

    const fetchPokemonAndDescription = async () => {
      try {
        setIsLoading(true);
        setError("");
        setPokemon(null);
        setDescription("");

        // fetch Pokémon core data
        const resPokemon = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${query}`
        );

        if (!resPokemon.ok) {
          throw new Error("Pokémon not found.");
        }

        const pokemonData = await resPokemon.json();
        setPokemon(pokemonData);

        // fetch species data 
        const resSpecies = await fetch(
          `https://pokeapi.co/api/v2/pokemon-species/${query}`
        );

        if (resSpecies.ok) {
          const speciesData = await resSpecies.json();

          const englishEntry = speciesData.flavor_text_entries?.find(
            (entry) => entry.language.name === "en"
          );

          const cleanedText = englishEntry?.flavor_text
            ? englishEntry.flavor_text.replace(/\f|\n|\r/g, " ")
            : "";

          setDescription(cleanedText);
        }
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPokemonAndDescription();
  }, [query]);

  return (
    <div className="app">
      <h1>Pokemon Search</h1>

      <PokemonSearch
        // inputValue refresh dropdown after searches
        value={inputValue}
        onChange={handleSearch}
        onSubmit={handleSubmit}
        isLoading={isLoading}
        options={options}
      />

      {isLoading && <PokemonLoader />}

      <PokemonError message={error} />

      {!isLoading && !error && !pokemon && <p>Select a Pokémon to begin.</p>}

      {!isLoading && !error && pokemon && (
        <PokemonCard key={pokemon.id} pokemon={pokemon} description={description} />
      )}
    </div>
  );
};

export default App;
