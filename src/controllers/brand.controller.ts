import { NextFunction, Request, Response } from "express";
import Brand from "../models/brand.model";

export const createBrand = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const brand = await Brand.create(req.body);
    res.status(201).json(brand);
  } catch (error) {
    next(error);
  }
};
export const getBrand = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const brand = await Brand.find();
    res.json(brand);
  } catch (error) {
    next(error);
  }
};
export const getBrandById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) {
      res.status(404).json({ message: "Brand Not Found" });
      return;
    }
    res.json(brand);
  } catch (error) {
    next(error);
  }
};
export const updateBrand = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const brand = await Brand.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!brand) {
      res.status(404).json({ message: "Brand Not Found" });
      return;
    }
    res.json(brand);
  } catch (error) {
    next(error);
  }
};
export const deleteBrand = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.id);
    if (!brand) {
      res.status(404).json({ message: "Brand Not Found" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
