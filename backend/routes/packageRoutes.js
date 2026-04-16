const express = require("express");
const router = express.Router();

const {
  getPackages,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage
} = require("../controllers/packageController");

const { protect } = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/adminMiddleware");

router.route("/")
  .get(getPackages)
  .post(protect, isAdmin, createPackage);

router.route("/:id")
  .get(getPackageById)
  .put(protect, isAdmin, updatePackage)
  .delete(protect, isAdmin, deletePackage);

module.exports = router;
