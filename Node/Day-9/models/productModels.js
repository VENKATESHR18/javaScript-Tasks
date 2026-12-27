import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    productname: {type: String,required: true},
    price: Number,
    category: String,
    stock: Number,
    rating: Number

},{timestamps:true})

const productModels = mongoose.model("productsdata",productSchema)

export default productModels