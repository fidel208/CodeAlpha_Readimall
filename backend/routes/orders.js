import { Router } from "express";
import { body } from "express-validator";
import { requireAuth } from "../middleware/auth.js";
import {
  getOrders,
  createOrder,
  getOrderById,
} from "../controllers/ordersController.js";

const router = Router();

router.use(requireAuth);

router.get("/", getOrders);

router.post(
  "/",
  [
    body("shippingName").trim().notEmpty().withMessage("Full name is required"),
    body("shippingEmail").trim().isEmail().withMessage("Valid email is required"),
    body("shippingAddress")
      .trim()
      .notEmpty()
      .withMessage("Shipping address is required"),
    body("shippingCity").trim().notEmpty().withMessage("City is required"),
    body("shippingPhone")
      .trim()
      .notEmpty()
      .withMessage("Phone number is required"),
  ],
  createOrder
);

router.get("/:id", getOrderById);

export default router;
