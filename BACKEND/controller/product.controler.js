import Product from '../models/product.model.js'
import mongoose from 'mongoose'

export const getProducts = async (req, res) => {

  try {
        const products = await Product.find({})
        res.status(200).json({success:true, data:products})
    }catch(error){
        console.error("Error in getProducts:", error.message)
        res.status(500).json({ message: "Server Error" });
    }

}


export const createProduct = async (req, res) => {
    const product = req.body;

    if (!product.name || !product.price || !product.image) {
        return res.status(400).json({ message: "Please provide all fields" });
    }

    const newProduct = new Product(product);

    try {
        await newProduct.save();
        res.status(201).json({success: true, data:newProduct});
    }catch(error){
        console.error("Error in createnproduct:", error.message)
        res.status(500).json({ message: "Server Error" });
    }
}

export const updateProduct = async (req,res) =>{
    const {id} = req.params  
    const updatedProduct = req.body

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({ message: "Invalid product ID" });
    }

    

    try{
        const product = await Product.findByIdAndUpdate(id, updatedProduct, {new:true})
        res.status(200).json({success:true, data:product})
    }catch(error){
        console.error("Error in updateProduct:", error.message)
        res.status(500).json({ success:false,message: "Server Error" });
    } 
}

export const deleteProduct = async (req,res) =>{
    const {id} = req.params
    console.log("id:",id)

     if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({ message: "Invalid product ID" });
    }
    try{
        await Product.findByIdAndDelete(id)
        res.status(200).json({success:true, message: "Product deleted"})
    }catch(error){
        console.error("Error in deleteProduct:", error.message)
        res.status(500).json({ message: "Server Error" });
    } 
}