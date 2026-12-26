
import mongoose from "mongoose"

const requestSchema = new mongoose.Schema({

    foodListing: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "FoodListing",
        required: true
    },

    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    farmer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    requestedQuantity: {
        type: Number,
        required: true,
        min: 0.01
    },
    
     message: {
        type: String,
        default: ""
    },

    requestType: {
        type: String,
        enum: ["purchase", "donation"],
        required: true
    },

    paymentMethod: {
    type: String,
    enum: ["cash_on_collection", "bank_transfer", "not_required"],
    default: "not_required"
},

    paymentStatus: {
        type: String,
        enum: ["pending", "paid", "not_required"],
        default: "not_required"
    },

    status: {
        type: String,
        enum: ["pending", "accepted", "rejected", "cancelled", "completed"],
        default: "pending"
    }

}, {
    timestamps: true
})

const Request = mongoose.model("Request", requestSchema)

export default Request
