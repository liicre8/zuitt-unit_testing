//Allows us to import the file/application to be tested
const app = require("./index.js");

//Allows us to import the assertion styles of chai
//For now, we will use "expect"

const {expect} = require("chai")

//Test case is an individual test used to test or validate a specific behavior or functionality of a code or component

//it() is the mocha method used to create a test case
//it() has two arguments, the name of the test case and an anonymous function

//Assertions are statements that validate whether an expected result MATCHES the actual result of a test scenario

//Syntax
/*
	it("testCaseName",()=>{
	
		assertionStatement()

	})
*/

describe("index.js tests",()=>{

	it('greetUser() returns the correct message',()=>{

		let returnedValue = app.greetUser();
		expect(returnedValue).to.equal("Hello!")
	})


	it('sampleVariable has correct value',()=>{

		//Using the imported app, access the sampleVariable we exported from the index.js	
		//In this assetion, we expect that the value of sampleVariable method is equal to "My Value"

		/*
			How assertions work:
			expect() contains the actual value we want to check
			the assertion, equal(), contains the EXPECTED value

			Chai would perform a comparison based on the asssertion

			expect(<actualValue>) === equal(<expectedValue>)

		*/
		expect(app.sampleVariable).to.equal("My Value")

	})

	it('addNumbers() returns correct values',()=>{

		expect(app.addNumbers(2,4)).to.equal(6)

	})

	it('addNumbers() returns a message on the wrong input type',()=>{

		expect(app.addNumbers(2,"String")).to.equal("Wrong Input!")
	})


	it('divisibleBy4() returns correct values',()=>{

		expect(app.divisibleBy4(8)).equal(true)

	})




})