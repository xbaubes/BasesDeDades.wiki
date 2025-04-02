![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/Microsoft-SQL-Server.png)

Microsoft SQL Server és un sistema de gestió de bases de dades relacionals desenvolupat per Microsoft, dissenyat per emmagatzemar i gestionar dades de manera segura i eficient, utilitzant SQL per a consultes i anàlisi.

## Instal·lació i configuració

Podem descarregar-lo des de la pàgina oficial:
https://www.microsoft.com/en-us/sql-server/sql-server-downloads

Disposa de les següents versions gratuïtes:

* **Developer**: Inclou totes les funcionalitats de la versió completa (Enterprise) per a ser usat exclusivament per desenvolupament, no és legal usar-la a producció.
* **Express**: Funcionalitats limitades en l'ús del processador, la RAM i la mida de la base de dades. Suficient per petits projectes i aplicacions.

Des de l'instal·lador **SQL Server Installation Center** instal·larem un nou SQL Server. Farem una instal·lació "Custom" de la versió Express.

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/ssic.png)

Algunes característiques de les quals us en recomano la configuració:
- Acceptem les actualitzacions de "Microsoft Update".
- A "Install Rules" ens indica que per poder-se connectar externament al nostre SQL Server hauríem d'obrir ports, a l'utilitzar-lo com a entorn de desenvolupament no serà necessari obrir-los.
- "Instance Configuration": Assignem un nom a la instància de SQL Server que estem instal·lant. Una instància de SQL Server és una instal·lació independent del motor de bases de dades, que permet executar múltiples servidors SQL en un mateix equip amb configuracions i bases de dades separades.
- "Database Engine Configuration": A la pestanya "Server Configuration" seleccionem "Mixed Mode", això ens permetrà crear usuaris a la base de dades. També crearà l'usuari System Administrator (sa).

<!--
password:
xavier
-->

## Terminal

Al finalitzar la instal·lació en provarem el funcionament des de la terminal amb **sqlcmd**.
sqlcmd és una eina de línia de comandes de SQL Server que permet executar instruccions i scripts SQL directament des del terminal o la consola.

Obrim el PowerShell i introduïm les següents comandes.

- Mostra l'ajuda i les opcions disponibles per sqlcmd:
```bash
sqlcmd -?
```

- Connexió a un servidor SQL específic.

Sintaxi de la comanda: `sqlcmd -S NOM_DEL_SERVIDOR -U NOM_USUARI -P CONTRASENYA_USUARI`.

Com que usem una instància, en lloc de posar únicament el servidor indicarem la instància concreta: "servidor\nom de la instància". Per exemple:
```bash
sqlcmd -S localhost\SQLExpress -U sa -P 12345
```

- Comprova la versió SQL Server del servidor:
```bash
SELECT @@VERSION;
GO
```

GO és una instrucció específica de SQL Server que indica el final d'un lot de comandes SQL. Permet l'execució d'aquestes comandes com a grup, facilitant així la gestió de transaccions i el processament de les ordres SQL. Un cop es llegeix la instrucció GO totes les comandes prèvies queden executades, si es produeix un error en comandes posteriors les comandes ja executades no es reverteixen.

Creem una base de dades i mostrem totes les que existeixen per validar-ne la creació:
```bash
CREATE DATABASE DBdesdeCMD;
GO
SELECT name FROM sys.databases;
GO
```

## SQL Server Management Studio

Per poder treballar amb interfície gràfica, des de l'instal·lador d'SQL Server, instal·lem **SQL Server Management Studio**.

Finalitzada la instal·lació l'obrim i ens identifiquem. Podem identificar-nos usant "Windows Authenticaction" usant el nostre usuari del sistema operatiu o "SQL Server Authentication" amb l'usuari sa que hem creat durant la instal·lació.

Cal desactivar la verificació SSL per la connexió a SQL Server, ja que no tenim certificat:

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/SSLverification.png)

Així podem crear de forma gràfica una base de dades, i un cop creada podem crear-ne les taules gràficament o podem usar instruccions SQL:

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/createDB.png)
![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/useSQLtables.png)

Després d'un canvi clicka  "Refresh" i veuràs les bases de dades i taules creades.
També pots revisar-les amb SQL:
```sql
SELECT * FROM INFORMATION_SCHEMA.TABLES;
```
Aquesta comanda standard d'SQL recupera informació sobre totes les taules i vistes de la base de dades actual, incloent-hi els noms de les taules, els esquemes i el tipus d'objecte.

### Creació de la base de dades i comandes bàsiques SQL

**1. Crear la Base de Dades**
```sql
-- Crear la base de dades
CREATE DATABASE Geografia;
GO
-- Seleccionar la base de dades
USE Geografia;
GO
```

**2. Crear les Taules**
```sql
-- Crear la taula Països
CREATE TABLE Paisos (
    ID_Pais INT IDENTITY(1,1) PRIMARY KEY,
    Nom NVARCHAR(100) NOT NULL,
    Poblacio BIGINT,
    Area INT
);
GO
-- Crear la taula Muntanyes
CREATE TABLE Muntanyes (
    ID_Muntanya INT IDENTITY(1,1) PRIMARY KEY,
    Nom NVARCHAR(100) NOT NULL,
    Altura INT,
    ID_Pais INT,
    FOREIGN KEY (ID_Pais) REFERENCES Paisos(ID_Pais)
);
GO
```

**3. Afegir dades a les Taules**
```sql
-- Afegir paisos
INSERT INTO Paisos (Nom, Poblacio, Area) VALUES
('Espanya', 47450795, 505992),
('França', 65273511, 551695),
('Itàlia', 60244646, 301340),
('Estats Units', 331002651, 9372610),
('Xina', 1439323776, 9596961),
('Japó', 126476461, 377975),
('Pakistan', 220892331, 881913); 
GO
-- Afegir muntanyes
INSERT INTO Muntanyes (Nom, Altura, ID_Pais) VALUES
('Mont Blanc', 4807, 2),
('Everest', 8848, 5),
('K2', 8611, 7),
('Pica d’Estats', 3143, 1),
('Makalu', 8485, 5),
('Vinson', 4892, 7),
('Mont Fuji', 3776, 6);
GO
```
En lloc de fer servir identificadors numèrics autoincrementals, podem utilitzar UUIDs (Identificadors Únics Universals) per tal de millorar la seguretat, evitar col·lisions entre registres en entorns distribuïts i reduir la dependència de la base de dades a l'hora de generar identificadors únics.
[Exemple amb UUID](https://docs.google.com/document/d/1ChHDQryAwZpQgkQqnsM2G55Owa7XqcT4q0zQrsuxZhM/edit?usp=sharing).

### Visualització de les dades

Si des del menú de l'esquerre expandim el contingut de la base de dades Geografia podrem accedir a l'eina per la generació de diagrames: "Database Diagrams":

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/diagram-geografia.png)

Per veure ràpidament el contingut d'una taula podem usar "Select Top 1000 Rows" fent click dret sobre la taula. Aquest ordre genera una consulta SQL per mostrar les primeres 1000 files d'una taula":

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/viewTable-geografia.png)
![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/showResults-geografia.png)

## SQL Server Configuration Manager

És una eina administrativa proporcionada per Microsoft SQL Server que serveix per gestionar i configurar els components del servidor SQL. Per exemple, ens permet gestionar els serveis SQL Server, iniciant-los, aturant-los, pausant-los o reiniciant-los.

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBD/Relacionals/Microsoft-SQL-Server/sscm.png)

## Connexió amb aplicacions

Integrant una base de dades a una aplicació podem enviar consultes SQL des de l'aplicació i gestionar-ne les respostes.

[Com connectar una base de dades SQL a una aplicació](https://docs.google.com/document/d/1pmOFSM0yrI08nYcjvvRme80_DormJLtqI_0SFT501Sw/edit?usp=sharing).

---

**ACTIVITATS**

Per dur a terme les activitats hauràs d'investigar pel teu compte.

**1. Configurar la seguretat i les opcions d'accés**

Crea un nou usuari SQL Server de nom "userGeografia".

Configura el nou usuari amb permisos de lectura i escriptura únicament per la base de dades Geografia.

Identifica't amb el nou usuari creat i verifica'n els permisos:
* Per demostrar que té permisos de lectura mostra les taules.
* Per demostrar que té permisos d'escriptura fes una inserció a una de les taules de la base de dades Geografia.
* Demostra que no pot accedir a la informació d'altres bases de dades.

---

**BIBLIOGRAFIA I WEBGRAFIA**

"SQLSERVER TUTORIAL.NET", [sqlservertutorial.net](https://www.sqlservertutorial.net/)

"tutorialspoint", [tutorialspoint.com](https://www.tutorialspoint.com/ms_sql_server/index.htm)

---
