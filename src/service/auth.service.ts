import {User} from "../models/user.model";
import { AppError,InternalServerError,ValidationError ,ConflictError,NotFoundError,UnauthorizedError} from "../errors/appError";
import { signupInputs,loginInputs } from "../models/user.model";
import { JWT_SECRET } from "../config/auth";
import jwt, { JwtPayload, Secret } from "jsonwebtoken";
import bcrypt from "bcrypt";

export const signup =async(data:signupInputs)=>{
    try{
     if (!data.name || !data.password || !data.email || !data.role || !data.password) throw new ValidationError("Invalid Sigup data");
     const sameuser = await User.findOne({email:data.email});
     if(sameuser) throw new ConflictError("email already exist");
    
     const user =await User.create(data);
     const resUser={name:user.name,email:user.email,role:user.role}
     return resUser;
    }catch (err){
      if(err instanceof AppError)  throw err;
      throw new InternalServerError("unexpected error occur during signup");
    }
    
};

export const login=async(data:loginInputs)=>{
    try{
        if(!data.email || !data.password) throw new ValidationError("Invalid login data");
        const user = await User.findOne({email:data.email});
        if(!user) throw new NotFoundError("user hasn't signup yet");
            
        const isMatch = await bcrypt.compare(data.password, user.password);
         if (!isMatch) {
         throw new UnauthorizedError("wrong password ");
         }
        const resUser={name:user.name,email:user.email,role:user.role}
        const token = jwt.sign({ userId: user.userId, role: user.role } as JwtPayload,JWT_SECRET as Secret,{ expiresIn: 3600});
        return { token, resUser };
      
  

    }catch(err){
       if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error during login");
    }
};