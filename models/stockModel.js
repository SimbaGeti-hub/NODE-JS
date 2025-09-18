const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
    itemName:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true,
        // unique:true,
        // trim:true
    },
    quantity:{
        type:Number,
        required:true
    },
    unitPrice:{
        type:String,
        required:true
    }
})

module.exports = mongoose.model('StockModel',stockSchema)