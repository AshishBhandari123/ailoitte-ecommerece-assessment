import { Op } from "sequelize";
import models from "../models/index.js";
import { uploadBuffer } from "../config/cloudinary.js";

const { Product, Category } = models;

export const createProduct = async ({ body, file }) => {
  const { name, description, price, stock, categoryId } = body;
  let imageUrl = null;
  if (file?.buffer) {
    const res = await uploadBuffer(file.buffer, "products");
    imageUrl = res.secure_url;
  }
  const product = await Product.create({
    name,
    description,
    price: Number(price),
    stock: Number(stock),
    categoryId,
    imageUrl,
  });
  return product;
};

export const updateProduct = async (id, { body, file }) => {
  const product = await Product.findByPk(id);
  if (!product) {
    const e = new Error("Product not found");
    e.status = 404;
    throw e;
  }
  if (file?.buffer) {
    const res = await uploadBuffer(file.buffer, "products");
    body.imageUrl = res.secure_url;
  }
  await product.update({
    ...body,
    price: body.price ? Number(body.price) : product.price,
    stock: body.stock ? Number(body.stock) : product.stock,
  });
  return product;
};

export const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) {
    const e = new Error("Product not found");
    e.status = 404;
    throw e;
  }
  await product.destroy();
  return true;
};

export const listProducts = async ({
  page = 1,
  limit = 10,
  minPrice,
  maxPrice,
  categoryId,
  q,
}) => {
  const where = {};
  if (minPrice || maxPrice) {
    if (minPrice && maxPrice)
      where.price = { [Op.between]: [Number(minPrice), Number(maxPrice)] };
    else if (minPrice) where.price = { [Op.gte]: Number(minPrice) };
    else if (maxPrice) where.price = { [Op.lte]: Number(maxPrice) };
  }
  if (categoryId) where.categoryId = categoryId;
  if (q) where.name = { [Op.iLike]: `%${q}%` };

  const offset = (Number(page) - 1) * Number(limit);
  const { count, rows } = await Product.findAndCountAll({
    where,
    include: [{ model: Category, attributes: ["id", "name"] }],
    limit: Number(limit),
    offset,
    order: [["createdAt", "DESC"]],
  });
  return {
    meta: {
      total: count,
      page: Number(page),
      limit: Number(limit),
      pages: Math.ceil(count / limit),
    },
    data: rows,
  };
};
