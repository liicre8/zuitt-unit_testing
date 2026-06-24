const data = require("../util/util");

module.exports.getData = (req,res) => {

    res.status(200).send(data)

}

module.exports.addData = (req,res) => {
    //Red-Green-Refactor
    if(!req.body.hasOwnProperty("name")){
        return res.status(400).send("Incomplete Input: No Name")
    }

     if(!req.body.hasOwnProperty("description")){
        return res.status(400).send("Incomplete Input: No Description")
    }
    
    if(!req.body.hasOwnProperty("price")){
        return res.status(400).send("Incomplete Input: No Price")
    }

     //Activity Solution
    if(data.find(item => req.body.name === item.name)){
        return res.status(409).send("Duplicate Found.")
    }
    
    if(req.body.price < 100){
        return res.status(400).send("Invalid Input: Price cannot be lower than 100")
    }
    
    
    data.push(req.body);
    return res.status(201).send(data[data.length-1]);

}

module.exports.updateData = (req,res) => {

     //Activity Solution
    if(!req.body.hasOwnProperty("name")){
        return res.status(400).send("Incomplete Input: No Name")
    }

    if(!req.body.hasOwnProperty("description")){
        return res.status(400).send("Incomplete Input: No Description")
    }

    if(!req.body.hasOwnProperty("price")){
        return res.status(400).send("Incomplete Input: No Price")
    }

     data[req.params.index] = req.body;
     res.status(200).send(data[req.params.index]);

}

//Activity Solution
module.exports.deleteData = (req,res) => {


    data.pop();
    return res.status(200).send(data);


}