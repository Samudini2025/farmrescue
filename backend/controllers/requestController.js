
import Request from "../models/Request.js"
import FoodListing from "../models/FoodListing.js"
import mongoose from "mongoose"


// Create Food Request
export const createRequest = async (req, res) => {
  try {
    const { foodListingId, quantity, message } = req.body;

    // Check required fields
    if (
      !foodListingId ||
      quantity === undefined ||
      quantity === null
    ) {
      return res.status(400).json({
        message: "Food listing and quantity are required",
      });
    }

    // Validate Food Listing ID
    if (!mongoose.isValidObjectId(foodListingId)) {
      return res.status(400).json({
        message: "Invalid food listing ID",
      });
    }

    // Validate quantity
    if (
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 1
    ) {
      return res.status(400).json({
        message: "Quantity must be a positive whole number",
      });
    }

    // Validate message
    if (message !== undefined && typeof message !== "string") {
      return res.status(400).json({
        message: "Message must be text",
      });
    }

    // Find Food Listing
    const listing = await FoodListing.findById(foodListingId);

    if (!listing) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    // Check listing availability
    if (listing.status !== "available") {
      return res.status(400).json({
        message: "This food listing is not available",
      });
    }

    // Check expiry date
    if (new Date(listing.expiryDate) < new Date()) {
      return res.status(400).json({
        message: "This food listing has expired",
      });
    }

    // Check requested quantity
    if (Number(quantity) > listing.quantity) {
      return res.status(400).json({
        message: "Requested quantity exceeds available quantity",
      });
    }

    // Prevent farmer from requesting own listing
    if (listing.farmer.toString() === req.user.id) {
      return res.status(403).json({
        message: "You cannot request your own food listing",
      });
    }

    // Create new request
    const newRequest = new Request({
      foodListing: foodListingId,
      buyer: req.user.id,
      farmer: listing.farmer,
      quantity: Number(quantity),
      message: message?.trim() || "",
    });

    await newRequest.save();

    res.status(201).json({
      message: "Food request created successfully",
      request: newRequest,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create food request",
      error: error.message,
    });
  }
};

// Get My Requests (Buyer)
export const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({
      buyer: req.user.id,
    })
      .populate("foodListing")
      .populate("farmer", "name location")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your requests retrieved successfully",
      requests,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve your requests",
      error: error.message,
    });
  }
};


// Get Received Requests (Farmer)
export const getReceivedRequests = async (req, res) => {
  try {
    const requests = await Request.find({
      farmer: req.user.id,
    })
      .populate("foodListing")
      .populate("buyer", "name phone location")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Received requests retrieved successfully",
      requests,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve received requests",
      error: error.message,
    });
  }
};



// Update Request Status (Farmer)
export const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Validate Request ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid request ID",
      });
    }

    // Check valid status
    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid request status",
      });
    }

    // Find request
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    // Check farmer ownership
    if (request.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to update this request",
      });
    }

    // Only pending requests can be updated
    if (request.status !== "pending") {
      return res.status(400).json({
        message: "This request has already been processed",
      });
    }

    // Check available stock before accepting
    if (status === "accepted") {
      const listing = await FoodListing.findById(
        request.foodListing
      );

      if (!listing || listing.status !== "available") {
        return res.status(400).json({
          message: "Food listing is not available",
        });
      }

      // Check expiry date
      if (new Date(listing.expiryDate) < new Date()) {
        return res.status(400).json({
          message: "This food listing has expired",
        });
      }

      // Calculate quantity already reserved
      const acceptedRequests = await Request.find({
        foodListing: request.foodListing,
        status: "accepted",
      });

      const reservedQuantity = acceptedRequests.reduce(
        (total, item) => total + item.quantity,
        0
      );

      // Calculate available quantity
      const availableQuantity =
        listing.quantity - reservedQuantity;

      if (request.quantity > availableQuantity) {
        return res.status(400).json({
          message: "Not enough available quantity",
        });
      }
    }

    // Update request status
    request.status = status;

    await request.save();

    res.status(200).json({
      message: `Request ${status} successfully`,
      request,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update request",
      error: error.message,
    });
  }
};


// Confirm Food Collection (Farmer)
export const confirmCollection = async (req, res) => {
  try {
    // Validate Request ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid request ID",
      });
    }

    // Find request
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    // Check farmer ownership
    if (request.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to confirm this collection",
      });
    }

    // Check request status
    if (request.status !== "accepted") {
      return res.status(400).json({
        message: "Only accepted requests can be collected",
      });
    }

    // Find food listing
    const listing = await FoodListing.findById(
      request.foodListing
    );

    if (!listing) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    // Check available quantity
    if (listing.quantity < request.quantity) {
      return res.status(400).json({
        message: "Not enough food quantity available",
      });
    }

    // Reduce available quantity
    listing.quantity -= request.quantity;

    // Update listing status
    if (listing.quantity === 0) {
      listing.status = "collected";
    }

    await listing.save();

    // Update request status
    request.status = "collected";

    await request.save();

    res.status(200).json({
      message: "Food collection confirmed successfully",
      request,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to confirm collection",
      error: error.message,
    });
  }
};

// Confirm Food Collection (Farmer)
export const confirmCollection = async (req, res) => {
  try {
    // Validate Request ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid request ID",
      });
    }

    // Find request
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    // Check farmer ownership
    if (request.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to confirm this collection",
      });
    }

    // Check request status
    if (request.status !== "accepted") {
      return res.status(400).json({
        message: "Only accepted requests can be collected",
      });
    }

    // Find food listing
    const listing = await FoodListing.findById(
      request.foodListing
    );

    if (!listing) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    // Check available quantity
    if (listing.quantity < request.quantity) {
      return res.status(400).json({
        message: "Not enough food quantity available",
      });
    }

    // Reduce available quantity
    listing.quantity -= request.quantity;

    // Update listing status
    if (listing.quantity === 0) {
      listing.status = "collected";
    }

    await listing.save();

    // Update request status
    request.status = "collected";

    await request.save();

    res.status(200).json({
      message: "Food collection confirmed successfully",
      request,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to confirm collection",
      error: error.message,
    });
  }
};




































































































































