const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ _id: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch feedback" });
  }
});


router.post("/", async (req, res) => {
  try {
    const { name, email, mobile, rating, experience } = req.body;

    if (!name || !email || !mobile || !rating || !experience) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const wordCount = experience.trim().split(/\s+/).length;
    if (wordCount > 30) {
      return res.status(400).json({ message: "Only 30 words allowed" });
    }

    const feedback = new Feedback({
      name,
      email,
      mobile,
      rating,
      experience
    });

    await feedback.save();

    res.status(201).json({ message: "Feedback saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
