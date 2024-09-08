![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/Microsoft-SQL-Server.png)

## Instal·lació i configuració

Podem descarregar-lo des de la pàgina oficial:
https://www.microsoft.com/en-us/sql-server/sql-server-downloads

Diferents versions gratuïtes
Developer: Inclou totes les funcionalitats de la versió completa (Enterprise) per a ser usat exclusivament per desenvolupament, no és legal usar-la a producció.
Express: Funcionalitats limitades en l'ús del processador, la RAM i la mida de la base de dades. Suficient per petits projectes i aplicacions.



Farem una instal·lació "Custom".

instal·lador "SQL Server Installation Center"
Algunes característiques de les que us en recomano la configuració:
- Acceptem les actualitzacions de "Microsoft Update".
- A "Install Rules" ens indica que per poder-se connectar externament al nostre SQL Server hauríem d'obrir ports, al utilitzar-lo com a entorn de desenvolupament no serà necessari obrir-los.
- "Instance Configuration": Indiquem el nom de la instància de SQL Server que estem instal·lant. Una instància de SQL Server és una instal·lació independent del motor de bases de dades, que permet executar múltiples servidors SQL en un mateix equip amb configuracions i bases de dades separades.
- "Database Engine Configuration": A la pestanya "Server Configuration" seleccionem "Mixed Mode", això ens premetrà crear usuaris a la base de dades. També crearà l'usuari System Administrator (sa).

<!--
password:
xavier
-->

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/ssic.png)





sqlcmd és una eina de línia de comandes de SQL Server que permet executar instruccions i scripts SQL directament des del terminal o la consola.



Instal·lem SQL Server des de l'
Instal·lar "SQL Server Management Studio".
amb interfície gràfica

Cal desactivar la verificació SSL per la connexió a SQL Server ja que no tenim certificat:

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/SSLverification.png)

SQL Server Configuration Manager
És una eina administrativa proporcionada per Microsoft SQL Server que serveix per gestionar i configurar els components del servidor SQL. Per exemple, ens permet gestionar els serveis SQL Server, iniciant-los, aturant-los, pausant-los o reiniciant-los.

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/sscm.png)


![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/createDB.png)
![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/useSQLtables.png)

clicka  "Refresh" i veuràs les taules creades
també pots revisar-les amb sql:
SELECT * FROM INFORMATION_SCHEMA.TABLES;

proporciona un llistat exhaustiu de totes les taules i vistes presents a la base de dades actual. Aquesta instrucció recupera informació com el nom de la base de dades (TABLE_CATALOG), l'esquema al qual pertany cada taula o vista (TABLE_SCHEMA), el nom de l'objecte (TABLE_NAME), i el tipus d'objecte (TABLE_TYPE), indicant si és una taula (BASE TABLE) o una vista (VIEW). Així, aquesta consulta és útil per obtenir una visió general de l'estructura de la base de dades, facilitant la comprensió de quins objectes estan disponibles i la seva organització.
És una comanda standard SQL.

sqlcmd:
```bash
sqlcmd -?
mostra l'ajuda i les opcions disponibles per a la línia de comandes sqlcmd

Comprova la versió SQL Server del servidor:
sqlcmd -S NOM_DEL_SERVIDOR\INSTÀNCIA -U NOM_USUARI -P CONTRASENYA
per exemple:
sqlcmd -S localhost\SQLExpress -U sa -P 12345 -Q "SELECT @@VERSION"

com que usem una instància fem: servidor\nom de la instància

usem comandes SQL:
sqlcmd -S localhost\SQLExpress -U sa -P 12345

CREATE DATABASE DBdesdeCMD;
GO
SELECT name FROM sys.databases;
GO
```

Hem d'indicar el 
Podem identificar-nos usant "Windows Authenticaction" usant el nostre usauri del sistema operatiu o "SQL Server Authentication" amb l'uasuari sa que hem creat durant la instal·lació.


## Creació de la base de dades i comandes bàsiques SQL

Per aquestes comandes d'exemple utilitzarem GO. GO és una instrucció específica de SQL Server que indica el final d'un lot de comandes SQL. Permet l'execució d'aquestes comandes com a grup, facilitant així la gestió de transaccions i el processament de les ordres SQL.

### 1. Crear la Base de Dades
```sql
-- Crear la base de dades
CREATE DATABASE Geografia;
GO
-- Seleccionar la base de dades
USE Geografia;
GO
```

### 2. Crear les Taules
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

### 3. Afegir dades a les Taules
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

Si des del menú de l'esquerre expandim el contingut de la base de dades Geografia podrem accedir a l'eina per la generació de diagrames: "Database Diagrams"

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/diagram-geografia.png)

Per veure ràpidament el contingut d'una taula podem usar "Select Top 1000 Rows" fent click dret sobre la taula. Aquest ordre genera una consulta SQL per mostrar les primeres 1000 files d'una taula"

![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/viewTable-geografia.png)
![MicrosoftSQLServer](https://github.com/xbaubes/BasesDeDades/wiki/SGBDR/showResults-geografia.png)

---

**BIBLIOGRAFIA I WEBGRAFIA**

"SQLSERVER TUTORIAL.NET", [sqlservertutorial.net](https://www.sqlservertutorial.net/)

"tutorialspoint", [tutorialspoint.com](https://www.tutorialspoint.com/ms_sql_server/index.htm)
