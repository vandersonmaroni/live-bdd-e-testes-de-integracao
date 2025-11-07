const { setWorldConstructor, World } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');

class BrowserWorld extends World {
  constructor(options) {
    super(options);
  }

  async openBrowser() {
    this.browser = await puppeteer.launch({ headless: true });
    this.page = await this.browser.newPage();
  }

  async closeBrowser() {
    await this.browser.close();
  }
}

setWorldConstructor(BrowserWorld);