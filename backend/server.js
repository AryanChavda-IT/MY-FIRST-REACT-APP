const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

/* Connect Database */
connectDB();

/* Middlewares */
app.use(express.json());
app.use(cors()); // Simple CORS

/* Routes */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/rooms", require("./routes/roomRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/packages", require("./routes/packageRoutes"));


/* Test Route */
app.get("/", (req, res) => {
  res.send("API Running Successfully");
});

/* Start Server */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
