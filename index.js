async function fetchPokemon() {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const pokemonInfo = document.getElementById("pokemonInfo");
    const pokemonTitle = document.getElementById("pokemonTitle");
    const pokemonImage = document.getElementById("pokemonImage");
    const pokemonTypes = document.getElementById("pokemonTypes");

    if (!pokemonName) {
        alert("Digite o nome ou ID do Pokémon!");
        return;
    }

    pokemonInfo.style.display = 'none'; // Ocultar a seção até carregar as informações

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        if (!response.ok) {
            throw new Error("Pokémon não encontrado.");
        }
        const data = await response.json();

        pokemonTitle.textContent = data.name.charAt(0).toUpperCase() + data.name.slice(1);
        pokemonImage.src = data.sprites.front_default;
        pokemonTypes.textContent = `Tipos: ${data.types.map(type => type.type.name).join(", ")}`;

        pokemonInfo.style.display = 'block'; // Mostrar as informações do Pokémon

    } catch (error) {
        alert(error.message);
    }
}
