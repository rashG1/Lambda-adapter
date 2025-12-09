import {z}  from  "zod";

export const studentEnrollparaSchema =z.object({
   userId:z.string(),
   courseId: z.string()
});

export const teacherAssignparaSchema =z.object({
   userId:z.string(),
   courseId: z.string()
});

export const getAssignersparaSchema=z.object({
   courseId:z.string()
});
