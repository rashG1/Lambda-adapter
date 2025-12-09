import { User } from "../models/user.model";
import { Course } from "../models/course.model";
import { AppError, NotFoundError, ValidationError, ConflictError, InternalServerError } from "../errors/appError";


export const enrollStudentToCourse = async (userId: string, courseCode: string) => {
  try {
    if (!userId || !courseCode) throw new ValidationError("Invalid userId or course code");

    const user = await User.findOne({ userId });
    if (!user) throw new NotFoundError("Student not found");
    if (user.role !== "Student") throw new ValidationError("Only students can enroll");

    const course = await Course.findOne({ code: courseCode });
    if (!course) throw new NotFoundError("Course not found");

    user.courses = user.courses || [];
    if (user.courses.includes(course.code)) {
      throw new ConflictError("Student is already enrolled in this course");
    }

    user.courses.push(course.code);
    await user.save();

    return user;
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error while enrolling student");
  }
};


export const assignTeacherToCourse = async (userId: string, courseCode: string) => {
  try {
    if (!userId || !courseCode) throw new ValidationError("Invalid userId or course code");

    const user = await User.findOne({ userId :userId });
    if (!user) throw new NotFoundError("Teacher not found");
    if (user.role !== "Teacher") throw new ValidationError("Only teachers can be assigned");

    const course = await Course.findOne({ code: courseCode });
    if (!course) throw new NotFoundError("Course not found");

    user.teaches = user.teaches || [];
    if (user.teaches.includes(course.code)) {
      throw new ConflictError("Teacher is already assigned to this course");
    }

    user.teaches.push(course.code);
    await user.save();

    return user;
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error while assigning teacher");
  }
};


export const unEnrollStudentFromCourse = async (userId: string, courseCode: string) => {
  try {
    if (!userId || !courseCode) throw new ValidationError("Invalid userId or course code");

    const user = await User.findOne({ userId });
    if (!user) throw new NotFoundError("Student not found");
    if (user.role !== "Student") throw new ValidationError("Only students can be unenrolled");

    if (!user.courses?.includes(courseCode)) {
      throw new NotFoundError("Student is not enrolled in this course");
    }
    user.courses = user.courses || [];
    user.courses = user.courses.filter(code => code !== courseCode);
    await user.save();

    return user;
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error while unenrolling student");
  }
};


export const unAssignTeacherFromCourse = async (userId: string, courseCode: string) => {
  try {
    if (!userId || !courseCode) throw new ValidationError("Invalid userId or course code");

    const user = await User.findOne({ userId });
    if (!user) throw new NotFoundError("Teacher not found");
    if (user.role !== "Teacher") throw new ValidationError("Only teachers can be unassigned");

    if (!user.teaches?.includes(courseCode)) {
      throw new NotFoundError("Teacher is not assigned to this course");
    }

    user.teaches = user.teaches.filter(code => code !== courseCode);
    await user.save();

    return user;
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error while unassigning teacher");
  }
};


export const getStudentsByCourse = async (courseCode: string) => {
  try {
     if (!courseCode) throw new ValidationError("Invalid userId or course code");
    const course= Course.findOne({code:courseCode});
    if(!course) throw new ValidationError("Invalid inputs");
    const students = await User.find({
      role: "Student",
      courses: courseCode
    }).select("userId name email");

    if (!students.length) throw new NotFoundError("No students enrolled in this course");

    return students;
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error while fetching students");
  }
};


export const getTeachersByCourse = async (courseCode: string) => {
  try {
    if (!courseCode) throw new ValidationError("Invalid userId or course code");
    const course= Course.findOne({code:courseCode});
    if(!course) throw new ValidationError("Invalid inputs");
    const teachers = await User.find({role: "Teacher",teaches: courseCode}).select("userId name email");

    if (!teachers.length) throw new NotFoundError("No teachers assigned to this course");

    return teachers;
  } catch (err: any) {
    if (err instanceof AppError) throw err;
    throw new InternalServerError("Unexpected error while fetching teachers");
  }
};


