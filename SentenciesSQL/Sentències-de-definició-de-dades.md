Les sentències de definició de dades (Data Definition Language -DDL-) són instruccions SQL utilitzades per crear, modificar i eliminar estructures de bases de dades com taules, índexs i esquemes.
Aquestes sentències defineixen l'estructura de la base de dades però no afecten les dades contingudes.

## CREATE
Per crear noves taules, esquemes, índexs, etc. (MySQL)

Sintaxi: `CREATE TABLE nom_de_la_taula (
    columna1 tipus_de_dada1 [restricció],
    columna2 tipus_de_dada2 [restricció],
    ...
);`

```sql
-- Creació de la taula 'Client'
CREATE TABLE Client (
    ID_client INT AUTO_INCREMENT PRIMARY KEY,
    Nom VARCHAR(100) NOT NULL,
    Cognom VARCHAR(100) NOT NULL,
    Email VARCHAR(100),
    Telefon VARCHAR(15)
);
-- Creació de la taula 'Comanda'
CREATE TABLE Comanda (
    ID_comanda INT AUTO_INCREMENT PRIMARY KEY,
    ID_client INT,
    Data_comanda DATETIME NOT NULL,
    Total DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (ID_client) REFERENCES Client(ID_client)
);
-- Creació de la taula 'ComandaPizza' que gestiona les relacions entre les comandes i les pizzes
-- Aquesta taula intermediària permet que una comanda inclogui vàries pizzes
-- Cada 'Comanda' pot tenir associada vàries 'ComandaPizza'
CREATE TABLE ComandaPizza (
    ID_comanda INT,
    ID_pizza INT,
    Quantitat INT NOT NULL, -- Quantitat de pizzes amb la ID_pizza indicada que inlou la 'Comanda'
    -- Clau primària composta garanteix que la combinació de ID_comanda i ID_pizza sigui única en la taula
    -- Això significa que no pots tenir dues entrades amb el mateix ID_comanda i ID_pizza
    -- Per una mateixa 'Comanda' es generen registres a 'ComandaPizza' per cada tipus de 'Pizza' sol·licitada ...
    -- ... no es generen pel mateix tipus, tenim el camp Quantitat per registrar que en vol vàries del mateix tipus
    PRIMARY KEY (ID_comanda, ID_pizza),
    FOREIGN KEY (ID_comanda) REFERENCES Comanda(ID_comanda),
    FOREIGN KEY (ID_pizza) REFERENCES Pizza(ID_pizza)
);

```
Diagrama complet amb les 3 noves taules afegides i les seves relacions:

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/pizzeriaV2.png)

## ALTER
Per modificar l'estructura d'una taula existent.

Sintaxi: `ALTER TABLE nom_de_la_taula
ACCIO;`

```sql
-- Afegir la columna 'Preu' a la taula 'Pizza'
ALTER TABLE Pizza
ADD Preu DECIMAL(5, 2) NOT NULL;
-- Eliminar la columna 'Preu' de la taula 'Pizza'
ALTER TABLE Pizza
DROP COLUMN Preu;
```

## DROP
Per eliminar taules, esquemes, índexs, etc.

Sintaxi: `DROP OBJECTE nom_de_l_objecte;`

```sql
-- Eliminar la taula 'Composicio' de la base de dades
DROP TABLE Composicio;
```

## TRUNCATE
Per eliminar totes les files d'una taula, deixant l'estructura de la taula intacta. No és selectiva.

Sintaxi: `TRUNCATE TABLE nom_de_la_taula;`

```sql
-- Eliminar totes les files de la taula 'Composicio'
TRUNCATE TABLE Composicio;
```

---
