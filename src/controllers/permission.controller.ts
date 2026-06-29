import { NextFunction, Request, Response } from "express";
import Permission from "../models/permission.model";

export const createPermission = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const permission = await Permission.create(req.body);
    res.status(201).json(permission);
  } catch (error) {
    next(error);
  }
};
export const getPermission = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const permission = await Permission.find();
    res.json(permission);
  } catch (error) {
    next(error);
  }
};
export const getPermissionById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const permission = await Permission.findById(req.params.id);
    if (!permission) {
      res.status(404).json({ message: "Permission Not Found" });
      return;
    }
    res.json(permission);
  } catch (error) {
    next(error);
  }
};
export const updatePermission = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const permission = await Permission.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );
    if (!permission) {
      res.status(404).json({ message: "Permission Not Found" });
      return;
    }
    res.json(permission);
  } catch (error) {
    next(error);
  }
};
export const deletePermission = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const permission = await Permission.findByIdAndDelete(req.params.id);
    if (!permission) {
      res.status(404).json({ message: "Permission Not Found" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
