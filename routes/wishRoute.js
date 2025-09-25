import express from "express"
import {addwish,getwish,removewish,clearwish} from "../controllers/wishController.js"
import {checkAuth} from "../middleware/authcheck.js";
const router = express.Router();
router.post("/add",checkAuth, addwish);
router.get("/get",checkAuth, getwish);
router.delete("/remove/:productId",checkAuth, removewish);
router.delete("/clear",checkAuth, clearwish);
export default router;