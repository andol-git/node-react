#!/usr/bin/env node

import inquirer from 'inquirer';
import fetch from 'node-fetch';

(async () => {
  const { pokemonName } = await inquirer.prompt([
    { type: 'input', name: 'pokemonName', message: 'Enter Pokémon name:' }
  ]);

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
  const pokemon = await response.json();

  console.log(`First 5 moves for ${pokemonName}:`);
  console.log(pokemon.moves.slice(0, 5).map(m => m.move.name).join(', '));
})();

const prompt = inquirer.createPromptModule();
prompt([
  {
    type: 'input',  
    name: 'pokemon',
    message: 'Enter the name of a Pokémon:',
    }
]).then((answers) => {
    const pokemon = answers.pokemon;
    printFiveMoves(pokemon);
})
