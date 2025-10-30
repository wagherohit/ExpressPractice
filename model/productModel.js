const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:true
    },
    productDescription:String,
    productPrice: Number,
    productCategory: String
})


module.exports= mongoose.model("products", productSchema)