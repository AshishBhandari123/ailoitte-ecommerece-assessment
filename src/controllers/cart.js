import * as cartService from "../services/cart.js";

export const add = async (req, res, next) => {
  try {
    const item = await cartService.addToCart({
      userId: req.user.id,
      ...req.body,
    });
    res.status(201).json({
      error: false,
      message: "Product added to cart",
    });
  } catch (err) {
    next(err);
  }
};

export const view = async (req, res, next) => {
  try {
    const cart = await cartService.viewCart({ userId: req.user.id });
    res.status(200).json({
      error: false,
      data: cart,
    });
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await cartService.removeFromCart({
      userId: req.user.id,
      cartItemId: req.params.id,
    });
    res.status(200).json({
      error: false,
      message: "Item removed successfully",
    });
  } catch (err) {
    next(err);
  }
};
