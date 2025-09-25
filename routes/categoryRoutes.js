import express from "express";
import {
  createCategory,
  getCategories,
getCategoryBySlug ,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import { checkAdmin } from "../middleware/authcheck.js";
import { uploadFields } from "../service/multer-service.js";

const router = express.Router();


router.post(  "/create",checkAdmin,uploadFields(
    [
      { name: "images", maxCount: 5 },    
      { name: "bannerImage", maxCount: 1 },
    ],
    "categories" 
  ),
  createCategory
);

router.get("/all", getCategories);


router.get("/:slug", getCategoryBySlug);

router.put(
  "/:id",
  checkAdmin,
  uploadFields(
    [
      { name: "images", maxCount: 5 },   
      { name: "bannerImage", maxCount: 1 },   
    ],
    "categories" 
  ),
  updateCategory
);


router.delete("/:id", checkAdmin, deleteCategory);

export default router;
