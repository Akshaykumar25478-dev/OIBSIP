const express = require("express");

const adminMiddleware = require("../middleware/adminMiddleware");

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const auth = require("../middleware/authMiddleware");

const router = express.Router();


// ===============================
// USER ROUTES
// ===============================

// Place Order
router.post("/place", auth, placeOrder);


// Get My Orders
router.get("/my-orders", auth, getMyOrders);


// ===============================
// ADMIN ROUTES
// ===============================

// Get All Orders
router.get("/all", auth, adminMiddleware, getAllOrders);


// Update Order Status
router.put(
  "/update/:id",
  auth,
  adminMiddleware,
  updateOrderStatus
);


module.exports = router;