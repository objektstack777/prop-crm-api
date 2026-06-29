const express = require("express");
const router = express.Router();

const {
  generateMockProperty,
  generateMongoQuery
} = require("../controllers/aiController");

router.get("/mock-property", generateMockProperty);
router.post("/mongo-query", generateMongoQuery);

module.exports = router;