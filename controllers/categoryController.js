import Category from "../models/category.js";
import { createSlug } from "../utils/helper-functions.js";

// ✅ Get all categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// ✅ Get single category
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// ✅ Create category
export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    console.log("repooooo",req.files);
    const images = req.files?.images ? req.files.images.map((file) => file.path) :[];
    const bannerImage = req.files?.bannerImage ? req.files.bannerImage[0].path : "";

    const slug = createSlug(name);

    const category = new Category({
      name,
      slug,
      description,
      images,
      bannerImage,
    });

    const savedCategory = await category.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    res.status(400).json({ message: "Invalid Data", error });
  }
};

// ✅ Update category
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
    res.status(400).json({ message: "Update Failed", error });
  }
};

// ✅ Delete category
export const deleteCategory = async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);
    if (!deletedCategory) return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete Failed", error });
  }
};
