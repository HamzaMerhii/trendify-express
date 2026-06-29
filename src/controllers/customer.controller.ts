import { NextFunction, Request, Response } from "express";
import Customer from "../models/customer.model";
import bcrypt from "bcrypt";

export const createCustomer = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    req.body.password = await bcrypt.hash(req.body.password, 10);
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
};
export const getCustomer = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const customer = await Customer.find();
    res.json(customer);
  } catch (error) {
    next(error);
  }
};
export const getCustomerById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      res.status(404).json({ message: "Customer Not Found" });
      return;
    }
    res.json(customer);
  } catch (error) {
    next(error);
  }
};
export const updateCustomer = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!customer) {
      res.status(404).json({ message: "Customer Not Found" });
      return;
    }
    res.json(customer);
  } catch (error) {
    next(error);
  }
};
export const deleteCustomer = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      res.status(404).json({ message: "Customer Not Found" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
