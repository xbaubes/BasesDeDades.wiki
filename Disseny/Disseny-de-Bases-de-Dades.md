El disseny de bases de dades és un procés estructurat que inclou la recopilació de requisits i el modelatge conceptual i lògic. El seu objectiu és crear una estructura eficient i flexible que pugui gestionar les dades de manera efectiva, garantint la integritat i l'accessibilitat de la informació.

Com a model d'exemple, realitzarem una base de dades per gestionar una pizzeria. Aquesta pizzeria vol mantenir un registre de les pizzes que ofereix, els ingredients que utilitza i la quantitat d'ingredients necessaris per preparar cada pizza. El teu objectiu és dissenyar un model de dades relacional per a aquesta aplicació.

## Requisits

Cada pizza té un nom.

Cada ingredient té un nom.

Relacions:

* Cada pizza pot tenir múltiples ingredients i s'ha de registrar la quantitat que inclou la pizza de cada un dels ingredients que la componen. Una pizza no pot tenir ingredients repetits.

* Cada ingredient pot estar associat a múltiples pizzes.

## Model Entitat-Relació (ER)

Entitat `Pizza` amb l'atribut `Nom`.

Entitat `Ingredient` amb l'atribut `Nom`.

Entre Pizza i Ingredient hi ha una relació molts a molts anomenada `Composició`: Una pizza té múltiples ingredients i un ingredient pot estar present a diverses pizzes. Aquesta relació té un atribut `Quantitat` per indicar la mesura de l'ingredient.

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/Disseny/er-pizzeria.png)

## Conversió del model ER a un model relacional

Transformem les entitats, les relacions i els atributs del model ER en taules de base de dades.

**Pizza**
* `ID_pizza` (Clau Primària)
* Nom

**Ingredient**
* `ID_ingredient` (Clau Primària)
* Nom

**Composició**
> Entre Pizza i Ingredient hi ha una relació molts a molts. Això es converteix en una taula intermèdia anomenada Composició que conté les referències a les taules Pizza i Ingredient.
En una relació "un a molts" la referència a la taula "un" es guarda com a clau forana al costat "molts" de la relació.
* `ID_pizza` (Clau Primària, Clau Forana referenciant Pizza)
* `ID_ingredient` (Clau Primària, Clau Forana referenciant Ingredient)
> Té una clau primària composta per les claus foranes ID_pizza i ID_ingredient per evitar que es puguin repetir ingredients en una mateixa pizza, ja que la clau primària ha de ser única.
* Quantitat

![Pizzeria](https://github.com/xbaubes/BasesDeDades/wiki/SentenciesSQL/pizzeria.png)

## Instruccions SQL per a la creació de les taules

Trobaràs la conversió d'aquest model a l'apartat [SQL](https://github.com/xbaubes/BasesDeDades/wiki/Sent%C3%A8ncies-SQL).

---

Per crear els diagrames requerits a cada activitat, pots usar eines online gratuïtes com: 

* [Draw.io](https://www.drawio.com/)

* [Lucidchart](https://www.lucidchart.com/)

**ACTIVITATS**

1. **Pizzeria:** Modifiquem el model ER de la Pizzeria. Volem poder registrar la mida de la pizza. Com ho faríem? Quina relació tindria amb Pizza? I si volem tenir un preu diferent segons pizza i mida?

2. **Empresa:** Volem tenir un control dels treballadors d'una empresa. Hem de poder guardar quin és el cap de cada un dels treballadors i, de cada cap, tots els treballadors que depenen d'ell. De cada treballador emmagatzemarem el seu DNI, el número de la seguretat social, el seu nom i la categoria a què pertany. Cada categoria té associat un sou base. Un treballador només pot pertànyer a una categoria. Crea el model ER i el model relacional.

3. **Lliga professional de futbol:** Converteix aquest model ER a relacional i fes-ne les instruccions SQL per crear-ne la base de dades:

![Lliga](https://github.com/xbaubes/BasesDeDades/wiki/Disseny/lliga.png)

Amb aquest disseny es pot saber els partits concrets que un jugador ha disputat? Es pot saber amb quin equip jugava una temporada concreta? Justifica-ho.

Amb aquest disseny es pot saber els partits concrets que un equip ha disputat? Un equip podria disputar partits a diferents divisions una mateixa temporada? Justifica-ho. 

4. **Biblioteca:** Dissenya una base de dades relacional per gestionar el sistema d'una biblioteca. La base de dades ha de ser capaç de gestionar llibres, usuaris, préstecs i el personal de la biblioteca.

Crea les instruccions SQL necessàries per a la creació de les següents taules:
* Llibres: Cada llibre té un títol, un autor, un gènere, una data de publicació i un identificador únic (ISBN).
* Usuaris: Els usuaris tenen un nom, una adreça, un telèfon i un identificador únic.
* Préstecs: Els préstecs relacionen els usuaris amb els llibres que demanen en préstec, amb data de préstec i de devolució.
* Personal: El personal de la biblioteca té un nom, una funció (ex. bibliotecari, auxiliar) i un identificador únic.

Usa SQL per omplir les taules amb dades i redacta consultes SQL per efectuar les següents operacions:
* Recuperar tots els llibres de la biblioteca.
* Trobar els llibres que un usuari específic (ID=1) s'ha endut com a préstec.
* Mostrar els usuaris que han demanat en préstec més de 5 llibres. Agrupa per usuari amb `GROUP BY` i filtra'n els resultats amb `HAVING`.
* Actualitzar la data de devolució d'un préstec específic (ID=1) amb data d'avui. Pots usar `CURRENT_DATE`.

5. **Cadena de botigues:** Dissenya una base de dades per a una cadena de botigues que opera en diverses ubicacions. Aquesta base de dades ha de gestionar tant els proveïdors com els productes que ofereixen, així com les vendes i l'inventari a cada botiga.

La base de dades ha de ser capaç de gestionar:
* Proveïdors: emmagatzema informació com el nom del proveïdor, dades de contacte, tipus de productes oferts, condicions de pagament i historial de comandes.
* Productes: inclou detalls com el nom del producte, descripció, categoria, preu, i el proveïdor associat. També ha de gestionar informació sobre l'inventari actual a cada botiga.
* Botigues: emmagatzema informació sobre les diferents ubicacions de la cadena, incloent-hi l'adreça, el gerent, i l'inventari disponible.
* Comandes: gestiona les comandes realitzades a cada botiga, incloent-hi informació sobre el producte comprat, la quantitat, el preu total, i la data de la comanda.
* Vendes: registra les transaccions de vendes, incloent-hi el producte venut, la botiga, la data de venda, el preu de venda, i el client (si s'aplica).

Implementa les següents consultes:
* Mostra l'estoc de productes en cada botiga, les vendes totals per període, i el rendiment dels proveïdors.
* Identifica productes amb baixa rotació, i gestiona les comandes de reposició automàtiques basades en nivells mínims d'inventari.
* Analitza les tendències de venda per botiga i per producte, ajudant a la presa de decisions estratègiques.

Dissenya el model ER i el model relacional. Crea i omple les taules amb SQL i fes les consultes SQL requerides.

<!--
Optimització i Indexos:
Proposa indexos per millorar el rendiment en les consultes més freqüents.

Seguretat i Permisos:
Descriu com garantir la seguretat de les dades i defineix els permisos d'accés per a usuaris com bibliotecaris i usuaris.
-->

---

**BIBLIOGRAFIA I WEBGRAFIA**

Boada, Miquel

"ChatGPT", [chatgpt.com](https://chatgpt.com/)

"QuickDBD", [quickdatabasediagrams.com](https://www.quickdatabasediagrams.com/)

"Lucidchart", [lucidchart.com](https://www.lucidchart.com/pages/es/tutorial-de-estructura-y-diseno-de-bases-de-datos)

"SQL For Dummies", [dummies.com](https://www.dummies.com/article/technology/programming-web-design/sql/how-to-design-a-sql-database-160840/)

"w3 Schools", [w3schools.com](https://www.w3schools.com/sql/sql_examples.asp)
