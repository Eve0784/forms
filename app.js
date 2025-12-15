function formSubmit(event) {
    event.preventDefault();
    const myForm = document.getElementById('my-form');
    console.log(myForm.checkValidity());
    // console.log(new FormData(myForm));

    const data = new FormData(myForm);
    console.log(data.get('name'));
}

function getPokemon(event) {
    event.preventDefault();
    const pForm = document.getElementById('pokeform');
    const data = new FormData(pForm);
    console.log(data);
    
    const pokemonName = data.get('search-string');
    console.log(pokemonName);
    
    const apiUrl =  'https://pokeapi.co/api/v2/pokemon/' + pokemonName;
    fetch(apiUrl)
    .then(res => res.json())
    .then(result => displayPokemon(result))
    .catch(errore => displayPokemon(null));
    
}

function displayPokemon(pokemon) {
    const pokeDiv = document.getElementById('pokemon-container');
    if (pokemon === null) {
        const errorMessage = 'pokemon non trovato;'
        pokeDiv.innerHTML = errorMessage;
    }
    else{
        const PokeCard = `
    <h2>${pokemon.name}</h2> 
    <img src="${pokemon.sprites.front_default}" alt="">`;
    pokeDiv.innerHTML = PokeCard;
    } 
}


//https://tcgdex.dev/sdks/javascript  carte pokemon piu elaborate