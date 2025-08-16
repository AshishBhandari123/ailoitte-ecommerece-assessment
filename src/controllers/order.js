import * as orderService from "../services/order.js";
import models from "../models/index.js";
const { Order, OrderItem, Product } = models;

export const place = async (req, res, next) => {
  try {
    const order = await orderService.placeOrder({ userId: req.user.id });
    res.status(201).json({
      error: false,
      message: "Order Placed Successfully",
      data: order,
    });
  } catch (err) {
    next(err);
  }
};

export const list = async (req, res, next) => {
  try {
    const includeOptions = [
      {
        model: OrderItem,
        include: [Product],
      },
    ];

    let orders;
    if (req.user.role === "admin") {
      orders = await Order.findAll({ include: includeOptions });
    } else {
      orders = await Order.findAll({
        where: { userId: req.user.id },
        include: includeOptions,
      });
    }

    res.status(200).json({
      error: false,
      data: orders,
    });
  } catch (err) {
    next(err);
  }
};

export const orderHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await orderService.getOrderHistory(userId);

    res.json({
      success: true,
      data: orders,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
