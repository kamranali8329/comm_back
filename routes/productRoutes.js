
// checkAdmin only use for create, update, delete
// other use checkauth
// router.post('/create', upload('image'), checkAdmin, createproduct)


import express from "express";
import upload from "../service/multer-service.js";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import { checkAdmin, checkAuth } from "../middleware/authcheck.js";

const router = express.Router();

//  Create product 
router.post("/create", checkAdmin,  upload.array("images", 5), createProduct);

//  Get all products 
router.get("/", getProducts);

//  Get single product 
router.get("/:id", getProductById);

//  Update product 
router.put("/:id", checkAuth, upload.array("images", 5), updateProduct);

//  Delete product 
router.delete("/:id", checkAuth, deleteProduct);

export default router;

