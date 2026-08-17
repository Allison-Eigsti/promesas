import { useState, useEffect } from 'react'
import Pokemon from '../components/Pokemon'

export default function Pokemons() {
  const [ pokemonArr, setPokemonArr ] = useState(null)

  useEffect(() => {
    const getPokemon = async () => {
      let controller = new AbortController()
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10')
        const data = await response.json()
        const pokemonDetails = await Promise.all(
          data.results.map(async (pokemon) => {
            const response = await fetch(pokemon.url)
            return response.json()
          })
        )
        setPokemonArr(pokemonDetails)
        console.log(pokemonDetails)
      } catch (error) { console.log(error) }
    }
    getPokemon()
  }, [])

  if (!pokemonArr) return <p>Loading...</p>

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-gray-900">
          Pokémon
        </h1>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pokemonArr.map((pokemon) => (
            <Pokemon
              key={pokemon.id}
              name={pokemon.name}
              image={pokemon.sprites.front_default}
              abilities={pokemon.abilities}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
