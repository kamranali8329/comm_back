import Product from "../models/product.js";
import { createSlug } from "../utils/helper-functions.js";


export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


export const createProduct = async (req, res) => {
  try {
    const { name, price, category, description, stock } = req.body;

    
    const images = req.files ? req.files.map((file) => file.path) : [];

    const slug = createSlug(name);

    const product = new Product({
      name,
      slug,
      price,
      images, 
      category,
      description,
      stock,
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: "Invalid Data", error });
  }
};


export const updateProduct = async (req, res) => {
  try {
    const { name, price, category, description, stock } = req.body;

  
    const images = req.files ? req.files.map((file) => file.path) : undefined;

    const updateData = {
      name,
      price,
      category,
      description,
      stock,
    };

    if (name) {
      updateData.slug = createSlug(name);
    }

    if (images && images.length > 0) {
      updateData.images = images;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: "Update Failed", error });
  }
};


export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete Failed", error });
  }
};
