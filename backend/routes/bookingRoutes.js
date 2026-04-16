const express = require("express");
const router = express.Router();
const {
  createBooking,
  checkAvailability,
  getMyBookings,
  getAllBookings,
  cancelMyBooking,
  getUnavailableDates
} = require("../controllers/bookingController");
const { protect, admin } = require("../middleware/authMiddleware");

router.route("/")
  .post(protect, createBooking)
  .get(protect, admin, getAllBookings);

router.post("/check", checkAvailability);
router.get("/mybookings", protect, getMyBookings);
router.get("/my-bookings", protect, getMyBookings); // Added hyphenated version as requested
router.get("/availability/:roomId", getUnavailableDates);
router.put("/cancel/:id", protect, cancelMyBooking);

module.exports = router;