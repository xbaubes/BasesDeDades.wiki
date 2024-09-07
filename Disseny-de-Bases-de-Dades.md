El disseny de bases de dades és un procés estructurat que inclou la recopilació de requisits, modelatge conceptual, lògic i físic, implementació, prova i manteniment. El seu objectiu és crear una estructura eficient i flexible que pugui gestionar les dades de manera efectiva, garantint la integritat i l'accessibilitat de la informació.
.....

Realitzarem una base de dades per gestionar una pizzeria. Aquesta pizzeria vol mantenir un registre de les pizzes que ofereix, els ingredients que utilitza i la quantitat d'ingredients necessaris per preparar cada pizza. El teu objectiu és dissenyar un model de dades relacional per a aquesta aplicació.

## Requisits

Cada pizza té un nom.

Cada ingredient té un nom.

### Relacions

* Cada pizza pot tenir múltiples ingredients i s'ha de registrar la quantitat que inclou la pizza de cada un dels ingredients que la componen. Una pizza no pot tenir ingredients repetits.

* Cada ingredient pot estar associat a múltiples pizzes.

## Dissenya un model Entitat-Relació (ER) per a aquest sistema

Entitat `Pizza` amb els atributs:

* `ID_pizza`: Clau primària

* `Nom`

Entitat `Ingredient` amb els atributs:

* `ID_ingredient`: Clau primària

* `Nom`

Entitat `Composició`: Entre Pizza i Ingredient hi ha una relació molts a molts. Una pizza té múltiples ingredients i un ingredient pot estar present a diverses pizzes. Això es representa creant una taula intermèdia anomenada Composició.

* Té una clau primària composta per les claus foranes `ID_pizza` i `ID_ingredient` per evitar que es puguin repetir ingredients en una pizza.

* Té un atribut Quantitat per indicar la mesura de l'ingredient.

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/pizzeria.png)

## Converteix el model ER a un model relacional

## Crea les instruccions SQL per a la creació de les taules




---

**BIBLIOGRAFIA I WEBGRAFIA**

"ChatGPT", [chatgpt.com](https://chatgpt.com/)

"QuickDBD", [quickdatabasediagrams.com](https://www.quickdatabasediagrams.com/)

"w3 Schools", [w3schools.com](https://www.w3schools.com/sql/sql_examples.asp)

