import { Router } from "express";
import * as UserController from "../controler/user.controler";
import { createUserSchema,userIdParamSchema ,updateUserSchema,userRoleParamSchema} from "../schemas/user.schema";
import {validate} from  "../middlewares/validate"
import { authenticate,authorize } from "../middlewares/auth";
const router = Router();

router.post("/", authenticate,validate(createUserSchema, "body"),UserController.createUser);

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 */
router.get("/",authenticate,authorize("Admin"),UserController.getAllUsers);

/**
 * @openapi
 * /api/users/{userId}:
 *   get:
 *     summary: Get a single user by ID
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "USR-650a9b8e6e7b2c001234abcd"
 *     responses:
 *       200:
 *         description: User retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: User not found
 */
router.get("/:userId",authenticate,authorize("Admin","Student","Teacher"),validate(userIdParamSchema, "params"), UserController.getUser);

/**
 * @openapi
 * /api/users/{userId}:
 *   put:
 *     summary: Update a user by ID
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "USR-650a9b8e6e7b2c001234abcd"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Robert"
 *               email:
 *                 type: string
 *                 example: "robert@example.com"
 *               role:
 *                 type: string
 *                 enum: ["Teacher", "Student"]
 *                 example: "Teacher"
 *               courses:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["CRS-123456"]
 *               teaches:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["CRS-654321"]
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 */
router.put("/:userId",authenticate,authorize("Admin","Student","Teacher"),validate(userIdParamSchema, "params"), validate(updateUserSchema, "body"),UserController.updateUser);



/**
 * @openapi
 * /api/users/{userId}:
 *   delete:
 *     summary: Delete a user by ID
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "USR-650a9b8e6e7b2c001234abcd"
 *     responses:
 *       204:
 *         description: User deleted successfully
 */
router.delete("/:userId", authenticate,authorize("Admin"),UserController.deleteUser);

/**
 * @openapi
 * /api/users/user-role/{role}:
 *   get:
 *     summary: Get users by role
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: role
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           enum: ["Admin", "Teacher", "Student"]
 *           example: "Student"
 *     responses:
 *       200:
 *         description: List of users with the role
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 */
router.get("/user-role/:role",authenticate,authorize("Admin"),validate(userRoleParamSchema,"params"),UserController.getUserByRole);

/**
 * @openapi
 * /api/users/user/{userId}/courses:
 *   get:
 *     summary: Get courses of a user
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           example: "USR-650a9b8e6e7b2c001234abcd"
 *     responses:
 *       200:
 *         description: List of courses for the user
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *                 example: "CRS-123456"
 */
router.get("/user/:userId/courses",authenticate,authorize("Admin","Student","Teacher"), validate(userIdParamSchema, "params"),UserController.getUserCourses);


export default router;