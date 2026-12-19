import express from "express";
import { registerUser,loginUser,getProfile } from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// User Registration Route
router.post("/register", registerUser);

// User Login Route
router.post("/login", loginUser);

// Protected User Profile Route
router.get("/profile", protect, getProfile);


export default routers;