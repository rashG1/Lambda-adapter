import { Request, Response } from "express";
import { signupInputs, loginInputs } from "../models/user.model";
import * as AuthService from "../service/auth.service";

export const signup = async (req: Request, res: Response) => {
  try {
    const data: signupInputs = req.body;
    const user = await AuthService.signup(data);
    res.status(201).json({ success: true, data:user });
  } catch (err: any) {
    res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data: loginInputs = req.body;
    const { token, resUser } = await AuthService.login(data);
    res.json({ success: true, token, data:resUser });
  } catch (err: any) {
    res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};
