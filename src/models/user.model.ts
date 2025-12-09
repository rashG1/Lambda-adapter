import mongoose, { Schema, Types, Document } from "mongoose";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";

export type UserInput = {
  userId: string;
  name: string;
  password:string,
  email: string;
  role: "Teacher" | "Student" |"Admin";
  courses?: string[];   
  teaches?: string[];   
};

export type UserData = {
  name: string;
  email: string;
  role: "Teacher" | "Student"|"Admin";
};

export type signupInputs={
  name: string;
  email: string;
  role: "Teacher" | "Student" |"Admin";
  password:string;
};

export type loginInputs={
  email: string;
  password:string;
};

const userSchema = new Schema<UserInput>({
  userId: { type: String, unique: true },
  name: { type: String, required: true },
  password:{type:String,required:true},
  email: { type: String, required: true, unique: true },
  role: { type: String, required: true, enum: ["Teacher", "Student","Admin"] },
  courses: [{ type: String, ref: "Course" }],  
  teaches: [{ type: String, ref: "Course" }],  
});




userSchema.pre("save", async function () {
  if (!this.isNew) return; 
  if (this.userId) return;  

  let newId="";
  let exists = true;
  const UserModel = mongoose.model<UserInput>("User");
  while (exists) {
    newId = "USR-" + uuidv4();             
    exists = !!(await UserModel.exists({ userId: newId }));
  }

  this.userId = newId;
});


userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});




export const User = mongoose.model<UserInput>("User", userSchema);
