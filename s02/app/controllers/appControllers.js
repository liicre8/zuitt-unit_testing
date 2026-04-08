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
    
    
    data.push(req.body);
    return res.status(201).send(data[data.length-1]);

}

module.exports.updateData = (req,res) => {

     data[req.params.index] = req.body;
     res.status(200).send(data[req.params.index]);

}