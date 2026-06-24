//Import Chai
const chai = require('chai');

//Import the chai http module
const http = require('chai-http');

//Enables Chai to perform HTTP-based testing in your code by incorporating the Chai HTTP plugin's functionalities.
chai.use(http);

//Import expect and assert from chai
const {expect} = chai;

//Import the application
const app = require("../app/index");

//do not modify
module.exports.activity = 

    describe("s02-activity",function(){

        //activity
        it('updateData returns 400 if no name input',(done)=>{

            chai.request(app)
            .put('/app/updateData/1')
            .type('json')
            .send({
                description: "A Twice Album",
                price: 2000
            })
            .end((err, res) => {
                //res.status contains the http status of the response.
                //console.log(res.status);

                expect(res.status).to.equal(400);
                done()
            })

        })

        it('/updateData returns 400 if no description input',(done)=>{

            chai.request(app)
            .put('/app/updateData/1')
            .type('json')
            .send({
                name: "Twicetagram",
                price: 2000
            })
            .end((err, res) => {
                expect(res.status).to.equal(400);
                done()
            })

        })

        it('/updateData returns 400 if no price input',(done)=>{

            chai.request(app)
            .put('/app/updateData/1')
            .type('json')
            .send({
                name: "Twicetagram",
                description: "A Twice Album",
            })
            .end((err, res) => {
                expect(res.status).to.equal(400);
                done()
            })

        })

        it('/updateData returns 200 if complete input',(done)=>{

            chai.request(app)
            .put('/app/updateData/1')
            .type('json')
            .send({
                name: "Twicetagram",
                description: "A Twice Album",
                price: 2000
            })
            .end((err, res) => {
                //res.body contains the body of the response.
                //console.log(res.body);

                expect(res.status).to.equal(200);
                done()
            })

        })

        it('/deleteData returns 200 after successful deletion',(done)=>{

            chai.request(app)
            .delete('/app/deleteData')
            .end((err, res) => {
                expect(res.status).to.equal(200);
                done()
            })

        })

        it('/deleteData returns an array after successful deletion',(done)=>{

            chai.request(app)
            .delete('/app/deleteData')
            .end((err, res) => {
                expect(res.body).to.be.an("array");
                done()
            })

        })

        it('/addData returns a message if there is a duplicate name in the array.',(done)=>{

            chai.request(app)
            .post('/app/addData')
            .type('json')
            .send({
                name: "Soap",
                description: "Another Soap?!",
                price: 2000
            })
            .end((err, res) => {
                chai.request(app)
                            .post('/app/addData')
                            .type('json')
                            .send({
                                name: "Soap",
                                description: "Another Soap?!",
                                price: 2000
                            })
                            .end((err, res) => {
                                expect(res.text).to.equal("Duplicate Found.");
                                done()
                            })
            })

        })

        it('/addData returns a message if the price is less than 100.',(done)=>{

            chai.request(app)
            .post('/app/addData')
            .send({
                name: "Heartshaker",
                description: "Another Twice Album",
                price: 90
            })
            .end((err, res) => {

                expect(res.text).to.equal("Invalid Input: Price cannot be lower than 100");
                done()
            })

        })

    })
