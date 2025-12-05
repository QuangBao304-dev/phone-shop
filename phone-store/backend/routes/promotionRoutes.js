const express = require("express");
const router = express.Router();
const {
  getPromotions,
  createPromotion,
  deletePromotion,
  seedPromotions,
  checkPromotion,
} = require("../controllers/promotionController");

router.get("/", getPromotions);
router.post("/", createPromotion);
router.delete("/:id", deletePromotion);
router.get("/seed", seedPromotions);
router.post("/check", checkPromotion);

module.exports = router;
