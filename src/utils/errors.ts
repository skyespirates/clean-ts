import { NextFunction, Request, Response } from "express";
import logger from "./logger";

export class RepositoryError extends Error {
  meta?: any;
  constructor(message: string, meta?: any) {
    super(message);
    this.name = "repository error";
    this.meta = meta;
  }
}

export class ServiceError extends Error {
  meta?: any;
  constructor(message: string, meta?: any) {
    super(message);
    this.name = "service error";
    this.meta = meta;
  }
}

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  logger.error(err);

  if (err instanceof RepositoryError) {
    return res.status(500).json({
      error: "DatabaseError",
      message: err.message,
    });
  }

  if (err instanceof ServiceError) {
    return res.status(400).json({
      error: "ServiceError",
      message: err.message,
    });
  }

  // fallback
  res.status(500).json({
    error: "InternalServerError",
    message: "Something went wrong",
  });
}
