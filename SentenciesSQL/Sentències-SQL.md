Una sentència SQL (Structured Query Language) és una instrucció que s'utilitza per interactuar amb una base de dades relacional. Les sentències SQL permeten realitzar una àmplia varietat d'operacions, com ara la creació i modificació de l'estructura de la base de dades, la inserció, actualització i eliminació de dades, així com la recuperació i manipulació d'aquestes dades. A continuació es detallen les categories principals de sentències SQL i les seves funcions:

  - [Definició de dades](Sentències-de-definició-de-dades-(DDL))

  - [Manipulació de dades](Sentències-de-manipulació-de-dades-(DML))

  - [Control de dades](Sentències-de-control-de-dades-(DCL))

  - [Control de transaccions](Sentències-de-control-de-transaccions-(TCL))


## Base de dades per practicar les sentències SQL

La taula `Pizza` conté les pizzes que ofereix la `Pizzeria`, la taula `Ingredient` conté ingredients i la taula `Composicio` conté, per cada pizza, els ingredients necessaris per prepara-la i la seva quantitat.

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/pizzeria.png)

Aquest és l'esquema SQL per crear una base de dades anomenada `Pizzeria` amb les taules `Pizza`, `Ingredient` i `Composicio`.

```sql
-- Creació de la base de dades Pizzeria
CREATE DATABASE Pizzeria;

-- Seleccionar la base de dades Pizzeria
USE Pizzeria;

-- Creació de la taula Pizza
CREATE TABLE Pizza (
    ID_pizza INT AUTO_INCREMENT PRIMARY KEY,
    Nom VARCHAR(100) NOT NULL
);

-- Creació de la taula Ingredient
CREATE TABLE Ingredient (
    ID_ingredient INT AUTO_INCREMENT PRIMARY KEY,
    Nom VARCHAR(100) NOT NULL
);

-- Creació de la taula Composicio
CREATE TABLE Composicio (
    ID_composicio INT AUTO_INCREMENT PRIMARY KEY,
    ID_pizza INT,
    ID_ingredient INT,
    Quantitat INT NOT NULL,
    FOREIGN KEY (ID_pizza) REFERENCES Pizza(ID_pizza),
    FOREIGN KEY (ID_ingredient) REFERENCES Ingredient(ID_ingredient)
);

```

---

**BIBLIOGRAFIA I WEBGRAFIA**

"QuickDBD", [quickdatabasediagrams.com](https://www.quickdatabasediagrams.com/)

"w3 Schools", [w3schools.com](https://www.w3schools.com/sql/sql_examples.asp)


