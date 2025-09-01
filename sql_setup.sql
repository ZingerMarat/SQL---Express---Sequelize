
CREATE TABLE pokemon_type (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(30) NOT NULL
)

CREATE TABLE town (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) NOT NULL
)

CREATE TABLE pokemon (
    id INT PRIMARY KEY,
    name VARCHAR(30) NOT NULL,
    type_id INT,
    height INT,
    weight INT,
    Foreign Key (type_id) REFERENCES pokemon_type(id)
)

CREATE TABLE trainer (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30)
)


CREATE TABLE pokemon_trainer (
    pokemon_id INT,
    trainer_id INT,
    PRIMARY KEY (pokemon_id, trainer_id),
    FOREIGN KEY (pokemon_id) REFERENCES pokemon(id),
    FOREIGN KEY (trainer_id) REFERENCES trainer(id)
)