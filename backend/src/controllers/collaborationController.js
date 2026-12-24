const Collaboration = require("../models/collaboration");
const NGO = require("../models/NGO");

// Get NGO profile belonging to logged-in user
const getMyNGO = async (userId) => {
  return await NGO.findOne({ user: userId });
};

// 1. Send collaboration request
const sendRequest = async (req, res) => {
  try {
    const senderNGO = await getMyNGO(req.user._id);

    if (!senderNGO) {
      return res.status(404).json({
        message: "Your NGO profile was not found",
      });
    }

    const { receiverNGO, purpose, message } = req.body;

    if (!receiverNGO || !purpose || !message) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    if (senderNGO._id.toString() === receiverNGO) {
      return res.status(400).json({
        message: "You cannot send a request to your own NGO",
      });
    }

    const receiver = await NGO.findById(receiverNGO);

    if (!receiver) {
      return res.status(404).json({
        message: "Receiver NGO not found",
      });
    }

    const existingRequest = await Collaboration.findOne({
      senderNGO: senderNGO._id,
      receiverNGO,
      status: "pending",
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "A pending request already exists",
      });
    }

    const collaboration = await Collaboration.create({
      senderNGO: senderNGO._id,
      receiverNGO,
      purpose,
      message,
    });

    res.status(201).json({
      message: "Collaboration request sent successfully",
      collaboration,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get received requests
const getReceivedRequests = async (req, res) => {
  try {
    const myNGO = await getMyNGO(req.user._id);

    if (!myNGO) {
      return res.status(404).json({ message: "NGO profile not found" });
    }

    const requests = await Collaboration.find({
      receiverNGO: myNGO._id,
    })
      .populate("senderNGO", "name category location logo")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Get sent requests
const getSentRequests = async (req, res) => {
  try {
    const myNGO = await getMyNGO(req.user._id);

    if (!myNGO) {
      return res.status(404).json({ message: "NGO profile not found" });
    }

    const requests = await Collaboration.find({
      senderNGO: myNGO._id,
    })
      .populate("receiverNGO", "name category location logo")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Accept or reject request
const updateRequestStatus = async (req, res) => {
  try {
    const myNGO = await getMyNGO(req.user._id);

    if (!myNGO) {
      return res.status(404).json({ message: "NGO profile not found" });
    }

    const { status } = req.body;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be accepted or rejected",
      });
    }

    const request = await Collaboration.findOne({
      _id: req.params.id,
      receiverNGO: myNGO._id,
      status: "pending",
    });

    if (!request) {
      return res.status(404).json({
        message: "Pending collaboration request not found",
      });
    }

    request.status = status;
    await request.save();

    res.status(200).json({
      message: `Collaboration request ${status} successfully`,
      request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  sendRequest,
  getReceivedRequests,
  getSentRequests,
  updateRequestStatus,
};
