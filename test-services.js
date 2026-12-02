const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  // Start dev server in background
  const { spawn } = require('child_process');
  const devServer = spawn('npm', ['run', 'dev', '--', '--host', '0.0.0.0', '--port', '5173'], { 
    cwd: process.cwd(),
    stdio: 'ignore'
  });
  
  // Wait for server to start
  await new Promise(r => setTimeout(r, 3000));
  
  try {
    await page.goto('http://localhost:5173/services', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForSelector('#main', { timeout: 10000 });
    await page.screenshot({ path: 'services-screenshot.png', fullPage: true });
    console.log('Screenshot saved');
  } catch (e) {
    console.error('Error:', e.message);
  } finally {
    devServer.kill();
    await browser.close();
  }
})();
