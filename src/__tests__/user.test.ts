

import request from "supertest";
import app from "../app";
import { connect, closeDatabase, clearDatabase } from "./setup";
import { use } from "chai";

const tokenStore: Record<string, string> = {};
const userIdStore: Record<string, string> = {};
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
  userIdStore.admin=adminLogin.body.data.userId;
  tokenStore.teacher = teacherLogin.body.token;
  userIdStore.teacher=teacherLogin.body.data.userId;
  tokenStore.student = studentLogin.body.token;
  userIdStore.student=studentLogin.body.data.userId;
});

afterAll(async () => {
  await closeDatabase();
});

describe("User Routes Tests", () => {
  it("should fetch all users as Admin", async () => {
    const res = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(3);
  });

  it("should fail fetching all users as Teacher", async () => {
    const res = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${tokenStore.teacher}`);

    expect(res.statusCode).toBe(403);
  });

  it("should fetch user by id as Admin", async () => {
    const users = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    const userId = users.body.data[1].userId;

    const res = await request(app)
      .get(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.userId).toBe(userId);
  });

  it("should fail fetching non-existing user by id", async () => {
    const res = await request(app)
      .get("/api/users/USR-FAKE")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(404);
  });

  it("should update user successfully as Admin", async () => {
    const users = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    const userId = users.body.data[1].userId;

    const res = await request(app)
      .put(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Updated Name" });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.name).toBe("Updated Name");
  });

  it("should fail updating non-existing user", async () => {
    const res = await request(app)
      .put("/api/users/USR-FAKE")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Test" });

    expect(res.statusCode).toBe(404);
  });

  it("should delete user successfully as Admin", async () => {
    const users = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    const userId = users.body.data[1].userId;

    const res = await request(app)
      .delete(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);

    const check = await request(app)
      .get(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(check.statusCode).toBe(404);
  });

  it("should fetch users by role as Admin", async () => {
    const res = await request(app)
      .get("/api/users/user-role/Teacher")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data[0].role).toBe("Teacher");
  });

  it("should fail fetching users by invalid role", async () => {
    const res = await request(app)
      .get("/api/users/user-role/InvalidRole")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(400);
  });

  it("should fetch courses for a user", async () => {
    const courseRes = await request(app)
      .post("/api/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`)
      .send({ name: "Math" });
    
      const user = await request(app)
      .post(`/api/assignments/teacher/${userIdStore.teacher}/${courseRes.body.data.code}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);
      

     const userId = userIdStore.teacher;  


    const res = await request(app)
      .get(`/api/users/user/${userId}/courses`)
      .set("Authorization", `Bearer ${tokenStore.teacher}`);

    expect(res.statusCode).toBe(200);
  });

  it("should fail fetching courses for non-existing user", async () => {
    const res = await request(app)
      .get("/api/users/user/USR-FAKE/courses")
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(404);
  });
});


