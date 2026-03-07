# Végpontok

## Teams

|végpont|metódus|Auth|CRUD|Leirás|
|-|-|-|-|-|
|/teams|GET|igen|read|Csoportok olvasása|
|/teams|POST|igen|create|Új csoport létrehozása|
|/teams/:id|PUT|igen|update|Csoport frissitése|
|/teams/:id|DELETE|igen|delete|Csoport törlése|

### Csoportok olvasása

*/api/teams GET

### Új csoport létrehozása

*/api/teams POST

```json

    {
        "name": "Kakasok",
        "city": "Szolnok",
        "league": "városi liga"  
    }

```

### Csoport frissitése

*/api/teams/2 PUT

```json
    {
        "id": 2,
        "name": "Kacsák",
        "city": "Szeged",
        "league": "megyei liga",
            
    }
```

### Csoport törlése

*/api/teams/2 DELETE

```json
    {
        "id": 2,
        "name": "Kacsák",
        "city": "Szeged",
        "league": "megyei liga",
            
    }
```

## Members

|végpont|metódus|Auth|CRUD|Leirás|
|-|-|-|-|-|
|/members|GET|igen|read|Tagok olvasása|
|/members|POST|igen|create|Új tag létrehozása|
|/members/:id|PUT|igen|update|Tag adatainak frissitése|
|/members/:id|DELETE|igen|delete|Tag törlése|

### Tagok olvasása

*/api/members GET

### Új tag létrehozása

*/api/members POST

```json

    {
        "teamId": 1,
        "fullName": "Pista",
        "position": "kapus" 
    }

```

### Tag adatainak frissitése

*/api/members/2 PUT

```json
    {
        "id": 2,
        "teamId": 2,
        "fullName": "Sándor Pál",
        "position": "csatár"
    }
```

### Tag törlése

*/api/members/2 DELETE

```json
    {
        "id": 2,
        "teamId": 2,
        "fullName": "Sándor Pál",
        "position": "csatár"
    }
```

