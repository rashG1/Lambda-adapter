import { Course,CourseInput } from "../models/course.model";
import { redisClient } from "../config/redis";
import { User } from "../models/user.model";
import { AppError, ConflictError, InternalServerError, NotFoundError, ValidationError } from "../errors/appError";

const CACHE_PREFIX = "course:";


export const createCourse = async (data: CourseInput) => {
    try{
       if(!data.name) throw new ValidationError("invalid empty data passed");
       const dupcourse=await Course.findOne({code:data.code});
       if(dupcourse) throw new ConflictError("course already have");
       const course=await Course.create(data);
       if(course){
       await redisClient.set(`${CACHE_PREFIX}${course.code}`,JSON.stringify(course));
       return course;
       }
       
    }catch(err:any){
        if(err instanceof AppError) throw err;
        throw new InternalServerError("Internel server error");
    }
};

export const getCourseByCode = async (code: string) => {

    try{
      if(!code)  throw new ValidationError("invalid empty data ");
      const cacheKey = `${CACHE_PREFIX}${code}`;

      const cached = await redisClient.get(cacheKey);
      if (cached) return JSON.parse(cached);

      const course=await Course.findOne({code:code});
      if(!course) throw new NotFoundError("course not found");
      return  course;

    }catch(err:any){
        if(err instanceof AppError) throw err;
        throw new InternalServerError("unepected server error");

    }
   

};


export  const getAllCourses=async()=>{
    try{
       const courses=await Course.find();
       if(courses.length==0) throw new NotFoundError("courses are  not available yet") ;
       return courses;
    }catch(err:any){
        if(err instanceof AppError) throw err;
        throw new InternalServerError("unexpected happend fetching all courses");
        
    }
};


export const updateCourse = async (code: string, data: CourseInput) => {
  try {
    if (!code || code.length ==0) throw new ValidationError("Invalid course ID");
    if(!data.name)  throw new ValidationError("Empty data passed");

    const updated = await Course.findOneAndUpdate({code}, data, { new: true });

    if (!updated) throw new NotFoundError("Course not found");

    await redisClient.set(`${CACHE_PREFIX}${updated.code}`,JSON.stringify(updated));
    return updated;
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error updating course");
  }
};

export const deleteCourse = async (courseCode: string) => {
  try {
    if(!courseCode) throw new ValidationError("Invalid Inputs");
    const course = await Course.findOneAndDelete({ code: courseCode });
    if (!course) throw new NotFoundError("Course not found");

    await User.updateMany(
      { courses: courseCode },
      { $pull: { courses: courseCode } }
    );

    await User.updateMany(
      { teaches: courseCode },
      { $pull: { teaches: courseCode } }
    );
    await redisClient.del(`${CACHE_PREFIX}${course.code}`);
    return true;
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error while deleting course");
  }
};
