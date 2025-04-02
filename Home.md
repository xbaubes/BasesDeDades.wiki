# <img src="https://raw.githubusercontent.com/wiki/xbaubes/BasesDeDades/.docsify/logo-icon.png" alt="Descripció" height="30"> Introducció a les Bases de Dades

Benvingut a aquesta wiki de ***Bases de Dades***! Aquest espai està dedicat a comprendre els conceptes fonamentals, les tecnologies i les pràctiques habituals relacionades amb el món de les bases de dades.

## 🧠 Què és una base de dades?

Una ***base de dades*** és un conjunt organitzat d'informació o dades estructurades, que normalment s'emmagatzema i s'accedeix electrònicament des d'un sistema informàtic. Permet ***emmagatzemar, consultar, actualitzar i eliminar*** informació de manera eficient.

### Les bases de dades permeten

- Guardar grans volums d'informació de forma estructurada.
- Consultar dades ràpidament.
- Modificar, eliminar o afegir informació de manera controlada.
- Compartir dades entre diferents usuaris o aplicacions.
- Garantir la seguretat, integritat i coherència de la informació.

### Exemples de dades que pot contenir una base de dades
- Informació d'usuaris d'una aplicació.
- Comandes d'una botiga en línia.
- Inventaris d'un magatzem.
- Notes d’estudiants en un sistema educatiu.

## 🗄️ Models de bases de dades

Hi ha diversos tipus de bases de dades segons com s'organitza la informació, però es poden classificar en dos grans categories:

- **[Relacionals](https://github.com/xbaubes/BasesDeDades/wiki/Bases-de-Dades-Relacionals)**: Organitzen la informació en taules amb files i columnes, fent servir SQL per gestionar relacions (ex: MySQL, PostgreSQL, [SQL Server](https://github.com/xbaubes/BasesDeDades/wiki/Microsoft-SQL-Server)).
- **[No relacionals / NoSQL](https://github.com/xbaubes/BasesDeDades/wiki/Bases-de-Dades-NoSQL)**: Guarden la informació en formats flexibles, com documents o claus-valor, i permeten escalar fàcilment (ex: MongoDB, Redis, Cassandra).

## 🧱 Estructura i components bàsics

Una base de dades relacional està formada per:

- **Taules**: Estructures on es guarden les dades en files i columnes.
- **Registres**: Cada fila d'una taula, amb la informació d'un element concret.
- **Camps o atributs**: Cada columna d'una taula, amb una característica específica.
- **Claus primàries i foranes**: Per identificar de manera única i relacionar dades entre taules.

## 🛠️ Tecnologies habituals

Algunes de les tecnologies que es tractaran en aquesta wiki inclouen:

- **[SGBD](https://github.com/xbaubes/BasesDeDades/wiki/Sistemes-de-Gesti%C3%B3-de-Bases-de-Dades)**: Programari que permet crear, gestionar i interactuar amb bases de dades.
- **[SQL](https://github.com/xbaubes/BasesDeDades/wiki/Sent%C3%A8ncies-SQL)**: Llenguatge de consulta estructurat per treballar amb bases de dades relacionals.
- **ORM**: Mecanismes com Entity Framework, Hibernate o Sequelize que faciliten la connexió entre aplicacions i bases de dades.

## 💾 Visualització offline de la wiki

Pots visualitzar la wiki del projecte **offline** seguint aquests passos:

**1. Clonar el repositori**

```bash
git clone https://github.com/xbaubes/BasesDeDades.wiki.git
```

**2. Requisits previs**

Cal tenir **Node.js** instal·lat al sistema.

**3. Instal·lació i execució**

Un cop dins del directori del projecte, executa:
```bash
npm install
npm run serve
```
Això instal·larà totes les dependències i iniciarà el servidor de desenvolupament.

**4. Accés a la wiki**

Obre el navegador i ves a la següent URL:
```
http://localhost:3000
```
I ja podràs consultar la wiki des del repositori local.

## 🎯 Objectius d'aquesta wiki

- Donar una visió clara dels conceptes bàsics i aprofundir en els conceptes avançats.
- Proporcionar exemples pràctics i codi real.
- Servir de referència per a estudiants, docents i desenvolupadors.

## 🔗 Primers passos

- **[Modelatge i Disseny de Bases de Dades](https://github.com/xbaubes/BasesDeDades/wiki/Disseny-de-Bases-de-Dades)**.

---
