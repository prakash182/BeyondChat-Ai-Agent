import express from "express";
import { 
  createArticle, 
  getArticles, 
  getArticleById,
  updateArticle // 👈 Import this
} from "../controllers/articleController.js";

const router = express.Router();

router.post("/", createArticle);
router.get("/", getArticles);
router.get("/:id", getArticleById);
router.put("/:id", updateArticle); // 👈 Add this PUT route

export default router;