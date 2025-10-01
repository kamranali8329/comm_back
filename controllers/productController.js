import Category from "../models/category.js";
import Product from "../models/product.js";
import { createSlug } from "../utils/helper-functions.js";


export const getProductsByCategory = async (req, res) => {
  try {
    const { slug } = req.params;
const category = await Category.findOne({ slug: slug });
 console.log('categorycategorycategory',category)
    const products = await Product.find({category: category?._id});

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    // base url dynamic bana lo
    const baseURL = `${req.protocol}://${req.get("host")}`;

    // response ko modify karo
    const updatedProducts = products.map((product) => ({
      ...product._doc,
      images: product.images.map((img) => `${baseURL}${img}`),
    }));

    res.json(updatedProducts);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};



export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const product = await Product.findOne({ slug }).populate({
      path: "category",
      select: "name slug",
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const baseURL = `${req.protocol}://${req.get("host")}`;

    // response modify karo
    const updatedProduct = {
      ...product._doc,
      images: product.images.map((img) => `${baseURL}${img}`),
    };

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};




export const createProduct = async (req, res) => {
  try {
  
    const { name, price, category, description, stock } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }
    console.log("requested",req.files)
    const images = req.files ? req.files.map((file) => '/' + file.path.replace(/\\/g, '/')) : [];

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
    console.log('Product created successfully:', savedProduct);
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: "product already exist." });
  }
};


export const updateProduct = async (req, res) => {
  try {
    const { name, price, category, description, stock } = req.body || {};

    const updateData = {
      ...(name && { name, slug: createSlug(name) }),
      ...(price && { price }),
      ...(category && { category }),
      ...(description && { description }),
      ...(stock && { stock }),
    };


    if (req.files?.length) {
      updateData.images =  req.files.map((file) => file.path);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(400).json({ message: "already existed"});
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
