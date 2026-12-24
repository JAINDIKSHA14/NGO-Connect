//- Fetch all registered NGOs.
//- View one NGO's details.
//- Allow an NGO account to create its profile.

const NGO = require("../models/NGO");

// Get all NGOs
const getAllNGOs = async (req, res) => {
  try {
    const ngos = await NGO.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(ngos);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch NGOs",
      error: error.message,
    });
  }
};

// Get single NGO by ID
const getNGOById = async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!ngo) {
      return res.status(404).json({
        message: "NGO not found",
      });
    }

    res.status(200).json(ngo);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch NGO",
      error: error.message,
    });
  }
};

// Create NGO profile
const createNGO = async (req, res) => {
  try {
    if (req.user.role !== "ngo") {
      return res.status(403).json({
        message: "Only NGO accounts can create an NGO profile",
      });
    }

    const existingNGO = await NGO.findOne({
      user: req.user._id,
    });

    if (existingNGO) {
      return res.status(400).json({
        message: "NGO profile already exists",
      });
    }

    const {
      name,
      description,
      category,
      location,
      website,
      phone,
      logo,
      coverImage,
    } = req.body;

    const ngo = await NGO.create({
      user: req.user._id,
      name,
      description,
      category,
      location,
      website,
      phone,
      logo,
      coverImage,
    });

    res.status(201).json({
      message: "NGO profile created successfully",
      ngo,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create NGO profile",
      error: error.message,
    });
  }
};

module.exports = {
  getAllNGOs,
  getNGOById,
  createNGO,
};