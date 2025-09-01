const data = require("./poke_data.json")
const sequelize = require("./db")

const clearAllTables = async () => {
  try {
    await sequelize.query("DELETE FROM pokemon_trainer")

    await sequelize.query("DELETE FROM pokemon")
    await sequelize.query("DELETE FROM trainer")

    await sequelize.query("DELETE FROM town")
    await sequelize.query("DELETE FROM pokemon_type")

    console.log("All tables cleared")
  } catch (err) {
    console.error("Error clearing tables:", err)
  }
}

const createPokemonType = async () => {
  const types = new Set()

  for (let pokemon of data) {
    types.add(pokemon.type)
  }

  for (let type of types) {
    const query = `INSERT INTO pokemon_type VALUES (null, '${type}')`
    await sequelize.query(query)
  }
}

const createTowns = async () => {
  const towns = new Set()

  for (let pokemon of data) {
    const trainers = pokemon.ownedBy
    for (let t of trainers) {
      towns.add(t.town)
    }
  }

  for (let town of towns) {
    const query = `INSERT INTO town VALUES (null, '${town}')`
    await sequelize.query(query)
  }
}

const createPokemons = async () => {
  for (let pokemon of data) {
    const type = pokemon.type
    const typeData = await sequelize.query(`SELECT id FROM pokemon_type WHERE type = '${type}'`)

    const typeID = typeData[0][0].id

    if (!typeID) return

    let query = `INSERT INTO pokemon VALUES (${pokemon.id}, '${pokemon.name}', ${typeID}, ${pokemon.height}, ${pokemon.weight})`
    await sequelize.query(query)
  }
}

const createTrainers = async () => {
  for (let pokemon of data) {
    const trainers = pokemon.ownedBy

    for (let t of trainers) {
      const query = `INSERT INTO trainer VALUES (null, '${t.name}')`
      await sequelize.query(query)
    }
  }
}

const createPokemonTreiner = async () => {
  for (let pokemon of data) {
    const trainers = pokemon.ownedBy

    const pokemonData = await sequelize.query(
      `SELECT id FROM pokemon WHERE name = '${pokemon.name}'`
    )
    const pokemonID = pokemonData[0][0].id

    if (!pokemonID) continue

    for (let t of trainers) {
      let trainerData = await sequelize.query(`SELECT id FROM trainer WHERE name = '${t.name}'`)
      const trainerID = trainerData[0][0].id

      if (!trainerID) continue

      const query = `INSERT INTO pokemon_trainer VALUES (${pokemonID}, ${trainerID})`
      await sequelize.query(query)
    }
  }
}

//clearAllTables()
//createPokemonType()
//createTowns()
//createPokemons()
//createTrainers()
//createPokemonTreiner()
