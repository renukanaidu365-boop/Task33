// Task 33 - My Simple Node.js Server
// I wrote this to learn how backend works

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

// Create server
const server = http.createServer((req, res) => {
    console.log('Someone visited: ' + req.url);
    
    const url = req.url;
    
    // HOME route
    if (url === '/home' || url === '/') {
        fs.readFile(path.join(__dirname, 'public', 'home.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading home page');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }
    
    // ABOUT route
    else if (url === '/about') {
        fs.readFile(path.join(__dirname, 'public', 'about.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading about page');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }
    
    // CONTACT route
    else if (url === '/contact') {
        fs.readFile(path.join(__dirname, 'public', 'contact.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading contact page');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }
    
    // CSS file
    else if (url === '/style.css') {
        fs.readFile(path.join(__dirname, 'public', 'style.css'), (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end('CSS not found');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/css' });
                res.end(data);
            }
        });
    }
    
    // 404 - Page not found
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Page Not Found</h1><p>The page you are looking for does not exist.</p><a href="/home">Go Home</a>');
    }
});

// Start server
server.listen(port, () => {
    console.log('Server is running!');
    console.log('Go to: http://localhost:' + port + '/home');
});