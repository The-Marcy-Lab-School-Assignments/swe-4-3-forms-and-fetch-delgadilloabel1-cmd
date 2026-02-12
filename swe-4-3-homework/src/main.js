import "./style.css";
import { getRandomPokemon, postDiscoveredPokemon } from "./fetch-helpers";
import { renderPokemon, renderError, renderSuccess } from "./dom-helpers";

const discoverButton = document.querySelector("#discover-button");
const pokemonForm = document.querySelector("#pokemon-form");
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getAndRenderPokemon = async () => {
  document.querySelector("#discovered-list").innerHTML = "";

  renderError("");
  renderSuccess("Searching tall grass...");

  const { data, error } = await getRandomPokemon();
  await delay(1800);

  if (error) {
    renderSuccess("");
    renderError(error.message);
    return;
  }

  renderPokemon(data);
  renderSuccess(`${data.name} appeared!`);

  document.querySelector("#name").value = data.name;
  document.querySelector("#types").value = data.types;
  document.querySelector("#isFavorite").checked = false;
};

discoverButton.addEventListener("click", getAndRenderPokemon);

pokemonForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(pokemonForm);
  const formValues = Object.fromEntries(formData);

  formValues.isFavorite = Boolean(formValues.isFavorite);

  const { data, error } = await postDiscoveredPokemon(formValues);

  if (error) {
    renderSuccess("");
    renderError("Error: unable to capture Pokémon. Please try again later.");
    return;
  }

  renderError("");
  renderSuccess(`${formValues.name} has been captured!`);
  pokemonForm.reset();
});
