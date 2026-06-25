const http = require('http');
const PORT = 8080;
const VERSION = 'v1.0.0';

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end(`Hello from GitOps App - ${VERSION}\n`);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
