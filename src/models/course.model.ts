

import mongoose, { Schema, Document } from "mongoose";
import { v4 as uuidv4 } from "uuid";
// export const generateCourseCode = () => {
//   const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
//   let code = "CRS-";
//   for (let i = 0; i < 6; i++) {
//     code += chars[Math.floor(Math.random() * chars.length)];
//   }
//   return code;
// };

export type CourseInput = {
  name: string;
  code: string;
  description?: string;
}

export type CourseData={
  name: string;
  code: string;
  description?: string;
}

const courseSchema = new Schema<CourseInput>({
  name: { type: String, required: true },
  code: { type: String, unique: true },
  description: String,
});


// courseSchema.pre("save", async function () {

//   if (this.code) return;

//   let newCode = "";
//   let exists = true;

//   const CourseModel = mongoose.model<CourseInput>("Course");

//   while (exists) {
//     newCode = generateCourseCode();
//     exists = !!(await CourseModel.exists({ code: newCode }));

//   }

//   this.code = newCode;
// });

courseSchema.pre("save", async function () {
  if (!this.isNew) return; 
  if (this.code) return;   

  let newCode ="";
  let exists = true;
  const CourseModel = mongoose.model<CourseInput>("Course");
  while (exists) {
   newCode = "CRS-" + uuidv4();   
   exists = !!(await CourseModel.exists({ code: newCode }));
  }

  this.code = newCode;
});
export const Course = mongoose.model<CourseInput>("Course", courseSchema);
