const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");
const Event = require("../models/Event");
const protect = require("../middleware/authMiddleware");


// =====================================
// STUDENT - Register for Event
// =====================================
router.post("/", protect, async (req, res) => {
  try {
    const { eventId } = req.body;

    if (!eventId) {
      return res.status(400).json({ message: "Event ID is required" });
    }

    // Check if event exists
    const eventExists = await Event.findById(eventId);
    if (!eventExists) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Prevent duplicate registration
    const alreadyRegistered = await Registration.findOne({
      student: req.student,
      event: eventId,
    });

    if (alreadyRegistered) {
      return res.status(400).json({
        message: "Already registered for this event",
      });
    }

    const registration = new Registration({
      student: req.student,
      event: eventId,
      status: "Pending",
    });

    await registration.save();

    res.status(201).json({
      message: "Registered successfully",
      registration,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// =====================================
// STUDENT - Get My Registrations
// =====================================
router.get("/my", protect, async (req, res) => {
  try {
    const registrations = await Registration.find({
      student: req.student,
    })
      .populate("student")
      .populate("event");

    res.json(registrations);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// =====================================
// ADMIN - Get All Registrations
// =====================================
router.get("/", async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("student")  // 🔥 FIX FOR YOUR ERROR
      .populate("event");   // 🔥 FIX FOR YOUR ERROR

    res.status(200).json(registrations);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// =====================================
// ADMIN - Update Registration Status
// =====================================
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Accepted", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    registration.status = status;
    await registration.save();

    res.json({
      message: "Status updated successfully",
      registration,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

// const express = require("express");
// const router = express.Router();
// const Registration = require("../models/Registration");
// const Event = require("../models/Event");

// // POST - Register for event
// router.post("/", async (req, res) => {
//   try {
//     const { eventId } = req.body;

//     if (!eventId) {
//       return res.status(400).json({ message: "Event ID required" });
//     }

//     const registration = new Registration({
//       event: eventId,
//       status: "Pending"
//     });

//     await registration.save();

//     res.status(201).json({
//       message: "Registered successfully",
//       registration
//     });

//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });


// module.exports = router;


