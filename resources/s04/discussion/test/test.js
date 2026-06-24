const {Builder, By} = require('selenium-webdriver');
const firefox = require('selenium-webdriver/firefox');
const chai = require("chai");
const {expect} = chai;
const path = require("path");

let totalTests = 0;
let passedTests = 0;

function parsePixels(value){
	return parseFloat(value.replace('px',''))
}

describe('Contact page test', function(){

	let driver;
	this.timeout(30000);

	const options = new firefox.Options();
	options.headless();
	options.setPreference('browser.download.manager.showWhenStarting',false);
	options.setPreference('browser.download.manager.useWindow',false);

	const filePath = path.join(__dirname,'..','src','index.html');
	const url = `file://${filePath}`

	before(async function(){

		driver = await new Builder().forBrowser('firefox').setFirefoxOptions(options).build()
	})

	beforeEach(function(){
		totalTests++
	})


	afterEach(function(){
		if(this.currentTest.state === "passed"){
			passedTests++;
		}
	})

	//1 Page has 1 navbar brand
	//Ensure that the contact page contains exactly one navbar brand element.
	it("Page has 1 navbar brand", async function(){
		 //Allows Selenium web driver access the given url using .get()
		await driver.get(url);

		/*
		   By.css() is used by our webdriver to look for element/elements that satisfies the css notation. So not only can it be used to locate via the use of type selector but also using other CSS selectors such as #(id), .(class), > (child selectors)

		*/

		//Find all elements on the page with class .navbar-brand
		const navbarBrand = await driver.findElements(By.css('.navbar-brand'));

		expect(navbarBrand.length).to.equal(1)

	})

	//2 Navbar brand text is "Shazada"
    //Verify that the text of the navbar brand is "Shazada".	

    it("Page navbar brand text is Shazada", async function(){
    	await driver.get(url);

    	//There should only be 1 navbar brand
    	const navbarBrand = await driver.findElement(By.css('.navbar-brand'));
    	//getText() gets the text content of the element or elements stored and found in the navbarBrand element
    	const brandText = await navbarBrand.getText()
    	expect(brandText).to.equal("Shazada")
    })

    //3 Page navbar should have at least 3 anchor tags
    //Confirm that the navigation bar contains at least three anchor tags.

    it('Page navbar should have at least 3 anchor tags', async function(){

    	//We are looking/capture all descendant anchor tags that has a navbar class from the page

    	await driver.get(url);
    	//We can expand By.css() by using css notations, selectors, and combinators
    	const navlinks = await driver.findElements(By.css('.navbar a'))

    	expect(navlinks.length).to.at.least(3);
    })


     //4 Navbar tags include Home, Products, and About
     //Validate that the navigation bar contains links to Home, Products, and About sections.

	it('Page navbar tags has at least Home, Products, and Contact', async function(){

		await driver.get(url);
		// Declares an empty array to store the text content of anchor tags/navlinks
		const navlinksText = []
		 // Finds all anchor tags within elements having the 'navbar' class
		const navlinks = await driver.findElements(By.css('.navbar a'))
		// Starts a loop to iterate through each found anchor tag.
		for(let i = 0; i<navlinks.length; i++){
			// Assigns the current anchor tag to the variable 'link'
			const link = navlinks[i]
			// Retrieves the text content of the current anchor tag
			const text = await link.getText();
			 // Adds the text content to the 'navlinksText' array
			navlinksText.push(text);
		}
		 //An array containing the text values that are expected to be found within the navlinksText array.
		let expectedTexts = ["Home","Products","Contact"]
		//Executes a function for each element in the expectedTexts array
		expectedTexts.forEach((expectedText)=>{
			 //For each expectedText, using chai's include assertion, checks whether each expectedText exists within the navlinksText array.

			//includes(), we use it an array to check if a specific element exists within the array

			//When creating a test case that checks for same attributes but of multiple elements, it is a good practice to add a custom message to clarify the specific error
			//expect(actualValue,`optionalCustomMessage`)

			expect(navlinksText,`None of the actual navlinks text match the expected text:${expectedText}`).to.include(expectedText)
		})

	})    

	//Mini-Activity
	//5: Page navbar background color is rgb(13, 110, 253)
    //Ensure that the background color of the navigation bar matches the specified RGB value.

	it('Page navbar background color is rgb(13, 110, 253)', async function() {
        await driver.get(url);
        const navbar = await driver.findElement(By.css('.navbar')); 
        const bgColor = await navbar.getCssValue("background-color");
        expect(bgColor).to.equal("rgb(13, 110, 253)");
    });


    //6: Page contains a heading with text "Contact Us"
    //Verify the presence of a heading with the text "Contact Us".

	it("Page contains a heading with the text 'Contact Us'", async function(){

		// Finds the heading element with the text "Contact Us" using XPath.
        /* 
            XPath's strength lies in its versatility to locate elements not just by traditional attributes like IDs, tags, or classes but also by their textual content and even attributes.
            
            XPath Syntax:

            // - Represents selection from anywhere in the document.
            * - Targets any elements.
            [contains(text(), "Contact Us")]
                contains(): XPath function to check if the text content contains the specified string.
                text(): Selects the text node of the element.
                "Contact Us": The text used to locate elements.
                
        */

		await driver.get(url);
		const heading = await driver.findElements(By.xpath('//*[contains(text(),"Contact Us")]'));
		//.to.exist - specify that the expectation that an element exist on the page
		//Checks the existence of the heading with Contact Us text.
		expect(heading).to.exist;


	})

	//7: Element with "Contact" text is an h1, h2, or h3
    //Confirm that the element containing "Contact" text is either an h1, h2, or h3 heading.


	it('Page check if element with Contact Us text is an h1, h2, or h3', async function(){


		await driver.get(url)
		const heading = await driver.findElement(By.xpath('//*[contains(text(),"Contact Us")]'))

		//gets the tag name of the element found in the previous step and stores it in the tagName variable
		const tagName = await heading.getTagName();
		//array of headings we expect for the tagName variable to contain
		const headingTags = ['h1','h2','h3'];

		//check if the tagName obtained from the element matches any of the heading tags (h1, h2, h3) by using the some() method
		let isHeading = headingTags.some((headingTag)=>{
			//If at least one of the headingTag matches the tagName then we return 
			return headingTag === tagName;
		})

		expect(isHeading,`Element with text Contact Us is not an h1, h2, or h3`).to.be.true;

	})

	 //8. Test Case 8: Page has link to Facebook
     //Ensure that there is a link to Facebook on the contact page.

	it('Page has link to facebook', async function(){

		await driver.get(url);

		const link = await driver.findElement(By.xpath('//a[contains(@href,"facebook")]'))
		expect(link,"No anchor tag has a link to facebook").to.exist;

	})

	//9: Page has link to LinkedIn
    //Verify the presence of a link to LinkedIn on the contact page
    it('Page has link to linkedin', async function(){

		await driver.get(url);

		const link = await driver.findElement(By.xpath('//a[contains(@href,"linkedin")]'))
		expect(link,"No anchor tag has a link to linkedin").to.exist;

	})


    // 10: Page has a contact form
    //Confirm the existence of at least one contact form on the page.

	it("Page has a contact form", async function(){

		await driver.get(url);
		const contactForms = await driver.findElements(By.css('form'))
		expect(contactForms.length).to.be.at.least(1);

	})

	//11: Page has a contact form text input
    //Validate the presence of text input fields within the contact form

    it("Page has a contact form text input", async function(){

    	await driver.get(url);

    	const textInput = await driver.findElements(By.xpath('//input[contains(@type,"text")]'));
    	expect(textInput.length).to.be.at.least(1,'No contact form text input type found on the page')

    })
    //8:16PM
    //Mini-Activity 2
    //12: Page has a contact form email input
    //Ensure the availability of email input fields in the contact form.

    it("Page has a contact form email input", async function(){

    	await driver.get(url);

    	const emailInput = await driver.findElements(By.xpath('//input[contains(@type,"email")]'));
    	expect(emailInput.length).to.be.at.least(1,'No contact form email input type found on the page')

    })

    //13: Page has a contact form textarea
    //Confirm the presence of a textarea element within the contact form.

    it("Page has a contact form textarea", async function(){

		await driver.get(url);
		const contactForms = await driver.findElements(By.css('textarea'))
		expect(contactForms.length).to.be.at.least(1,"No contact form found on the page");

	})

	//14: Page has a submit button
    //Validate the existence of a submit button within the contact form.

    it('Page has a submit button',async function(){


    	await driver.get(url);
    	const submitButton = await driver.findElements(By.xpath('//button[contains(@type,"submit")]')); 
    	expect(submitButton.length).to.be.at.least(1, "No submit button found on the page")

    })


	after(async function(){
		await driver.quit()
		console.log("=======================");
		console.log(`Test Results: ${passedTests}/${totalTests}`)
		console.log(`Percentage: ${parseInt((passedTests/totalTests*100).toFixed(2))}%`)
		console.log("=======================");
	})


})
