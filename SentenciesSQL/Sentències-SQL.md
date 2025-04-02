Una sentència SQL (Structured Query Language) és una instrucció que s'utilitza per interactuar amb una base de dades relacional. Les sentències SQL permeten realitzar una àmplia varietat d'operacions, com ara la creació i modificació de l'estructura de la base de dades, la inserció, actualització i eliminació de dades, així com la recuperació i manipulació d'aquestes dades. A continuació es detallen les categories principals de sentències SQL i les seves funcions:

  - [Definició de dades](https://github.com/xbaubes/BasesDeDades/wiki/Sent%C3%A8ncies-de-definici%C3%B3-de-dades)

  - [Manipulació de dades](https://github.com/xbaubes/BasesDeDades/wiki/Sent%C3%A8ncies-de-manipulaci%C3%B3-de-dades)

  - [Control de dades](https://github.com/xbaubes/BasesDeDades/wiki/Sent%C3%A8ncies-de-control-de-dades)

  - [Control de transaccions](https://github.com/xbaubes/BasesDeDades/wiki/Sent%C3%A8ncies-de-control-de-transaccions)


## Base de dades per practicar les sentències SQL

La taula `Pizza` conté les pizzes que ofereix la `Pizzeria`, la taula `Ingredient` conté ingredients i la taula `Composicio` conté, per cada pizza, els ingredients necessaris per preparar-la i la seva quantitat.

Cada pizza pot tenir múltiples registres a `Composicio`, cadascun d'ells indicant un ingredient i la seva quantitat.

Cada ingredient pot aparèixer en múltiples registres a `Composicio`, cadascun d'ells associat amb una pizza específica.

Cada registre de `Composicio` representa una combinació única de pizza i ingredient, és a dir, la mateixa combinació d'una pizza amb un ingredient específic no pot aparèixer més d'una vegada en aquesta taula. Això s'aconsegueix fent que la clau primària sigui composta de les dos claus foranes.

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/pizzeria.png)

Aquest és l'esquema SQL (MySQL) per crear una base de dades anomenada `Pizzeria` amb les taules `Pizza`, `Ingredient` i `Composicio`.

```sql
-- Creació de la base de dades Pizzeria
CREATE DATABASE Pizzeria;

-- Seleccionar la base de dades Pizzeria
USE Pizzeria;

-- Creació de la taula Pizza
CREATE TABLE Pizza (
    ID_pizza INT AUTO_INCREMENT PRIMARY KEY,
    Nom VARCHAR(100) NOT NULL UNIQUE
);

-- Creació de la taula Ingredient
CREATE TABLE Ingredient (
    ID_ingredient INT AUTO_INCREMENT PRIMARY KEY,
    Nom VARCHAR(100) NOT NULL UNIQUE
);

-- Creació de la taula Composicio amb clau primària composta
CREATE TABLE Composicio (
    ID_pizza INT,
    ID_ingredient INT,
    Quantitat INT NOT NULL,
    PRIMARY KEY (ID_pizza, ID_ingredient),
    FOREIGN KEY (ID_pizza) REFERENCES Pizza(ID_pizza),
    FOREIGN KEY (ID_ingredient) REFERENCES Ingredient(ID_ingredient)
);
```

---

**BIBLIOGRAFIA I WEBGRAFIA**

"ChatGPT", [chatgpt.com](https://chatgpt.com/)

"QuickDBD", [quickdatabasediagrams.com](https://www.quickdatabasediagrams.com/)

"w3 Schools", [w3schools.com](https://www.w3schools.com/sql/sql_examples.asp)

---
