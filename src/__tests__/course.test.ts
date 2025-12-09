// import request from "supertest";
// import app from "../app";
// import { connect, clearDatabase, closeDatabase } from "./setup";

// const cache: Record<string, string> = {};

// jest.mock("../config/redis", () => ({
//     redisClient: {
//         get: jest.fn((key) => Promise.resolve(cache[key] || null)),
//         set: jest.fn((key, value) => { cache[key] = value; return Promise.resolve(); }),
//         del: jest.fn((key) => { delete cache[key]; return Promise.resolve(); }),
//         on: jest.fn(),
//         connect: jest.fn(),
//     },
// }));

// beforeAll(async () => connect());
// afterEach(async () => clearDatabase());
// afterAll(async () => closeDatabase());

// describe("Course E2E Tests", () => {
//     it("create a new course", async () => {
//         const res = await request(app)
//             .post("/api/courses")
//             .send({ name: "Math" });

//         expect(res.statusCode).toBe(201);
//         expect(res.body.success).toBe(true);
//         expect(res.body.data.name).toBe("Math");
//         expect(res.body.data.code).toMatch(/^CRS-/);
//     });

//     it("fail when creating a course without name", async () => {
//         const res = await request(app)
//             .post("/api/courses")
//             .send({});

//         expect(res.statusCode).toBe(400);
//         expect(res.body.success).toBe(false);
//     });

//     it("fail when Invalid data type passes", async () => {
//         const first = await request(app)
//             .post("/api/courses")
//             .send({ name: 123});

        

//         expect(first.statusCode).toBe(400);
//     });


//     it("fetch a course by code", async () => {
//         const created = await request(app)
//             .post("/api/courses")
//             .send({ name: "English" });

//         const res = await request(app)
//             .get(`/api/courses/course/${created.body.data.code}`);

//         expect(res.statusCode).toBe(200);
//         expect(res.body.success).toBe(true);
//         expect(res.body.data.name).toBe("English");
//     });


//     it("fail fetching a non-existing course", async () => {
//         const res = await request(app)
//             .get("/api/courses/course/CRS-FAKE");

//         expect(res.statusCode).toBe(404);
//         expect(res.body.success).toBe(false);
//     });


//     it("fetch all courses", async () => {
//         await request(app).post("/api/courses").send({ name: "ICT" });
//         await request(app).post("/api/courses").send({ name: "History" });

//         const res = await request(app).get("/api/courses");

//         expect(res.statusCode).toBe(200);
//         expect(res.body.success).toBe(true);
//         expect(res.body.data.length).toBe(2);
//     });



//     it("update a course", async () => {
//         const created = await request(app)
//             .post("/api/courses")
//             .send({ name: "Science" });

//         const res = await request(app)
//             .put(`/api/courses/course/${created.body.data.code}`)
//             .send({ name: "Science Updated" });

//         expect(res.statusCode).toBe(200);
//         expect(res.body.success).toBe(true);
//         expect(res.body.data.name).toBe("Science Updated");
//     });


//     it("fail updating non-existing course", async () => {
//         const res = await request(app)
//             .put("/api/courses/course/CRS-FAKE")
//             .send({ name: "Test" });

//         expect(res.statusCode).toBe(404);
//     });


//     it("delete a course", async () => {
//         const created = await request(app)
//             .post("/api/courses")
//             .send({ name: "Geo" });

//         const res = await request(app)
//             .delete(`/api/courses/course/${created.body.data.code}`);

//         expect(res.statusCode).toBe(200);
//         expect(res.body.success).toBe(true);

//         const verify = await request(app)
//             .get(`/api/courses/course/${created.body.data.code}`);

//         expect(verify.statusCode).toBe(404);

//     });


//     it("fail deleting non-existing course", async () => {
//         const res = await request(app)
//             .delete("/api/courses/course/CRS-FAKE");

//         expect(res.statusCode).toBe(404);
//     });
// });

import request from "supertest";
import app from "../app";
import { connect, clearDatabase, closeDatabase } from "./setup";

const tokenStore: Record<string, string> = {};
const cache: Record<string, string> = {};

jest.mock("../config/redis", () => ({
    redisClient: {
        get: jest.fn((key) => Promise.resolve(cache[key] || null)),
        set: jest.fn((key, value) => { cache[key] = value; return Promise.resolve(); }),
        del: jest.fn((key) => { delete cache[key]; return Promise.resolve(); }),
        on: jest.fn(),
        connect: jest.fn(),
    },
}));

beforeAll(async () => {
  await connect();
});

beforeEach(async () => {
  await clearDatabase();

  await request(app).post("/api/auth/signup").send({
    name: "Admin",
    email: "admin@test.com",
    password: "admin123",
    role: "Admin",
  });

  await request(app).post("/api/auth/signup").send({
    name: "Teacher",
    email: "teacher@test.com",
    password: "teacher123",
    role: "Teacher",
  });

  await request(app).post("/api/auth/signup").send({
    name: "Student",
    email: "student@test.com",
    password: "student123",
    role: "Student",
  });

  const adminLogin = await request(app).post("/api/auth/login").send({
    email: "admin@test.com",
    password: "admin123",
  });

  const teacherLogin = await request(app).post("/api/auth/login").send({
    email: "teacher@test.com",
    password: "teacher123",
  });

  const studentLogin = await request(app).post("/api/auth/login").send({
    email: "student@test.com",
    password: "student123",
  });

  tokenStore.admin = adminLogin.body.token;
  tokenStore.teacher = teacherLogin.body.token;
  tokenStore.student = studentLogin.body.token;
});

afterAll(async () => {
  await closeDatabase();
});

describe("Course E2E Tests ", () => {
  it("should create a course as Admin", async () => {
    const res = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Math" });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it("should fail creating a course as Teacher", async () => {
    const res = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.teacher}`)
      .send({ name: "Physics" });

    expect(res.statusCode).toBe(403);
  });

  it("should fail creating a course as Student", async () => {
    const res = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.student}`)
      .send({ name: "History" });

    expect(res.statusCode).toBe(403);
  });

  it("should fetch all courses as Teacher", async () => {
    await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "English" });

    const res = await request(app)
      .get("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.teacher}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(1);
  });

  it("should fetch a course by code as Student", async () => {
    const created = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Geography" });

    const res = await request(app)
      .get(`/api/courses/course/${created.body.data.code}`)
      .set("Authorization", `Bearer ${tokenStore.student}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.name).toBe("Geography");
  });

  it("should fail fetching non-existing course", async () => {
    const res = await request(app)
      .get("/api/courses/course/CRS-FAKE")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(404);
  });

  it("should update a course as Admin", async () => {
    const created = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Science" });

    const res = await request(app)
      .put(`/api/courses/course/${created.body.data.code}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Science Updated" });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.name).toBe("Science Updated");
  });

  it("should fail updating a course as Teacher", async () => {
    const created = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "History" });

    const res = await request(app)
      .put(`/api/courses/course/${created.body.data.code}`)
      .set("Authorization", `Bearer ${tokenStore.teacher}`)
      .send({ name: "History Updated" });

    expect(res.statusCode).toBe(403);
  });

  it("should delete a course as Admin", async () => {
    const created = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Geo" });

    const res = await request(app)
      .delete(`/api/courses/course/${created.body.data.code}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);
  });

  it("should fail deleting a course as Teacher", async () => {
    const created = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Biology" });

    const res = await request(app)
      .delete(`/api/courses/course/${created.body.data.code}`)
      .set("Authorization", `Bearer ${tokenStore.teacher}`);

    expect(res.statusCode).toBe(403);
  });

  it("should fail deleting non-existing course", async () => {
    const res = await request(app)
      .delete("/api/courses/course/CRS-FAKE")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(404);
  });
});
