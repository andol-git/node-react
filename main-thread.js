const http = require('http');

const server = http.createServer((req, res) => {
   if(req.url === '/') {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Welcome to the Home Page!');
   }
   else if(req.url === '/slow-page')    {
    let j = 0;
    for(let i=0; i< 60000000000; i++) {
        j++
    } 
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('This is the slow Page.');
  
   }
});

server.listen(8000, () => {
   console.log('Server is listening on port 8000');
});