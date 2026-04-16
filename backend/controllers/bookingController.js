const Booking = require("../models/Booking");
const Room = require("../models/Room");

/**
 * Check Availability
 */
exports.checkAvailability = async (req, res) => {
  try {
    const { roomId, check_in, check_out } = req.body;
    
    // Simple dates
    const checkIn = new Date(check_in);
    const checkOut = new Date(check_out);

    // Find overlapping bookings for this room
    const conflictingBookings = await Booking.find({
      room_id: roomId,
      status: { $ne: "cancelled" },
      $or: [
        { check_in: { $lt: checkOut, $gte: checkIn } },
        { check_out: { $gt: checkIn, $lte: checkOut } },
        { check_in: { $lte: checkIn }, check_out: { $gte: checkOut } }
      ]
    });

    if (conflictingBookings.length > 0) {
      return res.status(200).json({ available: false, message: "Already booked for these dates." });
    }

    res.status(200).json({ available: true, message: "Available." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create Booking
 */
exports.createBooking = async (req, res) => {
  try {
    const { roomId, check_in, check_out, total_price } = req.body;

    const newCheckIn = new Date(check_in);
    const newCheckOut = new Date(check_out);

    // 1. Strict Date Overlap Check
    const existingBookings = await Booking.find({
      room_id: roomId,
      status: { $in: ["confirmed", "pending"] },
      $and: [
        { check_in: { $lt: newCheckOut } },
        { check_out: { $gt: newCheckIn } }
      ]
    });

    if (existingBookings.length > 0) {
      return res.status(400).json({ message: "Room not available for selected dates" });
    }

    // 2. Create Booking
    const booking = new Booking({
      user_id: req.user._id,
      room_id: roomId,
      check_in: newCheckIn,
      check_out: newCheckOut,
      total_price,
    });

    await booking.save();
    res.status(201).json(booking);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get Unavailable Dates for a room
 */
exports.getUnavailableDates = async (req, res) => {
  try {
    const bookings = await Booking.find({
      room_id: req.params.roomId,
      status: { $in: ["confirmed", "pending"] }
    }).select("check_in check_out");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * Get My Bookings
 */
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user_id: req.user._id }).populate("room_id");
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get All Bookings (Admin)
 */
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate("user_id", "name email")
      .populate("room_id", "name price");
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Cancel My Booking (User)
 */
exports.cancelMyBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Check if the booking belongs to the current user
    if (booking.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied. You can only cancel your own bookings." });
    }

    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({ message: "Booking cancelled successfully", booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};