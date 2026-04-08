const data = require("../util/util");

module.exports.getData = (req,res) => {

    res.status(200).send(data)

}

module.exports.addData = (req,res) => {

    
    data.push(req.body);
    return res.status(200).send(data[data.length-1]);

}

module.exports.updateData = (req,res) => {

     data[req.params.index] = req.body;
     res.status(200).send(data[req.params.index]);

}