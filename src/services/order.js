import models from "../models/index.js";
const { CartItem, Order, OrderItem, Product, sequelize } = models;

export const placeOrder = async ({ userId }) => {
  const items = await CartItem.findAll({ where: { userId } });
  if (!items.length) {
    const e = new Error("Cart is empty");
    e.status = 400;
    throw e;
  }

  return sequelize.transaction(async (t) => {
    let total = 0;
    for (const ci of items) {
      const prod = await Product.findByPk(ci.productId, {
        transaction: t,
        lock: t.LOCK.UPDATE,
      });

      if (!prod) {
        const e = new Error("Product not found");
        e.status = 404;
        throw e;
      }
      if (prod.stock < ci.quantity) {
        const e = new Error(`Product ${prod.name} out of stock`);
        e.status = 400;
        throw e;
      }

      prod.stock -= ci.quantity;
      await prod.save({ transaction: t });

      total += ci.priceAtAddition * ci.quantity;
    }

    const order = await Order.create(
      { userId, totalAmount: total, status: "pending" },
      { transaction: t }
    );

    const orderItems = items.map((ci) => ({
      orderId: order.id,
      productId: ci.productId,
      quantity: ci.quantity,
      price: ci.priceAtAddition,
    }));

    await OrderItem.bulkCreate(orderItems, { transaction: t });
    await CartItem.destroy({ where: { userId }, transaction: t });

    return await Order.findByPk(order.id, {
      include: [{ model: OrderItem, include: [Product] }],
      transaction: t,
    });
  });
};

export const getOrderHistory = async (userId) => {
  return await Order.findAll({
    where: { userId },
    include: [
      {
        model: OrderItem,
        include: [Product], // so we can also show product details
      },
    ],
    order: [["createdAt", "DESC"]],
  });
};
