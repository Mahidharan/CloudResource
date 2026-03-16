const Resource = require("../models/Resource");
const cloudinary = require("../config/cloudinary");

// Uploads in-memory file buffer to Cloudinary and returns secure URL.
const uploadToCloudinary = (fileBuffer, originalName, mimetype) => {
  return new Promise((resolve, reject) => {
    const options = {
      resource_type: "auto",
      folder: "cloud-learning-resources",
      public_id: `${Date.now()}-${originalName.replace(/\s+/g, "-")}`,
      format: mimetype === "application/pdf" ? "pdf" : undefined,
    };

    const stream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );

    stream.end(fileBuffer);
  });
};

// Faculty uploads a resource file and metadata.
const uploadResource = async (req, res) => {
  try {
    const { title, description, degree, year, subject } = req.body;

    if (!title || !description || !degree || !year || !subject) {
      return res
        .status(400)
        .json({ message: "All resource fields are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "File upload is required" });
    }

    const cloudinaryResult = await uploadToCloudinary(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
    );

    const resource = await Resource.create({
      title,
      description,
      degree,
      year,
      subject,
      fileUrl: cloudinaryResult.secure_url,
      uploadedBy: req.user.id,
      uploadDate: new Date(),
    });

    return res
      .status(201)
      .json({ message: "Resource uploaded successfully", resource });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Upload failed", error: error.message });
  }
};

// Returns all resources sorted by latest upload date.
const getResources = async (_req, res) => {
  try {
    const resources = await Resource.find()
      .populate("uploadedBy", "name email")
      .sort({ uploadDate: -1 });

    return res.status(200).json(resources);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch resources", error: error.message });
  }
};

// Returns resources filtered by degree and year query params.
const filterResources = async (req, res) => {
  try {
    const { degree, year } = req.query;

    const query = {};
    if (degree) query.degree = degree;
    if (year) query.year = year;

    const resources = await Resource.find(query)
      .populate("uploadedBy", "name email")
      .sort({ uploadDate: -1 });

    return res.status(200).json(resources);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to filter resources", error: error.message });
  }
};

// Returns full details for one resource by id.
const getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id).populate(
      "uploadedBy",
      "name email",
    );

    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    return res.status(200).json(resource);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch resource", error: error.message });
  }
};

// Returns resources uploaded by currently logged-in faculty user.
const getMyResources = async (req, res) => {
  try {
    const resources = await Resource.find({ uploadedBy: req.user.id }).sort({
      uploadDate: -1,
    });
    return res.status(200).json(resources);
  } catch (error) {
    return res
      .status(500)
      .json({
        message: "Failed to fetch faculty resources",
        error: error.message,
      });
  }
};

// Allows faculty to delete their own uploaded resource.
const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    if (resource.uploadedBy.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "You can only delete your own resources" });
    }

    await Resource.findByIdAndDelete(req.params.id);

    return res.status(200).json({ message: "Resource deleted successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to delete resource", error: error.message });
  }
};

module.exports = {
  uploadResource,
  getResources,
  filterResources,
  getResourceById,
  getMyResources,
  deleteResource,
};
