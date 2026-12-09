// Full name: Majane [MARY JANE DG. MAMARIL]
// IV-BSIT C | N4 | 2026-11-22
const http = require('node:http');
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  let title = 'Majane';
  let message = '';
  let status = 200;
  switch (url) {
    case '/': message = 'Majane [MARY JANE DG. MAMARIL] - IV-BSIT C'; break;
    case '/about': title = 'About Me'; message = 'I am a fourth-year BS Information Technology student learning Node.js and web development.'; break;
    case '/contact': title = 'Contact'; message = 'You may contact me through our class communication channels.'; break;
    default: status = 404; title = 'Missing page'; message = 'Page not found';
  }

  res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title></head>
    <body><p>Majane [MARY JANE DG. MAMARIL] | IV-BSIT C | N4</p><h1>${title}</h1><p>${message}</p>
    <a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a><p>Status: ${status}</p></body></html>`);
});
server.on('error', error => console.log('Server error:', error.message));
if (require.main === module) server.listen(8000, () => console.log('Majane [MARY JANE DG. MAMARIL] | N4 running at http://localhost:8000'));
module.exports = server;
