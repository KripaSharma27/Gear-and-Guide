const express = require("express");
const router = express.Router();

router.post("/pay", (req, res) => {
  res.json({
    message: "Payment initiated",
    methods: ["UPI", "Card", "Net Banking"],
    qr: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=GearAndGuidePayment"
  });
});

module.exports = router;