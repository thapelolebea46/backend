const express = require("express");
const Tenant = require("../models/Tenant");

const router = express.Router();

// Add Tenant
router.post("/", async (req, res) => {
  try {
    // Create a new tenant document using the data sent in the request body
    const tenant = new Tenant(req.body);

    // Save the document to the database
    const saved = await tenant.save();

    // Send the saved tenant data back to the client
    res.json(saved);
  } catch (err) {
    // Return error if validation or database save fails
    res.status(400).json({ message: err.message });
  }
});

// Get All Tenants from the database mongoDB
router.get("/", async (req, res) => {
  // Retrieve all tenant records from the database
  const tenants = await Tenant.find();

  // Send the list of tenants to the client
  res.json(tenants);
});

// Update Tenant
router.put("/:id", async (req, res) => {
  try {
    // Find tenant by ID and update it with the new request body data
    const updated = await Tenant.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // Return the updated document instead of the old one
    });

    // Send updated tenant data back to the client
    res.json(updated);
  } catch (err) {
    // Handle update errors
    res.status(400).json({ message: err.message });
  }
});

// Delete Tenant
router.delete("/:id", async (req, res) => {
  try {
    // Delete tenant by ID from the database
    await Tenant.findByIdAndDelete(req.params.id);

    // Send confirmation response
    res.json({ message: "Tenant deleted" });
  } catch (err) {
    // Handle deletion errors
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
