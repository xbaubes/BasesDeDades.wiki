El disseny de bases de dades és un procés estructurat que inclou la recopilació de requisits i el modelatge conceptual i lògic. El seu objectiu és crear una estructura eficient i flexible que pugui gestionar les dades de manera efectiva, garantint la integritat i l'accessibilitat de la informació.

Com a model d'exemple, realitzarem una base de dades per gestionar una pizzeria. Aquesta pizzeria vol mantenir un registre de les pizzes que ofereix, els ingredients que utilitza i la quantitat d'ingredients necessaris per preparar cada pizza. El teu objectiu és dissenyar un model de dades relacional per a aquesta aplicació.

## Requisits

Cada pizza té un nom.

Cada ingredient té un nom.

Relacions:

* Cada pizza pot tenir múltiples ingredients i s'ha de registrar la quantitat que inclou la pizza de cada un dels ingredients que la componen. Una pizza no pot tenir ingredients repetits.

* Cada ingredient pot estar associat a múltiples pizzes.

## Model Entitat-Relació (ER) per a aquest sistema

Entitat `Pizza` amb l'atribut `Nom`.

Entitat `Ingredient` amb l'atribut `Nom`.

Entre Pizza i Ingredient hi ha una relació molts a molts anomenada `Composició`: Una pizza té múltiples ingredients i un ingredient pot estar present a diverses pizzes. Aquesta relació té un atribut `Quantitat` per indicar la mesura de l'ingredient.

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/Disseny/pizzeria.png)

## Conversió del model ER a un model relacional

Transformem les entitats, les relacions i els atributs del model ER en taules de base de dades.

**Pizza**
* `ID_pizza` (Clau Primària)
* Nom

**Ingredient**
* `ID_ingredient` (Clau Primària)
* Nom

**Composició**
> Entre Pizza i Ingredient hi ha una relació molts a molts. Això es representa creant una taula intermèdia anomenada Composició.
* `ID_pizza` (Clau Primària, Clau Forana referenciant Pizza)
* `ID_ingredient` (Clau Primària, Clau Forana referenciant Ingredient)
> Té una clau primària composta per les claus foranes ID_pizza i ID_ingredient per evitar que es puguin repetir ingredients en una mateixa pizza.
* Quantitat

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/pizzeria.png)

## [Instruccions SQL per a la creació de les taules](https://github.com/xbaubes/BasesDeDades/wiki/Sent%C3%A8ncies-SQL)

---

### ACTIVITATS

Per fer el diagrama del model ER pots usar eines online gratuïtes com: 

* [Draw.io](https://www.drawio.com/)

* [Lucidchart](https://www.lucidchart.com/)

---

### BIBLIOGRAFIA I WEBGRAFIA

"ChatGPT", [chatgpt.com](https://chatgpt.com/)

"Lucidchart", [lucidchart.com](https://www.lucidchart.com/pages/es/tutorial-de-estructura-y-diseno-de-bases-de-datos)

"QuickDBD", [quickdatabasediagrams.com](https://www.quickdatabasediagrams.com/)

"SQL For Dummies", [dummies.com](https://www.dummies.com/article/technology/programming-web-design/sql/how-to-design-a-sql-database-160840/)

"w3 Schools", [w3schools.com](https://www.w3schools.com/sql/sql_examples.asp)
