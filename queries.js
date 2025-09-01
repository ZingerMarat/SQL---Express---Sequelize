const sequelize = require("./db")

const getHeaviestPokemon = async () => {
  try {
    const query = `
                    SELECT name
                    FROM pokemon
                    WHERE weight = (SELECT MAX(weight) FROM pokemon)
                    `

    await sequelize.query(query).then(([results, metadata]) => {
      results.forEach((element) => {
        console.log(element.name)
      })
    })
  } catch (err) {
    console.error("Error fetching heaviest Pokemon:", err)
  }
}

const findByType = async (type) => {
  try {
    const query = `
                    SELECT p.name
                    FROM pokemon p
                    JOIN pokemon_type pt ON p.type_id = pt.id
                    WHERE pt.type = :type
                    `

    const res = []

    await sequelize.query(query, { replacements: { type } }).then(([results, metadata]) => {
      results.forEach((element) => {
        res.push(element.name)
      })
    })

    console.log(res)
    return res
  } catch (err) {
    console.error("Error fetching Pokemon by type:", err)
  }
}

const findOwners = async (name) => {
  try {
    const query = `
                    SELECT t.name
                    FROM trainer t
                    JOIN pokemon_trainer pt ON t.id = pt.trainer_id
                    JOIN pokemon p ON p.id = pt.pokemon_id
                    WHERE p.name = :name
                    `

    const res = []

    await sequelize.query(query, { replacements: { name } }).then(([results, metadata]) => {
      results.forEach((element) => {
        res.push(element.name)
      })
    })

    console.log(res)
    return res
  } catch (err) {
    console.error("Error fetching Pokemon by type:", err)
  }
}

const findRoster = async (name) => {
  try {
    const query = `
                    SELECT p.name
                    FROM trainer t
                    JOIN pokemon_trainer pt ON t.id = pt.trainer_id
                    JOIN pokemon p ON p.id = pt.pokemon_id
                    WHERE t.name = :name
                    `

    const res = []

    await sequelize.query(query, { replacements: { name } }).then(([results, metadata]) => {
      results.forEach((element) => {
        res.push(element.name)
      })
    })

    console.log(res)
    return res
  } catch (err) {
    console.error("Error fetching Pokemon by type:", err)
  }
}

const findTheMostOwned = async () => {
  try {
    const query = `
                    SELECT p.name
                    FROM pokemon p
                    JOIN pokemon_trainer pt ON p.id = pt.pokemon_id
                    GROUP BY p.id, p.name
                    HAVING COUNT(pt.trainer_id) = (
                                                    SELECT MAX(most_owned)
                                                    FROM (
                                                            SELECT COUNT(trainer_id) AS most_owned
                                                            FROM pokemon_trainer
                                                            GROUP BY pokemon_id
                                                            ) max_count
                                                    );
                    `

    const res = []

    await sequelize.query(query).then(([results, metadata]) => {
      results.forEach((element) => {
        res.push(element.name)
      })
    })

    console.log(res)
    return res
  } catch (err) {
    console.error("Error fetching Pokemon by type:", err)
  }
}

//getHeaviestPokemon()
findByType("grass")
//findOwners("gengar")
//findRoster("Loga")
//findTheMostOwned()
