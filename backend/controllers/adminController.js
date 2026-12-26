import User from "../models/User.js"
import mongoose from "mongoose"
import FoodListing from "../models/FoodListing.js"
import Request from "../models/Request.js"
import { deleteFromCloudinary } from "../utils/cloudinaryUpload.js"


// Get All Users (Admin)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({
      createdAt: -1,
    });

    res.status(200).json({
      message: "All users retrieved successfully",
      totalUsers: users.length,
      users,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve users",
      error: error.message,
    });
  }
};



// Get User By ID (Admin)
export const getUserById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User details retrieved successfully",
      user,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve user details",
      error: error.message,
    });
  }
};

// Delete User (Admin)
export const deleteUser = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        message: "Admin accounts cannot be deleted",
      });
    }

// Delete user's food listings and related images
    const userListings = await FoodListing.find({
        farmer: user._id,
    });

    for (const listing of userListings) {
        if (listing.imagePublicId) {
        await deleteFromCloudinary(listing.imagePublicId);
      }
  }

// Delete user's food listings
    await FoodListing.deleteMany({
      farmer: user._id,
    });

// Delete user's related requests
    await Request.deleteMany({
      $or: [
      { buyer: user._id },
      { farmer: user._id },
    ],
  });

// Delete user
await user.deleteOne();

    res.status(200).json({
      message: "User deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete user",
      error: error.message,
    });
  }
};



// Get All Food Listings (Admin)
export const getAllFoodListingsAdmin = async (req, res) => {
  try {
    const listings = await FoodListing.find()
      .populate("farmer", "name email address")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All food listings retrieved successfully",
      totalListings: listings.length,
      listings,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve food listings",
      error: error.message,
    });
  }
};

export const deleteFoodListingAdmin = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid food listing ID",
      });
    }

    const listing = await FoodListing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    // Delete image from Cloudinary
    if (listing.imagePublicId) {
      await deleteFromCloudinary(listing.imagePublicId);
    }

    // Delete food listing from database
    await listing.deleteOne();

    res.status(200).json({
      message: "Food listing and image deleted successfully by admin",
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete food listing",
      error: error.message,
    });
  }
};


// Get Admin Dashboard Statistics
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalFarmers = await User.countDocuments({
      role: "farmer",
    });

    const totalBuyers = await User.countDocuments({
      role: "buyer",
    });

    const totalListings = await FoodListing.countDocuments();

    const availableListings = await FoodListing.countDocuments({
      status: "available",
    });

    const pendingRequests = await Request.countDocuments({
      status: "pending",
    });

    res.status(200).json({
      message: "Dashboard statistics retrieved successfully",
      statistics: {
        totalUsers,
        totalFarmers,
        totalBuyers,
        totalListings,
        availableListings,
        pendingRequests,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve dashboard statistics",
      error: error.message,
    });
  }
};

// Get All Requests (Admin)
export const getAllRequestsAdmin = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("buyer", "name email phone")
      .populate("farmer", "name email phone")
      .populate("foodListing", "title category price unit listingType")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All requests retrieved successfully",
      totalRequests: requests.length,
      requests,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve requests",
      error: error.message,
    });
  }
};
