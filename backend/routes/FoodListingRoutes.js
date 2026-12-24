import express from "express"



import {
  createFoodListing,
  getAllFoodListings,
  getMyFoodListings,
  getFoodListingById,
  updateFoodListing,
  deleteFoodListing,
} from "../controllers/foodListingController.js"

import { protect } from "../middleware/authMiddleware.js"
import { authorizeRoles } from "../middleware/roleMiddleware.js"
import upload from "../middleware/uploadMiddleware.js"

const router = express.Router();

// Create Food Listing
router.post("/", protect,authorizeRoles("farmer"),upload.single("image"), createFoodListing);

// Get All Food Listings
router.get("/", getAllFoodListings);

// Get My Food Listings
router.get("/my-listings", protect,authorizeRoles("farmer"), getMyFoodListings);

// Get Food Listing By ID
router.get("/:id", getFoodListingById);

// Update Food Listing
router.put("/:id", protect,authorizeRoles("farmer"), upload.single("image"), updateFoodListing);

// Delete Food Listing
router.delete("/:id", protect,authorizeRoles("farmer"), deleteFoodListing);

export default router;
