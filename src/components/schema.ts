export const schemas = {
  User: {
    type: "object",
    properties: {
      userId: { type: "string", example: "650a9b8e6e7b2c001234abcd" },
      name: { type: "string", example: "Alice" },
      email: { type: "string", example: "alice@example.com" },
      role: { type: "string", enum: ["Admin", "Teacher", "Student"], example: "Teacher" },
      courses: {
        type: "array",
        items: { type: "string" },
        example: ["CRS-123456"]
      },
      teaches: {
        type: "array",
        items: { type: "string" },
        example: ["CRS-654321"]
      }
    }
  },

  SignupBody: {
    type: "object",
    required: ["name", "email", "password", "role"],
    properties: {
      name: { type: "string", example: "Alice" },
      email: { type: "string", example: "alice@example.com" },
      password: { type: "string", example: "password123" },
      role: { type: "string", enum: ["Admin", "Teacher", "Student"], example: "Admin" }
    }
  },

  LoginBody: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: { type: "string", example: "alice@example.com" },
      password: { type: "string", example: "password123" }
    }
  },

  CreateUserBody: {
    type: "object",
    required: ["name", "email", "role"],
    properties: {
      name: { type: "string", example: "Bob" },
      email: { type: "string", example: "bob@example.com" },
      role: { type: "string", enum: ["Admin", "Teacher", "Student"], example: "Student" },
      courses: { type: "array", items: { type: "string" }, example: ["CRS-123456"] },
      teaches: { type: "array", items: { type: "string" }, example: ["CRS-654321"] }
    }
  },

  UpdateUserBody: {
    type: "object",
    properties: {
      name: { type: "string", example: "Robert" },
      email: { type: "string", example: "robert@example.com" },
      role: { type: "string", enum: ["Teacher", "Student"], example: "Teacher" },
      courses: { type: "array", items: { type: "string" }, example: ["CRS-123456"] },
      teaches: { type: "array", items: { type: "string" }, example: ["CRS-654321"] }
    }
  },

  UserIdParam: {
    type: "object",
    required: ["userId"],
    properties: {
      userId: { type: "string", example: "650a9b8e6e7b2c001234abcd" }
    }
  },

  UserRoleParam: {
    type: "object",
    required: ["role"],
    properties: {
      role: { type: "string", enum: ["Admin", "Teacher", "Student"], example: "Student" }
    }
  },



  Course: {
  type: "object",
  properties: {
    courseId: { type: "string" },
    name: { type: "string" },
    description: { type: "string" },
  }
},

CreateCourseBody: {
  type: "object",
  required: ["name"],
  properties: {
    name: { type: "string" },
    description: { type: "string" }
  }
},

UpdateCourseBody: {
  type: "object",
  properties: {
    name: { type: "string" },
    description: { type: "string" }
  }
},

CourseIdParam: {
  type: "object",
  required: ["courseId"],
  properties: {
    courseId: { type: "string" }
  }
},

CourseAssignmentParams: {
    type: "object",
    properties: {
      userId: { type: "string" },
      courseId: { type: "string" }
    },
    required: ["userId", "courseId"]
  },

 

  AssignmentResponse: {
    type: "object",
    properties: {
      success: { type: "boolean" },
      data: { type: "object" } 
    }
  },

  ErrorResponse: {
    type: "object",
    properties: {
      success: { type: "boolean" },
      message: { type: "string" }
    }
  }

};
