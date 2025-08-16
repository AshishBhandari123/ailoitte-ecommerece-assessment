import models from "../models/index.js";

const { Category } = models;

export const createCategory = async ({ name, description }) => {
  return Category.create({ name, description });
};

export const updateCategory = async (id, payload) => {
  const cat = await Category.findByPk(id);
  if (!cat) {
    const e = new Error("Category not found");
    e.status = 404;
    throw e;
  }
  await cat.update(payload);
  return cat;
};

export const deleteCategory = async (id) => {
  const cat = await Category.findByPk(id);
  if (!cat) {
    const e = new Error("Category not found");
    e.status = 404;
    throw e;
  }
  await cat.destroy();
  return true;
};

export const listCategories = async () => Category.findAll();
