


const express = require("express");
const router = express.Router();

const {
  createRoom,
  getRooms
} = require("../controllers/roomController");

// Add room
router.post("/", createRoom);

// Get all rooms
router.get("/", getRooms);

module.exports = router;