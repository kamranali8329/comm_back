import express from "express";
import { AddCart, getCart, updateCartQuantity, removeCartItem } from "../controllers/cartController.js";
import {checkAuth} from "../middleware/authcheck.js";

const router = express.Router();
router.post("/manage", checkAuth, AddCart);
router.put("/update/:productId", checkAuth, updateCartQuantity);
router.get("/get", checkAuth, getCart);
router.delete("/remove/:productId", checkAuth, removeCartItem);

export default router;
