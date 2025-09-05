const express = require('express');
const router = express.Router();

const rke143Data = require('../data/nodejs.json');


router.post('/', (req, res) => {

    if(req.body.name === 'rke' && req.body.code === "143") {
        res.status(200).json({rke143Data}); 
    } else {
        res.status(200).json({message: 'Invalid credentials'});
    }

});


module.exports = router;