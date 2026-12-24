import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import userRoutes from "./routes/userRoutes.js"
import foodListingRoutes from "./routes/FoodListingRoutes.js"
import requestRoutes from "./routes/requestRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"

dotenv.config();
const app = express();
const PORT = 5000
const MONGODB_URI = process.env.MONGODB_URI;


app.use(express.json())
app.use("/api/users", userRoutes)
app.use("/api/food-listings", foodListingRoutes)
app.use("/api/requests", requestRoutes)
app.use("/api/admin", adminRoutes)

app.get("/", (req, res) => {
    res.send("Welcome to FarmRescue API!")
})

mongoose.connect(MONGODB_URI).then(()=>
    console.log("Database connected successfully")
).catch((error)=>{
    console.log("MongoDB connection error ",error)
})


app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`)
})
