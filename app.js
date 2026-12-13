const http = require('http');

const server = http.createServer((req, res) => {
    res.writehead(200, {'Content-Type': 'text/html'});
    res.end('<h1>Hello! Welcome to my Devops CI/CD Project.</h1><p>Automated deployment using Github Actions and Docker.</p>');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});



