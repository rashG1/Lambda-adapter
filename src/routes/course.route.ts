import { Router } from "express";
import * as courseController from "../controler/course.controler";
import {validate} from "../middlewares/validate"
import { courseSchema,courseIdParamSchema } from "../schemas/course.schema";
import { authenticate,authorize } from "../middlewares/auth";
const router = Router();



/**
 * @openapi
 * /api/courses:
 *   post:
 *     summary: Create a new course
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - teacher
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Mathematics"
 *               description:
 *                 type: string
 *                 example: "Basic mathematics course"
 *               teacher:
 *                 type: string
 *                 example: "USR-650a9b8e6e7b2c001234abcd"
 *               students:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["USR-650a9b8e6e7b2c0011aa22bb"]
 *     responses:
 *       201:
 *         description: Course created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post("/", authenticate,authorize("Admin"),validate(courseSchema,"body"),courseController.createCourse);  


/**
 * @openapi
 * /api/courses/course/{courseId}:
 *   get:
 *     summary: Get course by ID
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "CRS-123456"
 *     responses:
 *       200:
 *         description: Course details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Course'
 *       404:
 *         description: Course not found
 */
router.get("/course/:courseId", authenticate,authorize("Admin","Student","Teacher"),courseController.getCourseByCourseCode); 

/**
 * @openapi
 * /api/courses:
 *   get:
 *     summary: Get all courses
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all courses
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Course'
 */
router.get("/",authenticate,authorize("Admin","Student","Teacher"),courseController.getAllCourses); 

/**
 * @openapi
 * /api/courses/course/{courseId}:
 *   put:
 *     summary: Update a course
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "CRS-123456"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Advanced Math"
 *               description:
 *                 type: string
 *                 example: "Updated course description"
 *               teacher:
 *                 type: string
 *                 example: "650a9b8e6e7b2c001234abcd"
 *               students:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["650a9b8e6e7b2c0011223344"]
 *     responses:
 *       200:
 *         description: Course updated successfully
 *       404:
 *         description: Course not found
 */
router.put("/course/:courseId",authenticate,authorize("Admin"),validate(courseIdParamSchema,"params"),validate(courseSchema,"body"), courseController.updateCourse); 


/**
 * @openapi
 * /api/courses/course/{courseId}:
 *   delete:
 *     summary: Delete a course by ID
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "CRS-123456"
 *     responses:
 *       204:
 *         description: Course deleted successfully
 *       404:
 *         description: Course not found
 */
router.delete("/course/:courseId",authenticate,authorize("Admin"),validate(courseIdParamSchema,"params"),courseController.deleteCourse);

export default router;
 