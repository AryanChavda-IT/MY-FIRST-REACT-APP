const express = require("express");
const router = express.Router();
const { getAllRooms, getRoomById, createRoom } = require("../controllers/roomController");
const { protect, admin } = require("../middleware/authMiddleware");

router.route("/")
  .get(getAllRooms)
  .post(protect, admin, createRoom);

router.route("/:id")
  .get(getRoomById);

module.exports = router;
