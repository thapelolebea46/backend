const mongoose = require("mongoose");

// Define Tenant schema
const tenantSchema = new mongoose.Schema({
  fullname: { type: String, required: true },       // Tenant's full name (mandatory)
  nextOfKin: { type: String, require: true },       // Next of kin contact (mandatory)
  contact: { type: String, required: true },        // Tenant's contact number (mandatory)
  roomNumber: { type: String, required: true },     // Room number assigned (mandatory)
  
  
  // If my tenant schema changes frequently (new fields, optional info, etc),
  // I can allow a flexible field using a "mixed" type or subdocument:
  
});

// Export Tenant model
module.exports = mongoose.model("Tenant", tenantSchema);
