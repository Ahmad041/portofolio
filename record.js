const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = '.' + req.url;
    if (filePath == './') filePath = './index.html';
    const extname = path.extname(filePath);
    let contentType = 'text/html';
    switch (extname) {
        case '.js': contentType = 'text/javascript'; break;
        case '.css': contentType = 'text/css'; break;
    }
    fs.readFile(filePath, (error, content) => {
        if (error) { res.writeHead(404); res.end(); }
        else { res.writeHead(200, { 'Content-Type': contentType }); res.end(content, 'utf-8'); }
    });
});

server.listen(8080, async () => {
    console.log("Server running. Launching browser...");
    const browser = await chromium.launch();
    const context = await browser.newContext({
        recordVideo: { dir: 'videos/', size: { width: 1280, height: 720 } },
        viewport: { width: 1280, height: 720 }
    });
    const page = await context.newPage();
    await page.goto('http://localhost:8080/');
    
    // Wait for initial animation
    await page.waitForTimeout(2000);
    
    // Scroll down slowly
    for (let i = 0; i < 6; i++) {
        await page.mouse.wheel(0, 500);
        await page.waitForTimeout(1500);
    }
    
    await context.close();
    await browser.close();
    server.close();
    console.log("Recording finished.");
});
