import { NextFunction, Request, Response } from "express";
import Order from "../models/order.model";
import bcrypt from "bcrypt";

export const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};
export const getOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const order = await Order.find();
    res.json(order);
  } catch (error) {
    next(error);
  }
};
export const getOrderById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404).json({ message: "Order Not Found" });
      return;
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
};
export const updateOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!order) {
      res.status(404).json({ message: "Order Not Found" });
      return;
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
};
export const deleteOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      res.status(404).json({ message: "Order Not Found" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
