import Package from "../models/PackageModel.js";
import Room from "../models/RoomModel.js";

// CREATE PACKAGE
export const createPackage = async (req, res) => {
  try {
    const { packageName, description, price, services, rooms } = req.body;

    // Validate rooms if provided
    if (rooms && rooms.length > 0) {
      const existingRooms = await Room.find({ _id: { $in: rooms } });
      if (existingRooms.length !== rooms.length) {
        return res.status(400).json({
          success: false,
          message: "One or more roomIds are invalid",
        });
      }
    }

    const newPackage = await Package.create({
      packageName,
      description,
      price,
      services: services || [],
      rooms: rooms || [],
    });

    return res.status(201).json({
      success: true,
      package: newPackage,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err,
    });
  }
};

// GET ALL PACKAGES
export const getPackages = async (req, res) => {
  try {
    const packages = await Package.find().populate("rooms");
    return res.status(200).json({ success: true, packages });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error: err });
  }
};

// GET PACKAGE BY ID
export const getPackageById = async (req, res) => {
  try {
    const packageData = await Package.findById(req.params.id).populate("rooms");

    if (!packageData)
      return res
        .status(404)
        .json({ success: false, message: "Package not found" });

    return res.status(200).json({ success: true, package: packageData });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error: err });
  }
};

// UPDATE PACKAGE
export const updatePackage = async (req, res) => {
  try {
    const { rooms } = req.body;

    // Room check if provided
    if (rooms && rooms.length > 0) {
      const existingRooms = await Room.find({ _id: { $in: rooms } });
      if (existingRooms.length !== rooms.length) {
        return res.status(400).json({
          success: false,
          message: "One or more roomIds are invalid",
        });
      }
    }

    const updatedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("rooms");

    return res.status(200).json({
      success: true,
      updatedPackage,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error: err });
  }
};

// DELETE PACKAGE
export const deletePackage = async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    return res
      .status(200)
      .json({ success: true, message: "Package deleted successfully" });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error: err });
  }
};

// ASSIGN ROOMS TO PACKAGE
export const assignRoomsToPackage = async (req, res) => {
  try {
    const { rooms } = req.body;

    const packageData = await Package.findById(req.params.packageId);
    if (!packageData)
      return res
        .status(404)
        .json({ success: false, message: "Package not found" });

    packageData.rooms = rooms;
    await packageData.save();

    return res.status(200).json({
      success: true,
      package: packageData,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error: err });
  }
};

// REMOVE ROOM FROM PACKAGE
export const removeRoomFromPackage = async (req, res) => {
  try {
    const { roomId } = req.body;

    const packageData = await Package.findById(req.params.packageId);
    if (!packageData)
      return res
        .status(404)
        .json({ success: false, message: "Package not found" });

    packageData.rooms = packageData.rooms.filter(
      (id) => id.toString() !== roomId
    );

    await packageData.save();

    return res.status(200).json({
      success: true,
      package: packageData,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error", error: err });
  }
};
