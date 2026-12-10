import { Router } from "express";
import { body } from "express-validator";
import {
  subscribeNewsletter,
  sendContactMessage,
} from "../controllers/engagementController.js";

const router = Router();

router.post(
  "/newsletter",
  [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Please enter a valid email address")
      .normalizeEmail(),
  ],
  subscribeNewsletter
);

router.post(
  "/contact",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Name is required"),
    body("email")
      .trim()
      .isEmail()
      .withMessage("Valid email is required")
      .normalizeEmail(),
    body("subject")
      .trim()
      .isLength({ min: 2 })
      .withMessage("Subject is required"),
    body("message")
      .trim()
      .isLength({ min: 10 })
      .withMessage("Message must be at least 10 characters"),
  ],
  sendContactMessage
);

export default router;
