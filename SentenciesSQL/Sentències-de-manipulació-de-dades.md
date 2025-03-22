Les sentències de manipulació de dades (Data Manipulation Language -DML-) són instruccions SQL utilitzades per manipular les dades dins d'una base de dades. Aquestes sentències no modifiquen l'estructura de la base de dades.

## INSERT
Per inserir noves files a una taula.

Sintaxi: `INSERT INTO nom_de_la_taula (columna1, columna2, columna3, ...)
VALUES (valor1, valor2, valor3, ...);`

```sql
-- Inserir una nova pizza
INSERT INTO Pizza (Nom) 
VALUES ('Margarita');

-- Inserir 3 ingredients
INSERT INTO Ingredient (Nom) 
VALUES ('Tomàquet'), ('Anxova'), ('Mozzarella');

-- Inserir 2 composicions
INSERT INTO Composicio (ID_pizza, ID_ingredient, Quantitat)
VALUES (1, 1, 150), (1, 3, 200);  -- Cal que ID_pizza = 1 i ID_ingredient = 1 i 3 existeixin
```

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/insert-pizzeria.png)

## SELECT
Per recuperar dades de la base de dades.

Sintaxi: `SELECT columna1, columna2, ...
FROM nom_de_la_taula;`

```sql
-- Seleccionar les pizzes amb nom 'Margarita'
SELECT * FROM Pizza
WHERE Nom = 'Margarita';
```

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/select1-pizzeria.png)

```sql
-- Mostrar la composició de la pizza amb ID 1, incloent noms d'ingredients i quantitats
SELECT p.Nom AS Pizza, i.Nom AS Ingredient, c.Quantitat
FROM Composicio c
JOIN Pizza p ON c.ID_pizza = p.ID_pizza
JOIN Ingredient i ON c.ID_ingredient = i.ID_ingredient
WHERE p.ID_pizza = 1;
```

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/select2-pizzeria.png)

```sql
-- Comptar el nombre d'ingredients per cada pizza
SELECT p.ID_pizza, p.Nom AS Pizza, COUNT(c.ID_ingredient) AS Nombre_ingredients
FROM Composicio c
JOIN Pizza p ON c.ID_pizza = p.ID_pizza
GROUP BY p.ID_pizza;
```

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/select3-pizzeria.png)

## UPDATE
Per actualitzar dades existents en una taula.

Sintaxi: `UPDATE nom_de_la_taula
SET columna1 = valor1, columna2 = valor2, ...
WHERE condició;`

```sql
-- Actualitzar el nom de l'ingredient amb ID 2
UPDATE Ingredient
SET Nom = 'Oli d\'oliva'
WHERE ID_ingredient = 2;
```

## DELETE
Per eliminar files existents d'una taula.

Sintaxi: `DELETE FROM nom_de_la_taula
WHERE condició;`

```sql
-- Eliminar la pizza amb ID 1
DELETE FROM Pizza
WHERE ID_pizza = 1; -- No el podràs esborrar si té un registre a la taula 'Composicio'
```

---
