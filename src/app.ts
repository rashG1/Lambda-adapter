import express from "express";
import cors from "cors";
import UserRoutes from "./routes/user.routes"
import CourseRoutes from "./routes/course.route";
import AssignmentRoutes from "./routes/courseAssignment.route";
import AuthRoutes from "./routes/auth.route";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/auth/",AuthRoutes)
app.use("/api/users", UserRoutes);
app.use("/api/courses", CourseRoutes);
app.use("/api/assignments", AssignmentRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;
