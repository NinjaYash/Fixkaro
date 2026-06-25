const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function capture() {
  const screenshotsDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
  }

  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  const routes = [
    { name: 'home', path: '/' },
    { name: 'services', path: '/services' },
    { name: 'book', path: '/book' },
    { name: 'dashboard', path: '/dashboard' },
    { name: 'login', path: '/login' },
  ];

  const baseUrl = 'http://localhost:5173';

  for (const route of routes) {
    const url = `${baseUrl}${route.path}`;
    console.log(`Navigating to ${url}...`);
    try {
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 10000 });
    } catch (e) {
      console.log(`Warning: Navigation to ${url} timed out or failed, waiting manually.`);
    }
    // Wait an extra 2 seconds to let React render / fetch data
    await wait(2000);
    
    const screenshotPath = path.join(screenshotsDir, `${route.name}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: false });
    console.log(`Saved screenshot to ${screenshotPath}`);
  }

  await browser.close();
  console.log('Done.');
}

capture().catch(console.error);
