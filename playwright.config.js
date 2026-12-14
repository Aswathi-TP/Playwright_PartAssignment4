
const { expect, chromium } = require("@playwright/test");// This is a import

const config=({
  testdir:'./test',
  timeout:40*1000,
  expect:{
    timeout:5000,
  },
  reporter:'html',
  use:{
    browsername:'chromium',
    headless:false,
    launchOptions:{
      slowMo:1000
    }
  },
})
module.exports=config;
