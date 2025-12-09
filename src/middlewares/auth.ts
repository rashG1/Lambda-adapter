import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/auth"

export interface AuthRequest extends Request {
  user?: { userId: string; role: "Teacher" | "Student" | "Admin" };
}


export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ success: false, message: "No token provided" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ success: false, message: "Malformed token" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; role: string };
    req.user = { userId: decoded.userId, role: decoded.role as "Teacher" | "Student" | "Admin" };
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};


export const authorize = (...roles: ("Teacher" | "Student" | "Admin")[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ success: false, message: "Unauthorized" });
    if (!roles.includes(req.user.role)) return res.status(403).json({ success: false, message: "Forbidden" });
    next();
  };
};
