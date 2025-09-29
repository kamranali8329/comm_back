import express from "express"
import { createOrder,getOrders } from"../controllers/orderController.js"
import {checkAuth} from "../middleware/authcheck.js";
const router = express.Router();

router.post("/create",checkAuth, createOrder);
router.get("/orders",checkAuth, getOrders);

export default router;