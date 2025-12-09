
import { Request, Response } from "express";
import * as userService  from "../service/user.service";
import { AppError } from "../errors/appError";



export const createUser = async (req: Request, res: Response) => {
    try {
        const user = await userService.createUser(req.body);
        return res.status(201).json({ success: true, data: user });
    } catch (err: any) {
        if (err instanceof AppError) {
            return res.status(err.statusCode).json({ success: false, message: err.message });
        }
        return res.status(500).json({ success: false, message: "Unexpected server error" });
    }
};

export const getUser = async (req: Request, res: Response) => {
    try {
        const user = await userService.getUserById(req.params.userId);
        return res.status(200).json({ success: true, data: user });
    } catch (err: any) {
        if (err instanceof AppError) {
            return res.status(err.statusCode).json({ success: false, message: err.message });
        }
        return res.status(500).json({ success: false, message: "Unexpected server error" });
    }
};



export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await userService.getAllUsers();
        return res.status(200).json({ success: true, data: users });
    } catch (err: any) {
        return res.status(500).json({ success: false, message: "Unexpected server error" });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const user = await userService.updateUser(req.params.userId, req.body);
        return res.status(200).json({ success: true, data: user });
    } catch (err: any) {
        if (err instanceof AppError) {
            return res.status(err.statusCode).json({ success: false, message: err.message });
        }
        return res.status(500).json({ success: false, message: "Unexpected server error" });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        await userService.deleteUser(req.params.userId);
        return res.status(200).json({ success: true, message: "User deleted successfully" });
    } catch (err: any) {
        if (err instanceof AppError) {
            return res.status(err.statusCode).json({ success: false, message: err.message });
        }
        return res.status(500).json({ success: false, message: "Unexpected server error" });
    }
};


export  const getUserByRole = async(req:Request, res:Response)=>{
    try{
        const users= await userService.getUserByRole(req.params.role);
        return res.status(200).json({success:true, message:`fetch all ${req.params.role}s successfully`,data:users});

    }catch(err:any){
        if (err instanceof AppError){
            return res.status(err.statusCode).json({success:false,message:err.message});

        }
        return res.status(500).json({success: false, message: "Unexpected server error"});
    }
};

export const getUserCourses = async (req: Request, res: Response) => {
  try {
    const result = await userService.getCoursesOfUser(req.params.userId);
    return res.json({ success: true, data: result });
  } catch (err: any) {
    if (err instanceof AppError)
      return res.status(err.statusCode).json({ success: false, message: err.message });
    return res.status(500).json({ success: false, message: "Unexpected server error" });
  }
};


