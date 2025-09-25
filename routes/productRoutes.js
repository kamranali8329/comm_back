
import express from "express";
import {
  createProduct,
  getProducts,
  getProductBySlug,
  getProductsByCategory,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import { checkAdmin, checkAuth } from "../middleware/authcheck.js";
import { uploadArray } from "../service/multer-service.js";
const router = express.Router();

//  Create product 
router.post("/create", checkAdmin,  uploadArray("images", 5, "products"),createProduct);

//  Get all products 
router.get("/all", getProducts);


router.get("/category/:slug", getProductsByCategory);

//  Get single product 
router.get("/:slug", getProductBySlug);
//update product.....
router.put(
 "/slug/:slug",
  checkAuth,
  uploadArray("images", 5, "products"),
  updateProduct
);

//  Delete product 
router.delete("/:id", checkAuth, deleteProduct);

export default router;

