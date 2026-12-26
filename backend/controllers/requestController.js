
import Request from "../models/Request.js"
import FoodListing from "../models/FoodListing.js"
import mongoose from "mongoose"

// Create Food Request
export const createRequest = async (req, res) => {
  try {
    const { foodListingId, quantity, message } = req.body;

    if (!foodListingId || quantity === undefined || quantity === null) {
      return res.status(400).json({
        message: "Food listing and quantity are required",
      });
    }

    if (!mongoose.isValidObjectId(foodListingId)) {
      return res.status(400).json({
        message: "Invalid food listing ID",
      });
    }

    if (!Number.isFinite(Number(quantity)) || Number(quantity) <= 0) {
      return res.status(400).json({
        message: "Quantity must be a positive number",
      });
    }

    const listing = await FoodListing.findById(foodListingId);

    if (!listing || listing.isDeleted) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    if (listing.status !== "available") {
      return res.status(400).json({
        message: "This food listing is not available",
      });
    }

    if (new Date(listing.expiryDate) < new Date()) {
      return res.status(400).json({
        message: "This food listing has expired",
      });
    }

    if (Number(quantity) > listing.quantity) {
      return res.status(400).json({
        message: "Requested quantity exceeds available quantity",
      });
    }

    if (listing.farmer.toString() === req.user.id) {
      return res.status(403).json({
        message: "You cannot request your own food listing",
      });
    }

    const newRequest = new Request({
      foodListing: foodListingId,
      buyer: req.user.id,
      farmer: listing.farmer,
      requestedQuantity: Number(quantity),
      requestType: listing.listingType === "sale" ? "purchase" : "donation",
      message: message?.trim() || "",

      // Payment will be selected after farmer approval
      paymentMethod: "not_required",
      paymentStatus: "not_required",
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
      .populate({
        path: "foodListing",
        select: "title category price unit listingType imageUrl location expiryDate isDeleted",
      })
      .populate("farmer", "name address")
      .sort({ createdAt: -1 });

    const updatedRequests = requests.map((request) => {
      const requestData = request.toObject();

      if (
        !requestData.foodListing ||
        requestData.foodListing.isDeleted
      ) {
        requestData.listingUnavailable = true;
      } else {
        requestData.listingUnavailable = false;
      }

      return requestData;
    });

    res.status(200).json({
      message: "Your requests retrieved successfully",
      requests: updatedRequests,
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
      .populate("buyer", "name phone address")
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

      if (!listing || listing.isDeleted || listing.status !== "available") {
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
        (total, item) => total + item.requestedQuantity,
        0
      );

      // Calculate available quantity
      const availableQuantity =
        listing.quantity - reservedQuantity;

      if (request.requestedQuantity > availableQuantity) {
        return res.status(400).json({
          message: "Not enough available quantity",
        });
      }
    }

    // Update request status
    request.status = status;

    // Update payment status
    if (status === "accepted" && request.requestType === "purchase") {
      request.paymentStatus = "pending";
      request.paymentMethod = "not_required";
    } else {
      request.paymentStatus = "not_required";
      request.paymentMethod = "not_required";
    }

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


// Confirm Payment & Food Collection (Farmer)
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
        message: "Only accepted requests can be completed",
      });
    }

    // Check payment for sale requests
    if (request.requestType === "purchase") {
      if (request.paymentMethod !== "cash_on_collection") {
        return res.status(400).json({
          message: "Buyer must select Cash on Collection",
        });
      }

      if (request.paymentStatus !== "pending") {
        return res.status(400).json({
          message: "Payment is not in a valid pending state",
        });
      }
    }

    // Find food listing
    const listing = await FoodListing.findById(
      request.foodListing
    );

    if (!listing || listing.isDeleted) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    // Check available quantity
    if (listing.quantity < request.requestedQuantity) {
      return res.status(400).json({
        message: "Not enough food quantity available",
      });
    }

    // Reduce available quantity
    listing.quantity -= request.requestedQuantity;

    // Update listing status
    if (listing.quantity === 0) {
      listing.status = "collected";
    }

    await listing.save();

    // Update payment status
    if (request.requestType === "purchase") {
      request.paymentStatus = "paid";
    }

    // Update request status
    request.status = "collected";

    await request.save();

    res.status(200).json({
      message: "Payment and food collection confirmed successfully",
      request,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to confirm payment and collection",
      error: error.message,
    });
  }
};


// Select Payment Method (Buyer)
export const selectPaymentMethod = async (req, res) => {
  try {
    const { paymentMethod } = req.body;

    // Validate Request ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid request ID",
      });
    }

    // Validate payment method
    const allowedMethods = [
      "cash_on_collection",
      "bank_transfer",
    ];

    if (!allowedMethods.includes(paymentMethod)) {
      return res.status(400).json({
        message: "Please select a valid payment method",
      });
    }

    // Find request
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    // Check buyer ownership
    if (request.buyer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to update this request",
      });
    }

    // Only accepted requests can select payment
    if (request.status !== "accepted") {
      return res.status(400).json({
        message: "Payment method can only be selected for accepted requests",
      });
    }

    // Donations do not require payment
    if (request.requestType !== "purchase") {
      return res.status(400).json({
        message: "Payment is not required for donation requests",
      });
    }

    // Do not allow payment method changes after payment
    if (request.paymentStatus === "paid") {
      return res.status(400).json({
        message: "Payment has already been completed",
      });
    }

    // Save payment method
    request.paymentMethod = paymentMethod;
    request.paymentStatus = "pending";

    await request.save();

    res.status(200).json({
      message: "Payment method selected successfully",
      request,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to select payment method",
      error: error.message,
    });
  }
};


























































































































































































