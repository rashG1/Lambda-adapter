import {z} from "zod";

export const courseSchema =z.object({
   name:z.string().min(3,"name should be at least 10 char"),
   description:z.string().max(70,"description cant exceed more than 70 words").optional(),
});

export const courseIdParamSchema=z.object({
    courseId:z.string()
});
