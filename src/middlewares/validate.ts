import { Request, Response, NextFunction } from "express";
import { ZodType, z } from "zod";
export type ValidationSource = "body" | "query" | "params" | "headers";
export const validate =
  (schema: ZodType, source: ValidationSource = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[source]);
      req[source] = parsed;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          errors: error.flatten().fieldErrors,
        });
      }

      return res.status(500).json({
        success: false,
        message: "Unexpected error occurred",
      });
    }
  };

