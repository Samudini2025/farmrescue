import mongoose from "mongoose";
import FoodListing from "../models/FoodListing.js";
import uploadToCloudinary, {
  deleteFromCloudinary,
} from "../utils/cloudinaryUpload.js";
import Request from "../models/Request.js";

// Create Food Listing
export const createFoodListing = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      quantity,
      unit,
      price,
      listingType,
      location,
      expiryDate,
    } = req.body;

    // Check required fields
    if (
      !title?.trim() ||
      !category?.trim() ||
      !description?.trim() ||
      quantity === undefined ||
      quantity === null ||
      !unit?.trim() ||
      !listingType ||
      !location?.trim() ||
      !expiryDate
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    // Validate quantity
    if (
      !Number.isFinite(Number(quantity)) ||
      Number(quantity) <= 0
    ) {
      return res.status(400).json({
        message: "Quantity must be greater than 0",
      });
    }

    // Validate price
    if (
      price !== undefined &&
      (!Number.isFinite(Number(price)) || Number(price) < 0)
    ) {
      return res.status(400).json({
        message: "Price must be a valid non-negative number",
      });
    }

    // Validate category
if (!["Vegetables", "Fruits", "Other"].includes(category.trim())) {
  return res.status(400).json({
    message: "Invalid food category",
  });
}

// Validate unit
if (!["kg", "g", "pieces", "bundles"].includes(unit.trim())) {
  return res.status(400).json({
    message: "Invalid quantity unit",
  });
}

    // Validate listing type
    if (!["sale", "donation"].includes(listingType)) {
      return res.status(400).json({
        message: "Listing type must be sale or donation",
      });
    }

    // Donation must be free
    if (listingType === "donation" && Number(price || 0) !== 0) {
      return res.status(400).json({
        message: "Donation items must have a price of 0",
      });
    }

    // Validate expiry date
    const expiry = new Date(expiryDate);

    if (Number.isNaN(expiry.getTime())) {
      return res.status(400).json({
        message: "Please provide a valid expiry date",
      });
    }

    if (expiry < new Date()) {
      return res.status(400).json({
        message: "Expiry date cannot be in the past",
      });
    }

    // Upload image to Cloudinary
    let uploadedImageUrl = ""
    let uploadedImagePublicId = ""

    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer);
      uploadedImageUrl = uploadResult.secure_url;
      uploadedImagePublicId = uploadResult.public_id;
    }

    // Create new food listing
    const newListing = new FoodListing({
      title: title.trim(),
      category: category.trim(),
      description: description.trim(),
      quantity: Number(quantity),
      unit: unit.trim(),
      price: Number(price || 0),
      listingType,
      location: location.trim(),
      expiryDate: expiry,
      imageUrl: uploadedImageUrl,
      imagePublicId: uploadedImagePublicId,
      farmer: req.user.id,
    });

    // Save listing to MongoDB
    await newListing.save();

    res.status(201).json({
      message: "Food listing created successfully",
      listing: newListing,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create food listing",
      error: error.message,
    });
  }
};


// Get All Available Food Listings with Search and Filters
export const getAllFoodListings = async (req, res) => {
  try {
    const { search, category, location, listingType } = req.query;

    // Pagination values
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    // Default filter: Show only available and non-deleted listings
    const filter = {
      status: "available",
      isDeleted: false,
    };

    // Search by food name
    if (search?.trim()) {
      filter.title = {
        $regex: search.trim(),
        $options: "i",
      };
    }

    // Filter by category
    if (category?.trim()) {
      filter.category = {
        $regex: `^${category.trim()}$`,
        $options: "i",
      };
    }

    // Filter by location
    if (location?.trim()) {
      filter.location = {
        $regex: location.trim(),
        $options: "i",
      };
    }

    // Filter by listing type
    if (listingType && ["sale", "donation"].includes(listingType)) {
      filter.listingType = listingType;
    } else if (listingType) {
      return res.status(400).json({
        message: "Listing type must be sale or donation",
      });
    }

    // Get total number of matching listings
    const totalListings = await FoodListing.countDocuments(filter);

    // Get food listings
    const listings = await FoodListing.find(filter)
      .populate("farmer", "name address")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      message: "Food listings retrieved successfully",
      currentPage: page,
      totalPages: Math.ceil(totalListings / limit),
      totalListings,
      listingsPerPage: limit,
      count: listings.length,
      listings,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve food listings",
      error: error.message,
    });
  }
};


// Get My Food Listings
export const getMyFoodListings = async (req, res) => {
  try {
    const listings = await FoodListing.find({
      farmer: req.user.id,
      isDeleted: false,
    })
      .populate("farmer", "name email phone address")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your food listings retrieved successfully",
      listings,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve your food listings",
      error: error.message,
    });
  }
};


// Get Food Listing By ID
export const getFoodListingById = async (req, res) => {
  try {
    // Validate Food Listing ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid food listing ID",
      });
    }
    const listing = await FoodListing.findById(req.params.id)
      .populate("farmer", "name address phone");

    if (!listing) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    res.status(200).json({
      message: "Food listing retrieved successfully",
      listing,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve food listing",
      error: error.message,
    });
  }
};


// Update Food Listing
export const updateFoodListing = async (req, res) => {
  try {
    // Validate Food Listing ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid food listing ID",
      });
    }

    // Find Food Listing
    const listing = await FoodListing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    // Check farmer ownership
    if (listing.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to update this listing",
      });
    }

    // Allowed fields
    const allowedFields = [
      "title",
      "category",
      "description",
      "quantity",
      "unit",
      "price",
      "listingType",
      "location",
      "expiryDate",
    ];

    // Update only allowed fields
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        listing[field] = req.body[field];
      }
    });

    // Validate text fields
    const textFields = [
      "title",
      "category",
      "description",
      "unit",
      "location",
    ];

    for (const field of textFields) {
      if (typeof listing[field] !== "string" || !listing[field].trim()) {
        return res.status(400).json({
          message: `${field} cannot be empty`,
        });
      }

      listing[field] = listing[field].trim();
    }

    // Validate quantity
    if (
      !Number.isFinite(Number(listing.quantity)) ||
      Number(listing.quantity) <= 0
    ) {
      return res.status(400).json({
        message: "Quantity must be greater than 0",
      });
    }

    listing.quantity = Number(listing.quantity);

    // Validate price
    if (
      !Number.isFinite(Number(listing.price)) ||
      Number(listing.price) < 0
    ) {
      return res.status(400).json({
        message: "Price must be a valid non-negative number",
      });
    }

    listing.price = Number(listing.price);

    // Validate category
    if (!["Vegetables", "Fruits", "Other"].includes(listing.category)) {
         return res.status(400).json({
        message: "Invalid food category",
      });
    }

    // Validate unit
    if (!["kg", "g", "pieces", "bundles"].includes(listing.unit)) {
        return res.status(400).json({
        message: "Invalid quantity unit",
     });
    }

    // Validate listing type
    if (!["sale", "donation"].includes(listing.listingType)) {
      return res.status(400).json({
        message: "Listing type must be sale or donation",
      });
    }

    // Donation must be free
    if (
      listing.listingType === "donation" &&
      listing.price !== 0
    ) {
      return res.status(400).json({
        message: "Donation items must have a price of 0",
      });
    }

    // Validate expiry date
    const expiry = new Date(listing.expiryDate);

    if (Number.isNaN(expiry.getTime())) {
      return res.status(400).json({
        message: "Please provide a valid expiry date",
      });
    }

    if (expiry < new Date()) {
      return res.status(400).json({
        message: "Expiry date cannot be in the past",
      });
    }

    listing.expiryDate = expiry;

    // Upload new image if provided
    let oldImagePublicId = null;

    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer);

      oldImagePublicId = listing.imagePublicId;

      listing.imageUrl = uploadResult.secure_url;
      listing.imagePublicId = uploadResult.public_id;
    }

    // Save updated listing
    await listing.save();

    // Delete old image after successful database update
    if (oldImagePublicId) {
      try {
        await deleteFromCloudinary(oldImagePublicId);
      } catch (imageError) {
        console.error("Old Cloudinary image deletion failed:", imageError.message);
      }
    }

    res.status(200).json({
      message: "Food listing updated successfully",
      listing,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update food listing",
      error: error.message,
    });
  }
}

// Delete Food Listing (Soft Delete)
export const deleteFoodListing = async (req, res) => {
  try {
    // Validate Food Listing ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid food listing ID",
      });
    }

    // Find Food Listing
    const listing = await FoodListing.findById(req.params.id);

    if (!listing || listing.isDeleted) {
      return res.status(404).json({
        message: "Food listing not found",
      });
    }

    // Check farmer ownership
    if (listing.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not authorized to delete this listing",
      });
    }

    // Soft Delete Food Listing
    listing.isDeleted = true;
    await listing.save();

    res.status(200).json({
      message: "Food listing deleted successfully. Request history preserved.",
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete food listing",
      error: error.message,
    });
  }
};








































