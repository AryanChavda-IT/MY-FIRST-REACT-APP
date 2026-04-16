const express = require("express");
const router = express.Router();
const { 
  getStats, 
  getUsers, 
  deleteUser,
  getAllRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  getAllPackages,
  createPackage,
  updatePackage,
  deletePackage,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
  blockRoomDates
} = require("../controllers/adminController");
const { protect, admin } = require("../middleware/authMiddleware");

// All routes are protected by admin check
router.use(protect, admin);

/* Stats & Dashboard */
router.get("/stats", getStats);

/* User Management */
router.get("/users", getUsers);
router.delete("/users/:id", deleteUser);

/* Room Management */
router.get("/rooms", getAllRooms);
router.post("/rooms", createRoom);
router.put("/rooms/:id", updateRoom);
router.delete("/rooms/:id", deleteRoom);

/* Package Management */
router.get("/packages", getAllPackages);
router.post("/packages", createPackage);
router.put("/packages/:id", updatePackage);
router.delete("/packages/:id", deletePackage);

/* Booking Management */
router.get("/bookings", getAllBookings);
router.post("/bookings/block", blockRoomDates);
router.put("/bookings/:id/status", updateBookingStatus);
router.delete("/bookings/:id", deleteBooking);


module.exports = router;
