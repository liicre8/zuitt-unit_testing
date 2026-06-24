//Selenium Builder allows us to create the selenium webdriver which will check our pages

const {Builder, By} = require('selenium-webdriver');

//Builder essentially sets up the environment needed to control a web browser
//By lets us find elements on a web page

//firefox allows us to set our simulated browser as firefox
const firefox = require('selenium-webdriver/firefox');

//path is a built in module that helps you work with the file and directory paths easily
const path = require("path");

//Test performance custom indicators
let totalTests = 0;
let passedTests = 0;

const chai = require("chai");

const {expect} = chai;


//takes a string value and removes the 'px' suffix, converting it to a numeric value using parseFloat()
function parsePixels(value){

	return parseFloat(value.replace('px',''))

}




//We will use an anonymous function with the keyword "function" because we will use "this" keyword
describe('profile page test', function(){

	//Initialize a driver variable where will save our selenium webdriver
	let driver;

	//this.timeout(30000) is added to allow our tests to wait for at least 30 seconds for our webdriver to analyze the page before considering error or failure


	this.timeout(30000);

	//Headless Selenium
	    //This is used for configuring Firefox-specific browser settings and preferences.
	const options = new firefox.Options();
	    //The headless() method sets the browser to run in headless mode. Headless mode allows browser operation without a graphical user interface (GUI).
	options.headless();
	/* 
        'browser.download.manager.showWhenStarting is set to false, preventing the download manager window from showing when a download starts.

        browser.download.manager.useWindow is also set to false, indicating that the download manager should not use a separate window. 
    */
	options.setPreference('browser.download.manager.showWhenStarting',false);
	options.setPreference('browser.download.manager.useWindow',false);

	//path.join() joins multiple paths into one path or string

	const filePath = path.join(__dirname,'..','src','index.html');
	const url = `file://${filePath}`

	//before() is typically used to run setup tasks or code before executing a suite of tests or a specific test case

	before(async function(){

		//Builder() is used by Selenium to create a webdriver which we can then configure
		//forBrowser() let us specify the browser which we want to create the webdriver
		//build() finalizes the configuration set by the Builder() and creates the webdriver in the specified browser, we can add additional settings

		//The .setFirefoxOptions(options) method is used in Selenium WebDriver to set specific options or configurations for the Firefox browser.
        //In our case, to make our selenium use a headless version of the Firefox browser.
		driver = await new Builder().forBrowser('firefox').setFirefoxOptions(options).build()
	})

	//beforeEach() runs a function before each test case
	beforeEach(function(){

		//increment the totalTests variable for each test case
		totalTests++


	})


	afterEach(function(){

		if(this.currentTest.state === "passed"){
			passedTests++;
		}


	})


	it('Page has h1 elements', async function(){

		//driver.get allows the webdriver to open the browser and navigate to the given page/url/file
		//get() takes either an online url or local file PATH to a web page

		await driver.get(url);
		//const h1Collection = await driver.findElements(By.css('h1'))
		//search and collect all 'h1' elements on the page using the CSS selector 'h1' and after finding elements with h1 element type, it is returned as an array 
		//By.css() is used to locate elements using CSS notations

		const h1Collection = await driver.findElements(By.css('h1'))

		//to.be.at.least() - is an assertion in chai which allows us to cmpare values with >= (Greater than or Equal to)

		// equal() ===
		// least() >=

		expect(h1Collection.length).to.be.at.least(1)

	})

	it('Page has first h1 element font-size at least 30px', async function(){

		await driver.get(url);
		const h1Collection = await driver.findElements(By.css('h1'))

		//getCssValue(<cssProperty>) retrieves the value of a specified CSS property applied to a web element
		//const fontSize = await h1Collection[0].getCssValue('font-size');
		//equal is more restrictive than least()
		//expect(fontSize).to.be.equal("32px")

		const fontSize = await h1Collection[0].getCssValue('font-size').then(parsePixels);
		//console.log(fontSize)
		//equal is more restrictive than least()
		expect(fontSize).to.be.at.least(30)


	})

	it('Page h1 margin-top is at least 30px', async function(){

		await driver.get(url);
		const h1Collection = await driver.findElements(By.css('h1'))

		const marginTop = await h1Collection[0].getCssValue('margin-top').then(parsePixels);
		expect(marginTop).to.be.at.least(30)
	})

	it('Page h1 margin-bottom is at least 30px', async function(){

		await driver.get(url);
		const h1Collection = await driver.findElements(By.css('h1'))

		const marginBottom = await h1Collection[0].getCssValue('margin-bottom').then(parsePixels);
		expect(marginBottom).to.be.at.least(30)
	})

	it('Page h1 font-family is not equal to Times New Roman', async function(){

		await driver.get(url);
		const h1Collection = await driver.findElements(By.css('h1'))

		const fontFamily = await h1Collection[0].getCssValue('font-family');
		expect(fontFamily).to.not.equal("Times New Roman")
	})

	it('Page body font-family is Gill Sans', async function(){

		await driver.get(url);
		// findElement() is used to locate a single web element on a web page based on the criteria specified by the By class
		const body = await driver.findElement(By.css('body'))

		const fontFamily = await body.getCssValue('font-family');
		expect(fontFamily).to.include("Gill Sans")
	})

	it('Page image is at least 200 height', async function(){

		await driver.get(url);
		// findElement() is used to locate a single web element on a web page based on the criteria specified by the By class
		const image = await driver.findElement(By.css('img'))

		const height = await image.getCssValue('height').then(parsePixels);
		expect(height).to.be.at.least(200)
	})


	it('Page image is at least 200 height', async function(){

		await driver.get(url);
		// findElement() is used to locate a single web element on a web page based on the criteria specified by the By class
		const image = await driver.findElement(By.css('img'))

		const width = await image.getCssValue('width').then(parsePixels);;
		expect(width).to.at.least(200)
	})


	it('Page main content is center text-aligned', async function(){


		await driver.get(url);
		const main = await driver.findElement(By.css("main"));
		const textAlign = await main.getCssValue('text-align')
		expect(textAlign).to.equal("center")

	})

	it('Page section elements have at least 20px margin-bottom', async function(){


		await driver.get(url);
		const section = await driver.findElement(By.css('section'));
		const marginBottom = await section.getCssValue('margin-bottom').then(parsePixels);
		expect(marginBottom).to.be.at.least(20)


	})

	//Mini-Activity: Create Test Case 11 and 12

	
	it('Page h2 have at least 10px margin-bottom', async function() {

        await driver.get(url);
        
        const h2 = await driver.findElement(By.css('h2'));

        const marginBottom = await h2.getCssValue('margin-bottom').then(parsePixels);

        expect(marginBottom).to.be.at.least(10);

    });

	it('Page li has list-style-type none', async function() {

        await driver.get(url);
        
        const li = await driver.findElement(By.css('li'));

        const listStyle = await li.getCssValue('list-style-type')

        expect(listStyle).to.equal("none");

    });

	after(async function(){

		await driver.quit()


		console.log("=======================");
		console.log(`Test Results: ${passedTests}/${totalTests}`)
		console.log(`Percentage: ${parseInt((passedTests/totalTests*100).toFixed(2))}%`)
		console.log("=======================");


	
	})


})
