# Végpontok

## Books

|végpont|metódus|Auth|CRUD|Leirás|
|-|-|-|-|-|
|/books|GET|igen|read|Könyvek lekérése|
|/books|POST|igen|create|Új könyv felvitele|
|/books/:id|PUT|igen|update|Könyv frissitése|
|/books/:id|DELETE|igen|delete|Könyv törlése|

### Könyvek lekérdezése

*/api/books GET

### Új könyv felvétele

*/api/books POST

```json

{
            "id": 1,
            "name": "Kakasok",
            "city": "Szolnok",
            "league": "városi liga"
            
        },
        {
            "id": 2,
            "name": "Kacsák",
            "city": "Szeged",
            "league": "megyei liga",
            
        },

        {
            "id": 1,
            "teamId": 1,
            "fullName": "Pista",
            "position": "kapus",
            "createdAt": "2026-03-05T16:39:03.293Z",
            "updatedAt": "2026-03-05T16:39:03.293Z"
        },
        {
            "id": 2,
            "teamId": 2,
            "fullName": "Sándor",
            "position": "csatár",
            "createdAt": "2026-03-05T16:39:03.293Z",
            "updatedAt": "2026-03-05T16:39:03.293Z"
        },


```

### Könyv frissitése

*/api/books/2 PUT

ugyanaz mint a postnál


### Könyv törlése

*/api/books/2 DELETE


##Customerts

ua mint fent átmásolni