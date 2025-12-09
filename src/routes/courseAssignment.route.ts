import { Router } from "express";
import * as assignController from "../controler/courseAssignment.controler";
import {validate}  from "../middlewares/validate";
import { studentEnrollparaSchema,teacherAssignparaSchema,getAssignersparaSchema } from "../schemas/courseAssigner.schema";
import { authenticate,authorize } from "../middlewares/auth";

const router = Router();



/**
 * @openapi
 * /api/assignments/student/{userId}/{courseId}:
 *   post:
 *     summary: Enroll a student to a course
 *     tags:
 *       - Assignments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "USR-650a9b8e6e7b2c001234abcd"
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "CRS-123456"
 *     responses:
 *       201:
 *         description: Student enrolled successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   example: { userId: "USR-650a9b8e6e7b2c001234abcd", courseId: "CRS-123456" }
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */

router.post("/student/:userId/:courseId",authenticate,authorize("Student"),validate(studentEnrollparaSchema,"params"), assignController.enrollCourse);


/**
 * @openapi
 * /api/assignments/teacher/{userId}/{courseId}:
 *   post:
 *     summary: Assign a teacher to a course
 *     tags:
 *       - Assignments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "USR-650a9b8e6e7b2c001234abcd"
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "CRS-123456"
 *     responses:
 *       200:
 *         description: Teacher assigned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   example: { userId: "USR-650a9b8e6e7b2c001234abcd", courseId: "CRS-123456" }
 */
router.post("/teacher/:userId/:courseId", authenticate,authorize("Admin"),validate(teacherAssignparaSchema,"params"),assignController.assignTeacher);



/**
 * @openapi
 * /api/assignments/student/{userId}/{courseId}:
 *   delete:
 *     summary: Unenroll a student from a course
 *     tags:
 *       - Assignments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "USR-650a9b8e6e7b2c001234abcd"
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "CRS-123456"
 *     responses:
 *       200:
 *         description: Student unenrolled successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   example: { userId: "USR-650a9b8e6e7b2c001234abcd", courseId: "CRS-123456" }
 */
router.delete("/student/:userId/:courseId",authenticate,authorize("Student"),validate(studentEnrollparaSchema,"params"), assignController.unEnrollStudent);



/**
 * @openapi
 * /api/assignments/teacher/{userId}/{courseId}:
 *   delete:
 *     summary: Unassign a teacher from a course
 *     tags:
 *       - Assignments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "USR-650a9b8e6e7b2c001234abcd"
 *       - name: courseId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "CRS-123456"
 *     responses:
 *       200:
 *         description: Teacher unassigned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   example: { userId: "USR-650a9b8e6e7b2c001234abcd", courseId: "CRS-123456" }
 */
router.delete("/teacher/:userId/:courseId", authenticate,authorize("Admin"),validate(teacherAssignparaSchema,"params"),assignController.unAssignTeacher);


/**
 * @openapi
 * /api/assignments/students/{courseId}:
 *   get:
 *     summary: Get all students enrolled in a course
 *     tags:
 *       - Assignments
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
 *         description: List of students
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example: { userId: "USR-650a9b8e6e7b2c001234abcd", name: "Alice" }
 */
router.get("/students/:courseId", authenticate,authorize("Admin","Student","Teacher"),validate(getAssignersparaSchema,"params"),assignController.getStudents);





/**
 * @openapi
 * /api/assignments/teachers/{courseId}:
 *   get:
 *     summary: Get all teachers assigned to a course
 *     tags:
 *       - Assignments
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
 *         description: List of teachers
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     example: { userId: "USR-650a9b8e6e7b2c001234abcd", name: "Bob" }
 */

router.get("/teachers/:courseId", authenticate,authorize("Admin","Student","Teacher"),validate(getAssignersparaSchema,"params"),assignController.getTeachers);




export default router;
