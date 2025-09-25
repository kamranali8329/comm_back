import Category from "../models/category.js";
import Product from "../models/product.js";
import { createSlug } from "../utils/helper-functions.js";


export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getCategoryBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const category = await Category.findOne({ slug }).lean();
    if (!category) return res.status(404).json({ message: "Category not found" });

    // ✅ Fetch products in this category
    const products = await Product.find({ category: category._id }).lean();

    res.json({
      ...category,
      products, // include products
    });
  } catch (error) {
    console.error(`Error fetching category by slug "${req.params.slug}":`, error);
    res.status(500).json({ message: "Server Error", error });
  }
};


export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }
    
    const images = req.files?.images ? req.files.images.map((file) => '/' + file.path.replace(/\\/g, '/')) : [];
    const bannerImage = req.files?.bannerImage ? req.files.bannerImage[0].path.replace(/\\/g, '/') : "";

    const slug = createSlug(name);

    const category = new Category({
      name,
      slug,
      description,
      images,
      bannerImage,
    });

    const savedCategory = await category.save();
    console.log('Category created successfully:', savedCategory);
    res.status(201).json(savedCategory);
  } catch (error) {
   
    res.status(400).json({ message: "Already existed" });
  }
};


export const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    const updateData = {
      name,
      description,
    };

    if (name) updateData.slug = createSlug(name);
    if (req.files?.images) updateData.images = req.files.images.map((file) => file.path);
    if (req.files?.bannerImage) updateData.bannerImage = req.files.bannerImage[0].path;

    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedCategory) return res.status(404).json({ message: "Category not found" });
    res.json(updatedCategory);
  } catch (error) {
    res.status(400).json({ message: "already existed"  });
  }
};


export const deleteCategory = async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);
    if (!deletedCategory) return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete Failed", error });
  }
};
