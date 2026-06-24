//Create our First chai-http Integrated Mocha Test

//Chai Http is a plugin for Chai, which is our asssertion library, that provides HTTP assertion methods for testing APIs and HTTP requests in NodeJS

//Import Chai

const chai = require('chai');

//Import the chai http module
const http = require('chai-http');

//Enables Chai to perform HTTP-based testing in your code by incorportaing the Chai JTTP plugin's functionalities
chai.use(http)

//Import expect from chai
const {expect} = chai;

let app = require("../app/index.js");


describe("test app routes",()=>{

	//In Mocha, the done() function is used to handle asynchronous testing. It signals to Mocha that the test case has completed its execution

	//Not all mocha tests needs done().
    //done() is only used for tests that involve asynchronous tasks.

	//Test Case 1: Successful Data Retrieval returns 200 status code
	it("/getData route returns 200 status code",(done)=>{

		 //chai.request() allows us to send a request to an application.
        //It takes either the url to an application or an imported application

        //.get() is chained to request() to allow us to indicate the HTTP method and endpoint that we want to test.

        //end() allows us to end the request. This is where we can add our assertions.
        //It takes a handler function that handles the error or the response.

		chai.request(app)
		.get('/app/getData')
		.end((err,res)=>{

			//res.status contains the http status code of the response.
            //console.log(res.status);
            
            //assertion: Expect res.status to be 200
            expect(res.status).to.equal(200);

            //done() is usually added on chai-http test to ensure end of test case.
            done()
		})
	})

	 //Test Case 2: Successful Data Retrieval returns an array

	it('/getData returns an array',(done)=>{

		chai.request(app)
		.get('/app/getData')
		.end((err,res)=>{

			//console.log(res.body)

			//a()/an() are assertion methods that is used to check the type of a value
			expect(res.body).to.be.an("array");
			done();

		})
	})


	//Test Case 3: Successful Request with Complete Input

	it('/addData returns 201 if complete input',(done)=>{

		chai.request(app)
		.post('/app/addData')
		.type('json')
		.send({

			name: "Feel Special CD",
			description: "A Twice Album",
			price: 2000
		})
		.end((err,res)=>{

			expect(res.status).to.equal(201)
			done()
		})

	})




	 //Test Case 4: Missing 'name' Field returns 400 status code

	it('/addData returns 400 if no name input',(done)=>{

		chai.request(app)
		.post('/app/addData')
		.type('json')
		.send({

			description: "A Twice Album",
			price: 2000
		})
		.end((err,res)=>{

			expect(res.status).to.equal(400)
			done()
		})

	})

	// Test Case 5: Missing 'name' Field returns message

	it('/addData returns correct message if no name input',(done)=>{

		chai.request(app)
		.post('/app/addData')
		.type('json')
		.send({

			description: "A Twice Album",
			price: 2000
		})
		.end((err,res)=>{
			//res.text - contains string responses
			expect(res.text).to.equal("Incomplete Input: No Name")
			done()
		})

	})

	// Test Case 6: Missing 'description' Field  returns 400 status code
	it('/addData returns 400 if no description input',(done)=>{

		chai.request(app)
		.post('/app/addData')
		.type('json')
		.send({

			name: "Feel Special CD",
			price: 2000
		})
		.end((err,res)=>{

			expect(res.status).to.equal(400)
			done()
		})

	})



	//Test Case 7: Missing 'description' Field  returns message
	it('/addData returns correct message if no description input',(done)=>{

		chai.request(app)
		.post('/app/addData')
		.type('json')
		.send({

			name: "Feel Special CD",
			price: 2000
		})
		.end((err,res)=>{

			expect(res.text).to.equal("Incomplete Input: No Description")
			done()
		})

	})

	//Mini-Activity, 8:35PM
	//Test Case 8
	//Test Case 9
	it('/addData returns 400 if no price input',(done)=>{

        chai.request(app)
        .post('/app/addData')
        .type('json')
        .send({
            name: "Feel Special CD",
            description: "A Twice Album",
        })
        .end((err, res) => {
            expect(res.status).to.equal(400);
            done()
        })

    })

    it('/addData returns the correct message if no price input',(done)=>{

        chai.request(app)
        .post('/app/addData')
        .type('json')
        .send({
            name: "Feel Special CD",
            description: "A Twice Album",
        })
        .end((err, res) => {
            expect(res.text).to.equal("Incomplete Input: No Price");
            done()
        })

    })


})