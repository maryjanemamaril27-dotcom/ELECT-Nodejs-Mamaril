# N5: REST API

Run from this activity folder:

```powershell
node index.js
```

Port 8001; in-memory resource: books.

| Method | URL | Meaning |
| --- | --- | --- |
| GET | /api/books | Get all items |
| GET | /api/books/:id | Get one or 404 |
| POST | /api/books | Create; returns 201 |
| PUT | /api/books/:id | Replace editable fields |
| DELETE | /api/books/:id | Remove an item |

POST/PUT JSON needs title and author. Invalid input returns 400.
Use the included Postman collection; data resets after restart.
