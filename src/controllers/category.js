import * as categoryService from "../services/category.js";

export const create = async (req, res, next) => {
  try {
    const c = await categoryService.createCategory(req.body);
    res.status(201).json({
      error: false,
      message: "Product category created successfully.",
    });
  } catch (err) {
    next(err);
  }
};

export const list = async (req, res, next) => {
  try {
    const cats = await categoryService.listCategories();
    res.status(200).json({
      error: false,
      message: "Product Categories fetched successfully.",
      data: cats,
    });
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const c = await categoryService.updateCategory(req.params.id, req.body);
    res.status(200).json({
      error: false,
      message: "Category updated successfully",
    });
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await categoryService.deleteCategory(req.params.id);
    res.status(200).json({
      error: false,
      message: "Category removed successfully",
    });
  } catch (err) {
    next(err);
  }
};
