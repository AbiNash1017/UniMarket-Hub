import Product from "../models/product.model.js";
import mongoose from 'mongoose';
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        return res.status(200).json({
            success: true, data: products
        });
    } catch (error) {
        console.log("error in getting products: ", error.message);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

export const createProduct = async (req, res) => {
    const product = req.body;
    if (!product.name || !product.price || !product.image) {
        return res.status(400).json({
            success: false,
            message: 'Please fill all the fields'
        });
    }
    const newProduct = new Product(product);
    try {
        await newProduct.save();
        return res.status(201).json({
            success: true, data: newProduct
        });
    } catch (error) {
        console.log("error in creating product: ", error.message);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const product = req.body;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ success: false, message: 'Invalid product id' });
    }
    // console.log("id: ", id);
    try {
        const updatedProduct = await Product.findByIdAndUpdate(id, product, { new: true });
        res.status(200).json({
            success: true, data: updatedProduct ,message: 'Product updated successfully'
        });
    } catch (error) {
        console.log("error in updating product: ", error.message);
        res.status(500).json({ success: false, message: 'internal server error' });
    } 
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    // console.log("id: ", id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ success: false, message: 'Invalid product id' });
    }

    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({
            success: true, message: 'Product deleted successfully'
        });
    } catch (error) {
        console.log("error in deleting product: ", error.message);
        res.status(500).json({ success: false, message: 'server error' });
    }
};