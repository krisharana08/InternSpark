const express = require("express");
const router = express.Router();
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Company = require("../models/Company");

const razorpay = new Razorpay({
  key_id: "rzp_test_SW9lLn27Vd1yga",
  key_secret: "JQ0J3gSTo7eibvv6aAJm1YGa"
});

// ================= CREATE ORDER =================
router.post("/create-order", async (req, res) => {
  try {
    const order = await razorpay.orders.create({
      amount: 9900, // ₹99
      currency: "INR",
      receipt: "order_" + Date.now()
    });

    res.json(order);

  } catch (err) {
    console.error("CREATE ORDER ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});


// ================= VERIFY PAYMENT =================
router.post("/verify", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      companyId
    } = req.body;

    console.log("BODY:", req.body);

    // ❗ Check missing fields
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        message: "Missing payment data"
      });
    }

    // 🔥 FIX HERE (use REAL secret)
    const sign = crypto
      .createHmac("sha256", "JQ0J3gSTo7eibvv6aAJm1YGa")
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    console.log("Generated:", sign);
    console.log("Received:", razorpay_signature);

    // ✅ Verify
    if (sign === razorpay_signature) {

      await Company.findByIdAndUpdate(companyId, {
        hasPaid: true
      });

      return res.json({ success: true });

    } else {
      return res.status(400).json({
        message: "Signature mismatch"
      });
    }

  } catch (err) {
    console.error("VERIFY ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;