
import express from "express";

import {
  createRequest,
  getMyRequests,
  getReceivedRequests,
  updateRequestStatus,
  confirmCollection,
  selectPaymentMethod,
} from "../controllers/requestController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create Food Request (Buyer)
router.post("/", protect, authorizeRoles("buyer"), createRequest);

// Get Buyer's Requests
router.get("/my-requests", protect, authorizeRoles("buyer"), getMyRequests);

// Get Farmer's Received Requests
router.get("/received", protect, authorizeRoles("farmer"), getReceivedRequests);

// Accept or Reject Request (Farmer)
router.put("/:id/status", protect, authorizeRoles("farmer"), updateRequestStatus);

// Select Payment Method (Buyer)
router.put("/:id/payment-method", protect, authorizeRoles("buyer"), selectPaymentMethod);

// Confirm Food Collection (Farmer only)
router.put("/:id/collect", protect, authorizeRoles("farmer"), confirmCollection);

export default router;
