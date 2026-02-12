const discoveredList = document.querySelector("#discovered-list");
const errorMessage = document.querySelector("#error");
const successMessage = document.querySelector("#success");

export const renderPokemon = (pokemonObj) => {
  // Clear previous Pokémon (battle screen style)
  discoveredList.innerHTML = "";

  // Create elements
  const pokemonLi = document.createElement("li");
  const pokemonImage = document.createElement("img");
  const pokemonName = document.createElement("p");
  const pokemonTypes = document.createElement("p");

  // Add classes for future styling
  pokemonLi.classList.add("pokemon-card");
  pokemonImage.classList.add("pokemon-sprite");
  pokemonName.classList.add("pokemon-name");
  pokemonTypes.classList.add("pokemon-types");

  // Set content
  pokemonImage.src = pokemonObj.sprite;
  pokemonImage.alt = `${pokemonObj.name} sprite`;
  pokemonName.textContent = pokemonObj.name;
  pokemonTypes.textContent = `Type: ${pokemonObj.types}`;

  // Append
  pokemonLi.append(pokemonImage, pokemonName, pokemonTypes);
  discoveredList.append(pokemonLi);
};

export const renderError = (msg) => {
  errorMessage.textContent = msg;
  successMessage.textContent = "";
};

export const renderSuccess = (msg) => {
  successMessage.textContent = msg;
  errorMessage.textContent = "";
};
