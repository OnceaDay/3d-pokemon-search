import { useState } from "react";

const PokemonCard = ({ pokemon, description }) => {
  const [showFront, setShowFront] = useState(true);

  if (!pokemon) return null;

  const displayName = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);

  const frontSprite = pokemon.sprites?.front_default;
  const backSprite = pokemon.sprites?.back_default;

  const spriteToShow = showFront ? frontSprite : backSprite;

  const handleToggleSprite = () => {
    setShowFront((prev) => !prev);
  };

  return (
    <div className="pokemon-card">
      <h2>{displayName}</h2>

      {spriteToShow ? (
        <img
          src={spriteToShow}
          alt={displayName}
          onClick={handleToggleSprite}
          style={{ cursor: "pointer" }}
        />
      ) : (
        <p>No sprite available.</p>
      )}

      <p>(Click the sprite to toggle front/back)</p>

      {description && <p>{description}</p>}
    </div>
  );
};

export default PokemonCard;
