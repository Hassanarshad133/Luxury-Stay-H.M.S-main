import express from "express";
import {
  createPackage,
  getPackages,
  getPackageById,
  updatePackage,
  deletePackage,
  assignRoomsToPackage,
  removeRoomFromPackage,
} from "../controllers/packageController.js";

const router = express.Router();

router.post("/create", createPackage);
router.get("/", getPackages);
router.get("/:id", getPackageById);
router.put("/:id", updatePackage);
router.delete("/:id", deletePackage);

// Assign and remove rooms
router.put("/assign-rooms/:packageId", assignRoomsToPackage);
router.put("/remove-room/:packageId", removeRoomFromPackage);

export default router;
