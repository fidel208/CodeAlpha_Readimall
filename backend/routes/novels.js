import { Router } from "express";
import {
  getCategories,
  getNovels,
  getNovelById,
  createNovel,
  updateNovel,
  deleteNovel,
} from "../controllers/novelsController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/categories", getCategories);
router.get("/", getNovels);
router.get("/:id", getNovelById);
router.post("/", requireAdmin, createNovel);
router.put("/:id", requireAdmin, updateNovel);
router.delete("/:id", requireAdmin, deleteNovel);

export default router;
