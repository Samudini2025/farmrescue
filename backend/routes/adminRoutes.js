import express from "express";

import {
  getAllUsers,
  getUserById,
  deleteUser,
  getAllFoodListingsAdmin,
  deleteFoodListingAdmin,
  getDashboardStats,
  getAllRequestsAdmin,
} from "../controllers/adminController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Admin Dashboard Statistics
router.get(
  "/dashboard-stats",
  protect,
  authorizeRoles("admin"),
  getDashboardStats
);

// Admin User Management
router.get("/users", protect, authorizeRoles("admin"), getAllUsers);

router.get("/users/:id", protect, authorizeRoles("admin"), getUserById);

router.delete("/users/:id", protect, authorizeRoles("admin"), deleteUser);

// Admin Food Listing Management
router.get("/food-listings", protect, authorizeRoles("admin"), getAllFoodListingsAdmin);

router.delete("/food-listings/:id", protect, authorizeRoles("admin"), deleteFoodListingAdmin);

// Admin Request Management
router.get(
  "/requests",
  protect,
  authorizeRoles("admin"),
  getAllRequestsAdmin
);

export default router;
