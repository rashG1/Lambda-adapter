import { AppError } from "../errors/appError";
import * as assignmentService from "../service/courseAssignment.service";
import { Request, Response } from "express";

export const enrollCourse= async(req: Request, res: Response) => {
  try {
    const result = await assignmentService.enrollStudentToCourse(req.params.userId,req.params.courseId);
    return res.status(201).json({success:true,data:result});
  } catch (err) {
      if (err instanceof AppError) {
        return res.status(err.statusCode).json({success:false,message:err.message});
      }
      return res.status(500).json({success:false,message:"unexpected server error"});
       
  }
};

export const assignTeacher= async (req: Request, res: Response) => {
  try {
    const assign = await assignmentService.assignTeacherToCourse(req.params.userId,req.params.courseId);
    if (!assign) return res.status(404).json({ message: "Assignment not found" });
    
     return res.status(200).json({success:true,data:assign});
    
  
  } catch (err) {
       if (err instanceof AppError) {
        return res.status(err.statusCode).json({success:false,message:err.message});
      }
      return res.status(500).json({success:false,message:"unexpected server error"});
       
  }
};


export const unEnrollStudent = async (req: Request, res: Response) => {
  try {
    const result = await assignmentService.unEnrollStudentFromCourse(
      req.params.userId,
      req.params.courseId
    );
    return res.status(200).json({ success: true, data: result });

  } catch (err) {
    if (err instanceof AppError)
      return res.status(err.statusCode).json({ success: false, message: err.message });

    return res.status(500).json({ success: false, message: "Unexpected server error" });
  }
};

export const unAssignTeacher = async (req: Request, res: Response) => {
  try {
    const result = await assignmentService.unAssignTeacherFromCourse(
      req.params.userId,
      req.params.courseId
    );
    return res.status(200).json({ success: true, data: result });

  } catch (err) {
    if (err instanceof AppError)
      return res.status(err.statusCode).json({ success: false, message: err.message });

    return res.status(500).json({ success: false, message: "Unexpected server error" });
  }
};

export const getStudents = async (req: Request, res: Response) => {
  try {
    const result = await assignmentService.getStudentsByCourse(req.params.courseId);
    return res.status(200).json({ success: true, data: result });

  } catch (err) {
    if (err instanceof AppError)
      return res.status(err.statusCode).json({ success: false, message: err.message });

    return res.status(500).json({ success: false, message: "Unexpected server error" });
  }
};

export const getTeachers = async (req: Request, res: Response) => {
  try {
    const result = await assignmentService.getTeachersByCourse(req.params.courseId);
    return res.status(200).json({ success: true, data: result });

  } catch (err) {
    if (err instanceof AppError)
      return res.status(err.statusCode).json({ success: false, message: err.message });

    return res.status(500).json({ success: false, message: "Unexpected server error" });
  }
};


