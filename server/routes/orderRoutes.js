
const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Order = require("../models/order");

const router = express.Router();

// AUTHENTICATION MIDDLEWARE
const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Please log in to continue."
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!mongoose.Types.ObjectId.isValid(decoded.userId)) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token."
      });
    }

    req.userId = decoded.userId;
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Your session has expired. Please log in again."
    });
  }
};

// CREATE NEW ORDER
router.post("/", verifyToken, async (req, res) => {
  try {
    const {
      products,
      deliveryAddress,
      paymentMethod
    } = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty."
      });
    }

    const {
      fullName,
      phone,
      address,
      city,
      pincode
    } = deliveryAddress || {};

    if (!fullName || !phone || !address || !city || !pincode) {
      return res.status(400).json({
        success: false,
        message: "Please provide complete delivery details."
      });
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit phone number."
      });
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 6-digit PIN code."
      });
    }

    if (paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Currently, only Cash on Delivery is available."
      });
    }

    const validProducts = products.every(item =>
      Number.isInteger(item.productId) &&
      typeof item.name === "string" &&
      item.name.trim().length > 0 &&
      Number.isFinite(item.price) &&
      item.price >= 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );

    if (!validProducts) {
      return res.status(400).json({
        success: false,
        message: "Invalid product information."
      });
    }

    const orderProducts = products.map(item => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image || ""
    }));

    const totalAmount = orderProducts.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const newOrder = await Order.create({
      user: req.userId,
      products: orderProducts,
      deliveryAddress: {
        fullName: fullName.trim(),
        phone,
        address: address.trim(),
        city: city.trim(),
        pincode
      },
      totalAmount,
      paymentMethod: "COD",
      paymentStatus: "Pending",
      orderStatus: "Confirmed"
    });

    res.status(201).json({
      success: true,
      message: "Your order has been placed successfully!",
      order: newOrder
    });

  } catch (error) {
    console.error("Create order error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to place your order. Please try again."
    });
  }
});

// GET LOGGED-IN CUSTOMER'S ORDERS
router.get("/my-orders", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    console.error("Fetch orders error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch your orders."
    });
  }
});

// CANCEL ORDER
router.patch("/:id/cancel", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID."
      });
    }

    // Only the owner can cancel their order.
    // Cancellation is allowed only before shipping.
    const order = await Order.findOneAndUpdate(
      {
        _id: id,
        user: req.userId,
        orderStatus: {
          $in: ["Confirmed", "Processing"]
        }
      },
      {
        $set: {
          orderStatus: "Cancelled"
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!order) {
      const existingOrder = await Order.findOne({
        _id: id,
        user: req.userId
      });

      if (!existingOrder) {
        return res.status(404).json({
          success: false,
          message: "Order not found."
        });
      }

      return res.status(400).json({
        success: false,
        message: `This order cannot be cancelled because its status is ${existingOrder.orderStatus}.`
      });
    }

    res.status(200).json({
      success: true,
      message: "Your order has been cancelled successfully.",
      order
    });

  } catch (error) {
    console.error("Cancel order error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to cancel your order. Please try again."
    });
  }
});

// GET A SINGLE ORDER
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    res.status(200).json({
      success: true,
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch order details."
    });
  }
});

module.exports = router;
