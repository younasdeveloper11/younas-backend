import Subscriber from "../models/subscriber_model.js";

export const subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // normalize
    const normalized = String(email).trim().toLowerCase();

    // check existing
    const exists = await Subscriber.findOne({ email: normalized });
    if (exists) {
      return res.status(200).json({ message: "Already subscribed", data: exists });
    }

    const subscriber = new Subscriber({ email: normalized });
    const saved = await subscriber.save();

    return res.status(201).json({ message: "Subscribed successfully", data: saved });
  } catch (error) {
    console.error("Subscribe error:", error);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message).join(", ");
      return res.status(400).json({ message: "Validation error", error: messages });
    }
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

export default subscribe;
