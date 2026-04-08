const { Builder, By } = require('selenium-webdriver');

const firefox = require('selenium-webdriver/firefox');

const chai = require('chai');

const {expect} = chai;

const path = require("path");

let totalTests = 0;
let passedTests = 0;

function parsePixels(value) {
    return parseFloat(value.replace('px', ''));
}

// Don't update. Uses an online page as URL
const fs = require('fs');
const data = fs.readFileSync('./test/activity.json');
const jsonData = JSON.parse(data);
let url = jsonData.url;

module.exports.activity = function(){
    describe(`landing page test`, function(){

        // add headless selenium setup
        // add test cases
        // add setup for score display
        
    })
}

