const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { expect } = require('chai');

Before(async function () {
  await this.openBrowser();
});

After(async function () {
  await this.closeBrowser();
});

Given('I am on the login page', async function () {
  await this.page.goto('http://localhost:3000');
});

When('I fill in the {string} field with {string}', async function (field, value) {
  const selector = `#${field.toLowerCase()}`;
  await this.page.type(selector, value);
});

When('I click the {string} button', async function (buttonText) {
  await this.page.click('#login-button');
});

Then('I should be redirected to the main dashboard page', async function () {
  await this.page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 10000 });
  const url = this.page.url();
  expect(url).to.include('/dashboard.html');
});