import express from "express";
import { getMenu, createMenuItem, updateMenuItem, deleteMenuItem } from "../controllers/menuController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getMenu);
router.post("/", auth, createMenuItem);
router.patch("/:id", auth, updateMenuItem);
router.delete("/:id", auth, deleteMenuItem);

export default router;
