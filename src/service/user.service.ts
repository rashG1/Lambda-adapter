import { User, UserInput,UserData} from "../models/user.model";
import{Course,CourseInput} from "../models/course.model"
import { redisClient } from "../config/redis";
import {  ValidationError, ConflictError, NotFoundError,InternalServerError, AppError} from "../errors/appError";

const CACHE_PREFIX = "user:";


export const createUser = async (data: Partial<UserInput>) => {
    try {
        if (!data.name || !data.email || !data.role) {
            throw new ValidationError("Name, email, and role are required");
        }

        const existing = await User.findOne({ email: data.email });
        if (existing) throw new ConflictError("Email already exists");

        const user = await User.create(data);

        await redisClient.set(`${CACHE_PREFIX}${user.userId}`, JSON.stringify(user));

        return user;

    } catch (err: any) {
        if (err instanceof ValidationError || err instanceof ConflictError) throw err;
        console.error("Unexpected createUser error:", err);
        throw new InternalServerError("Unexpected error while creating user");
    }
};



export const getUserById = async (id: string) => {
    try {
        if(!id) throw new ValidationError("need to pass id");
        const cached = await redisClient.get(`${CACHE_PREFIX}${id}`);
        if (cached) return JSON.parse(cached);

        const user = await User.findOne({userId:id});
        if (!user) throw new NotFoundError("User not found");

        await redisClient.set(`${CACHE_PREFIX}${id}`, JSON.stringify(user));
        return user;

    } catch (err: any) {
        if (err instanceof NotFoundError) throw err;
        console.error("Unexpected getUserById error:", err);
        throw new InternalServerError("Unexpected error while fetching user");
    }
};



export const getAllUsers = async () => {
    try {
        return await User.find();
    } catch (err: any) {
        console.error("Unexpected getAllUsers error:", err);
        throw new InternalServerError("Unexpected error while fetching users");
    }
};



export const updateUser = async (id: string, data: Partial<UserData>) => {
    try {
        
        const user = await User.findOneAndUpdate({userId:id}, data, { new: true });
        if (!user) throw new NotFoundError("User not found");

        await redisClient.set(`${CACHE_PREFIX}${id}`, JSON.stringify(user));
        return user;

    } catch (err: any) {
        if (err instanceof NotFoundError) throw err;
        console.error("Unexpected updateUser error:", err);
        throw new InternalServerError("Unexpected error while updating user");
    }
};



export const deleteUser = async (id: string) => {
    try {
        
        const user = await User.findOneAndDelete({userId:id});
        if (!user) throw new NotFoundError("User not found");

        await redisClient.del(`${CACHE_PREFIX}${id}`);
        return true;

    } catch (err: any) {
        if (err instanceof NotFoundError) throw err;
        console.error("Unexpected deleteUser error:", err);
        throw new InternalServerError("Unexpected error while deleting user");
    }
};


export const getUserByRole = async(role:string)=>{
    try{
        if(role !== "Teacher" && role !== "Student"  && role!="Admin") throw new ValidationError("Invalid role");
        const users =await User.find({role});
        if(!users) throw new NotFoundError(`${role}s are not available`);
        return users;
    }catch(err:any){
        if(err instanceof AppError) throw err;
        throw new InternalServerError(`unexpected error fetching user role : ${role}.`)
    }
    
};


export const getCoursesOfUser = async (userId: string) => {
  try {
    if (!userId) throw new ValidationError("Invalid userId");

    const user = await User.findOne({ userId : userId});
    if (!user) throw new NotFoundError("User not found");

    const courses: { code: string; name: string; role: "Student" | "Teacher" }[] = [];

   
    if (user.courses?.length) {
      const studentCourses = await Course.find({ code: { $in: user.courses } });
      studentCourses.forEach(c => courses.push({ code: c.code, name: c.name, role: "Student" }));
    }

   
    if (user.teaches?.length) {
      const teacherCourses = await Course.find({ code: { $in: user.teaches } });
      teacherCourses.forEach(c => courses.push({ code: c.code, name: c.name, role: "Teacher" }));
    }

    return {userId: user.userId, name: user.name,role: user.role,courses};
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error fetching user courses");
  }
};


