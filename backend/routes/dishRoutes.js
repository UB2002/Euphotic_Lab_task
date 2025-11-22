const express = require("express");
const router = express.Router();
const dishController = require("../controllers/dishController");

module.exports = (io) => {
  router.get("/", dishController.getDishes);
  router.put("/:id/toggle", dishController.toggleDishStatus(io));
  return router;
};
