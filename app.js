const contenedor = document.getElementById('pokedex-container');
const buscador = document.getElementById('buscador');
const cantidadPokemon = 1000;
let todosLosPokemons = []; // Guardamos todos para filtrar

contenedor.innerHTML = '<p class="loading">Cargando Pokédex...</p>';

// Práctica 8: Traer los 150 pokémon
const obtenerPokemons = async () => {
  try {
    const promesas = [];
    for (let i = 1; i <= cantidadPokemon; i++) {
      promesas.push(fetch(`https://pokeapi.co/api/v2/pokemon/${i}`));
    }

    const respuestas = await Promise.all(promesas);
    todosLosPokemons = await Promise.all(respuestas.map(r => r.json()));
    todosLosPokemons.sort((a, b) => a.id - b.id);
    
    mostrarPokemons(todosLosPokemons); // Mostramos todos al inicio
    
  } catch (error) {
    contenedor.innerHTML = '<p>Error al cargar la Pokédex 😢</p>';
    console.error("Error al obtener los Pokémon:", error);
  }
};

// Función para renderizar una lista de pokémon
function mostrarPokemons(listaPokemon) {
  contenedor.innerHTML = '';
  if (listaPokemon.length === 0) {
    contenedor.innerHTML = '<p>No se encontró ningún Pokémon</p>';
    return;
  }
  listaPokemon.forEach(pokemon => crearTarjetaAPI(pokemon));
}

function crearTarjetaAPI(pokemon) {
  const tarjeta = document.createElement('div');
  tarjeta.classList.add('card');
  const tipo = pokemon.types[0].type.name;
  
  tarjeta.innerHTML = `
    <span class="number">#${pokemon.id.toString().padStart(3, '0')}</span>
    <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
    <h2 class="pokemon-name">${pokemon.name.toUpperCase()}</h2>
    <p>Tipo: ${tipo}</p>
  `;
  
  tarjeta.addEventListener('click', () => abrirModal(pokemon));
  contenedor.appendChild(tarjeta);
}

// Lógica del buscador
buscador.addEventListener('input', (e) => {
  const texto = e.target.value.toLowerCase();
  const filtrados = todosLosPokemons.filter(pokemon => 
    pokemon.name.toLowerCase().includes(texto)
  );
  mostrarPokemons(filtrados);
});

// Práctica 10: Lógica del Modal
const modal = document.getElementById('modal-pokemon');
const botonCerrar = document.getElementById('cerrar-modal');

function abrirModal(pokemon) {
  document.getElementById('modal-img').src = pokemon.sprites.other['official-artwork'].front_default;
  document.getElementById('modal-nombre').innerText = pokemon.name.toUpperCase();
  document.getElementById('modal-altura').innerText = pokemon.height / 10;
  document.getElementById('modal-peso').innerText = pokemon.weight / 10;
  document.getElementById('modal-hp').innerText = pokemon.stats[0].base_stat;
  document.getElementById('modal-ataque').innerText = pokemon.stats[1].base_stat;
  document.getElementById('modal-defensa').innerText = pokemon.stats[2].base_stat;
  modal.style.display = 'flex';
}

botonCerrar.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (evento) => {
  if (evento.target === modal) {
    modal.style.display = 'none';
  }
});

obtenerPokemons();