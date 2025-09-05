import express from "express";
import upload from "../service/multer-service.js";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import { checkAdmin } from "../middleware/authcheck.js";

const router = express.Router();

// ✅ Create category (multiple images + single banner)
router.post(
  "/create",
  checkAdmin,
  upload.fields([
    { name: "images", maxCount: 5 },      // ✅ array of images
    { name: "bannerImage", maxCount: 2 }, // ✅ single banner
  ]),
  createCategory
);

// ✅ Get all categories
router.get("/", getCategories);

// ✅ Get single category
router.get("/:id", getCategoryById);

// ✅ Update category
router.put(
  "/:id",
  checkAdmin,
  upload.fields([
    { name: "images", maxCount: 5 },
    { name: "bannerImage", maxCount: 1 },
  ]),
  updateCategory
);

// ✅ Delete category
router.delete("/:id", checkAdmin, deleteCategory);

export default router;
