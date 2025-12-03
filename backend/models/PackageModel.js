import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    packageName: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },

    // MULTIPLE SERVICES
    services: {
      type: [String],
      default: [],
    },

    // MULTIPLE ROOMS (empty allowed)
    rooms: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Room",
        default: [],
      },
    ],
  },
  { timestamps: true }
);

const Package = mongoose.model("Package", packageSchema);

export default Package;
