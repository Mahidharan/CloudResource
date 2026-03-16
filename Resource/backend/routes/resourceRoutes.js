const express = require("express");
const {
  uploadResource,
  getResources,
  filterResources,
  getResourceById,
  getMyResources,
  deleteResource,
} = require("../controllers/resourceController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// Faculty-only route for uploading academic resources.
router.post(
  "/upload",
  protect,
  authorizeRoles("faculty"),
  upload.single("file"),
  uploadResource,
);

// Shared route for all users to list resources.
router.get("/", getResources);

// Shared route to filter resources by degree and year.
router.get("/filter", filterResources);

// Faculty route to get own uploaded resources.
router.get("/my", protect, authorizeRoles("faculty"), getMyResources);

// Faculty route to delete own uploaded resource.
router.delete("/:id", protect, authorizeRoles("faculty"), deleteResource);

// Shared route to fetch single resource details by id.
router.get("/:id", getResourceById);

module.exports = router;
