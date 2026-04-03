const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// create aserver
const server = http.createServer((req, res) => {



    let filePath = '';

    // css
 if (req.url === '/style.css') {
    filePath = path.join(__dirname, 'style.css');
    res.statusCode = 200;

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.end('Error loading CSS');
        } else {
            res.setHeader('Content-Type', 'text/css');
            res.end(data);
        }
    });

    return; 
}
  // routing base on URL
    if (req.url === '/' || req.url === '/home') {
        filePath = path.join(__dirname, 'home.html');
        res.statusCode = 200;
    } 
else if (req.url === '/services') {
    filePath = path.join(__dirname, 'services.html');
    res.statusCode = 200;
}

 else if (req.url === '/about') {
        filePath = path.join(__dirname, 'about.html');
        res.statusCode = 200;
    } 
    else if (req.url === '/contact') {
        filePath = path.join(__dirname, 'contact.html');
        res.statusCode = 200;
    } 

    
 else {
        filePath = path.join(__dirname, '404error.html');
        res.statusCode = 404;
    }

    
    
    fs.readFile(filePath, 'utf-8', (err, data) => {

        
        if (err) {
            res.statusCode = 500;
            res.end('Internal Server Error');
        } 
        else {
            res.setHeader('Content-Type', 'text/html');
            res.end(data);
        }
    });
});


// server listen /
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
server.on('error', (err) => {
    console.log(' 404 Error:', err.message);
});