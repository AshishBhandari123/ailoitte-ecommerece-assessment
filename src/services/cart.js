import models from "../models/index.js";
const { CartItem, Product } = models;

export const addToCart = async ({ userId, productId, quantity = 1 }) => {
  const product = await Product.findByPk(productId);
  if (!product) {
    const e = new Error("Product not found");
    e.status = 404;
    throw e;
  }
  if (product.stock < quantity) {
    const e = new Error("Insufficient stock");
    e.status = 400;
    throw e;
  }
  const existing = await CartItem.findOne({ where: { userId, productId } });
  if (existing) {
    existing.quantity += Number(quantity);
    await existing.save();
    return existing;
  }
  const item = await CartItem.create({
    userId,
    productId,
    quantity: Number(quantity),
    priceAtAddition: product.price,
  });
  return item;
};

export const viewCart = async ({ userId }) => {
  const items = await CartItem.findAll({
    where: { userId },
    include: ["Product"],
  });
  const total = items.reduce((s, i) => s + i.priceAtAddition * i.quantity, 0);
  return { items, total };
};

export const removeFromCart = async ({ userId, cartItemId }) => {
  const item = await CartItem.findOne({ where: { id: cartItemId, userId } });
  if (!item) {
    const e = new Error("Cart item not found");
    e.status = 404;
    throw e;
  }
  await item.destroy();
  return true;
};
