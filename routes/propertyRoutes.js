const express = require("express");
const router = express.Router();

const {
  getProperties,
  searchProperties,
  createProperty,
  updateProperty,
  deleteProperty
} = require("../controllers/propertyController");

router.get("/search", searchProperties);
router.get("/", getProperties);
router.post("/", createProperty);
router.put("/:id", updateProperty);
router.patch("/:id", updateProperty);
router.delete("/:id", deleteProperty);

module.exports = router;