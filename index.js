const http = require('http');

const server = http.createServer((req, res) => {
    req.writeHead(200, {'Content-Type': 'text/plain'});
    req.end('Hello from index.js!');
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});