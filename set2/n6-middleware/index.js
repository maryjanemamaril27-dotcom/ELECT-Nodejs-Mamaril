// Full name: Majane [MARY JANE DG. MAMARIL]
// IV-BSIT C | N6 | 2026-11-22
const http = require('node:http');
let books = [
  {
    "id": 1,
    "title": "River Stories",
    "author": "M. Lim"
  },
  {
    "id": 2,
    "title": "The Open Road",
    "author": "J. Cruz"
  },
  {
    "id": 3,
    "title": "Morning Pages",
    "author": "R. Tan"
  }
];
let nextId = 4;

function reply(response, status, data) {
  // Header is set by middleware.
  response.statusCode = status;
  response.end(JSON.stringify(data));
}

function valid(data) {
  return data && typeof data === 'object' && !Array.isArray(data) && typeof data.title === 'string' && data.title.trim() && typeof data.author === 'string' && data.author.trim();
}

// Read a small JSON body, then continue with the supplied callback.
function readBody(request, response, done) {
  let text = '';
  let tooLarge = false;
  request.setEncoding('utf8');
  request.on('data', chunk => {
    if (tooLarge) return;
    text += chunk;
    if (text.length > 10000) {
      tooLarge = true;
      reply(response, 413, { message: 'Body too large' });
    }
  });
  request.on('end', () => {
    if (tooLarge) return;
    let data;
    try { data = JSON.parse(text); }
    catch { return reply(response, 400, { message: 'Invalid JSON' }); }
    if (!valid(data)) return reply(response, 400, { message: 'Supply valid title and author fields' });
    done({ title: data.title.trim(), author: data.author.trim() });
  });
  request.on('error', () => {
    if (!response.writableEnded) reply(response, 400, { message: 'Request could not be read' });
  });
}

function route(request, response) {
  const path = new URL(request.url, 'http://localhost').pathname;
  const match = /^\/api\/books(?:\/(\d+))?\/?$/.exec(path);
  if (!match) return reply(response, 404, { message: 'Unknown endpoint' });
  const id = match[1] ? Number(match[1]) : null;
  if (id !== null && (!Number.isInteger(id) || id < 1)) return reply(response, 404, { message: 'Invalid item ID' });
  const index = books.findIndex(item => item.id === id);
  switch (request.method) {
    case 'GET': {
      if (id === null) return reply(response, 200, books);
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      return reply(response, 200, books[index]);
    }
    case 'POST': {
      if (id !== null) return reply(response, 405, { message: 'POST uses the collection URL' });
      return readBody(request, response, data => {
        const item = { id: nextId++, ...data };
        books.push(item);
        reply(response, 201, item);
      });
    }
    case 'PUT': {
      if (id === null) return reply(response, 405, { message: 'PUT requires an ID' });
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      return readBody(request, response, data => {
        books[index] = { id, ...data };
        reply(response, 200, books[index]);
      });
    }
    case 'DELETE': {
      if (id === null) return reply(response, 405, { message: 'DELETE requires an ID' });
      if (index < 0) return reply(response, 404, { message: 'Item not found' });
      const removed = books.splice(index, 1)[0];
      return reply(response, 200, { message: 'Deleted', item: removed });
    }
    default: reply(response, 405, { message: 'Method not supported' });
  }
}
function logRequest(request, response, next) {
  const entry = `${request.method} ${request.url} at ${new Date().toISOString()}`;
  console.log(entry);
  next();
}
function useJson(request, response, next) {
  response.setHeader('Content-Type', 'application/json');
  next();
}
function handle(request, response) {
  logRequest(request, response, function () {
    useJson(request, response, function () { route(request, response); });
  });
}
const server = http.createServer(handle);
server.on('error', error => console.log('Server error:', error.message));
if (require.main === module) server.listen(8002, () => console.log('Majane [MARY JANE DG. MAMARIL] | IV-BSIT C | N6 | http://localhost:8002'));
module.exports = server;
