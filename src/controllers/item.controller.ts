import { NextFunction, Request, Response } from "express";
import Item from "../models/item.model";
import Category from "../models/category.model";
import Brand from "../models/brand.model";

export const createItem = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const item = await Item.create(req.body);
    const categoryExist = await Category.findById(item.category._id);
    if (!categoryExist) {
      res.status(404).json({ message: "Category doesn't exists" });
      return;
    }
    const brandExist = await Brand.findById(item.brand._id);
    if (!brandExist) {
      res.status(404).json({ message: "Brand doesn't exists" });
      return;
    }
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};
export const getItem = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const item = await Item.find();
    res.json(item);
  } catch (error) {
    next(error);
  }
};
export const getItemById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      res.status(404).json({ message: "Item Not Found" });
      return;
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};
export const updateItem = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const reqCheck = req.body;
    if (reqCheck.category) {
      const categoryExist = await Category.findById(reqCheck.category._id);
      if (!categoryExist) {
        res.status(404).json({ message: "Category doesn't exists" });
        return;
      }
    }
    if (reqCheck.brand) {
      const brandExist = await Brand.findById(reqCheck.brand._id);
      if (!brandExist) {
        res.status(404).json({ message: "Brand doesn't exists" });
        return;
      }
    }
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      res.status(404).json({ message: "Item Not Found" });
      return;
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};
export const deleteItem = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404).json({ message: "Item Not Found" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
export const paginateItems = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const offset = parseInt(req.query.offset as string) || 0;
    const limit = parseInt(req.query.limit as string) || 10;
    const item = await Item.find().skip(offset).limit(limit);
    if (!item) {
      res.status(404).json({ message: "No Item Selected" });
      return;
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};
