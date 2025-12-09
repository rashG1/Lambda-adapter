import swaggerJSDoc from "swagger-jsdoc";
import { schemas } from "../components/schema";

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "assignment apis",
      version: "1.0.0",
      description: "Assignment all urls representation",
    },
    components: {
        schemas,

    securitySchemes: {
    bearerAuth: {
      type: "http",
      scheme: "bearer",
      bearerFormat: "JWT"
    }
  }
    },
    security: [
  {
    bearerAuth: []
  }
],
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./dist/routes/auth.route.js","./dist/routes/user.routes.js","./dist/routes/course.route.js","./dist/routes/courseAssignment.route.js"], 
};

export const swaggerSpec = swaggerJSDoc(options);


