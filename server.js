// Task 33 - Node.js HTTP Server with Routing
// I wrote this myself to learn backend development

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// Function to serve HTML files
function serveHTML(res, filePath) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            // If file not found, serve 404
            serve404(res);
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        }
    });
}

// Function to serve CSS files
function serveCSS(res, filePath) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('CSS not found');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.end(data);
        }
    });
}

// Custom 404 page
function serve404(res) {
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>404 - Page Not Found</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <h1>404 - Page Not Found</h1>
            <p>Oops! The page you are looking for does not exist.</p>
            <a href="/home">Go back to Home</a>
        </div>
    </body>
    </html>
    `;
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end(html);
}

// Create the server
const server = http.createServer((req, res) => {
    console.log(`Request received: ${req.url}`);
    
    const url = req.url;
    
    // Route handling
    if (url === '/home' || url === '/') {
        serveHTML(res, path.join(__dirname, 'public', 'home.html'));
    }
    else if (url === '/about') {
        serveHTML(res, path.join(__dirname, 'public', 'about.html'));
    }
    else if (url === '/contact') {
        serveHTML(res, path.join(__dirname, 'public', 'contact.html'));
    }
    else if (url === '/style.css') {
        serveCSS(res, path.join(__dirname, 'public', 'style.css'));
    }
    else {
        serve404(res);
    }
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Routes available:`);
    console.log(`  - http://localhost:${PORT}/home`);
    console.log(`  - http://localhost:${PORT}/about`);
    console.log(`  - http://localhost:${PORT}/contact`);
});