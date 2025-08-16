import * as productService from "../services/product.js";

export const create = async (req, res, next) => {
  try {
    const product = await productService.createProduct({
      body: req.body,
      file: req.file,
    });
    res.status(201).json({
      error: false,
      message: "Product Created Successfully",
    });
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const product = await productService.updateProduct(req.params.id, {
      body: req.body,
      file: req.file,
    });
    res.status(200).json({
      error: false,
      message: "Product Updated Successfully",
    });
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.status(200).json({
      error: false,
      message: "Product Deleted Successfully",
    });
  } catch (err) {
    next(err);
  }
};

export const list = async (req, res, next) => {
  try {
    const out = await productService.listProducts(req.query);
    res.status(200).json({
      error: false,
      message: "Product Fetched Successfully",
      data: out,
    });
  } catch (err) {
    next(err);
  }
};
