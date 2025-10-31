import express from "express";
import { register, login, getUsers, verifyToken } from "../controllers/authController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", getUsers);
router.get("/verify", auth, verifyToken);

export default router;
