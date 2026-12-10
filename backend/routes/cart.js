import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  getCart,
  addToCart,
  syncCart,
  updateCartQuantity,
  removeCartItem,
  clearCart,
} from "../controllers/cartController.js";

const router = Router();

router.use(requireAuth);

router.get("/", getCart);
router.post("/", addToCart);
router.post("/sync", syncCart);
router.patch("/:novelId", updateCartQuantity);
router.delete("/:novelId", removeCartItem);
router.delete("/", clearCart);

export default router;
