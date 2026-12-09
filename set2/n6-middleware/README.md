# N6: Middleware and API Testing

Run from this activity folder:

```powershell
node index.js
```

Port 8002; in-memory resource: books.

| Method | URL | Meaning |
| --- | --- | --- |
| GET | /api/books | Get all items |
| GET | /api/books/:id | Get one or 404 |
| POST | /api/books | Create; returns 201 |
| PUT | /api/books/:id | Replace editable fields |
| DELETE | /api/books/:id | Remove an item |

POST/PUT JSON needs title and author. Invalid input returns 400.
Use the included Postman collection; data resets after restart.

Logger prints method, URL and time, then next() passes to the JSON-header middleware. Its next() runs the route. Test all five endpoints in Postman or Thunder Client yourself.
