import { AppError, InternalServerError } from "../errors/appError";
import * as courseService from "../service/course.service";
import { Response,Request } from "express";

export const createCourse = async (req: Request, res: Response) => {
  try {
    const course = await courseService.createCourse(req.body);
    return res.status(201).json({success:true,data:course});
  } catch (err:any) {
     if(err instanceof AppError) {
      return res.status(err.statusCode).json({success:false,message:err.message})
     }
     return res.status(500).json({success:fail,message:"Unexpected server error"});
  }
};

export const getCourseByCourseCode= async (req: Request, res: Response) => {
  try {
    const course = await courseService.getCourseByCode(req.params.courseId);
    return res.status(200).json({success:true,data:course});
    
  } catch (err:any) {
    if(err instanceof AppError){
      return res.status(err.statusCode).json({success:false,message:err.message});
    }
    return res.status(500).json({success:fail,message:"unexpected occur when get a course"})
  }
};

export const getAllCourses =async (req:Request ,res:Response)=>{
  try{
  const courses= await courseService.getAllCourses();
  return res.status(200).json({success:true,data:courses});
  }catch(err:any){
     if(err instanceof AppError){
      return res.status(err.statusCode).json({success:false,message:err.message});

     }return res.status(500).json({success:false,message:"Unexpected error occcur while getin all courses"})
  }

};


export const updateCourse = async (req: Request, res: Response) => {
  try {
    const course = await courseService.updateCourse(req.params.courseId, req.body);
    return res.status(200).json({ success: true, data: course });
  } catch (err: any) {
    if (err instanceof AppError)
      return res.status(err.statusCode).json({ success: false, message: err.message });

    return res.status(500).json({ success: false, message: "Unexpected error while updating course" });
  }
};

export const deleteCourse = async (req: Request, res: Response) => {
  try {
    await courseService.deleteCourse(req.params.courseId);
    return res.status(200).json({ success: true, message: "Course removed successfully" });
  } catch (err: any) {
    if (err instanceof AppError)
      return res.status(err.statusCode).json({ success: false, message: err.message });

    return res.status(500).json({ success: false, message: "Unexpected error while deleting course" });
  }
};