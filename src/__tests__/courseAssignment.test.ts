
import request from "supertest";
import app from "../app";
import { connect, closeDatabase, clearDatabase } from "./setup";

const cache: Record<string, string> = {};
const tokenStore: Record<string, string> = {};

jest.mock("../config/redis", () => ({
  redisClient: {
    get: jest.fn((key) => Promise.resolve(cache[key] || null)),
    set: jest.fn((key, value) => { cache[key] = value; return Promise.resolve(); }),
    del: jest.fn((key) => { delete cache[key]; return Promise.resolve(); }),
    on: jest.fn(),
    connect: jest.fn(),
  },
}));

let studentId: string;
let teacherId: string;
let adminId: string;
let courseId: string;

beforeAll(async () => {
  await connect();
});

afterAll(async () => await closeDatabase());

beforeEach(async () => {
  await clearDatabase();

  await request(app).post("/api/auth/signup").send({
    name: "Student One",
    email: "student@test.com",
    password: "pass123",
    role: "Student"
  });

  await request(app).post("/api/auth/signup").send({
    name: "Teacher One",
    email: "teacher@test.com",
    password: "pass123",
    role: "Teacher"
  });

  await request(app).post("/api/auth/signup").send({
    name: "Admin One",
    email: "admin@test.com",
    password: "pass123",
    role: "Admin"
  });

 
  const studentLogin = await request(app).post("/api/auth/login").send({
    email: "student@test.com",
    password: "pass123"
  });
  tokenStore.student = studentLogin.body.token;
  studentId = studentLogin.body.data.userId;

  const teacherLogin = await request(app).post("/api/auth/login").send({
    email: "teacher@test.com",
    password: "pass123"
  });
  tokenStore.teacher = teacherLogin.body.token;
  teacherId = teacherLogin.body.data.userId;

  const adminLogin = await request(app).post("/api/auth/login").send({
    email: "admin@test.com",
    password: "pass123"
  });
  tokenStore.admin = adminLogin.body.token;
  adminId = adminLogin.body.data.userId;

  
  const courseRes = await request(app)
    .post("/api/courses")
    .set("Authorization", `Bearer ${tokenStore.admin}`)
    .send({ name: "Math" });

  courseId = courseRes.body.data.code;
});

describe("Course Assignment E2E Tests with Auth", () => {

  it("should enroll a student to a course as Student", async () => {
    const res = await request(app)
      .post(`/api/assignments/student/${studentId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.student}`);

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.courses).toContain(courseId);
  });

  it("should fail enrolling student twice", async () => {
    await request(app)
      .post(`/api/assignments/student/${studentId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.student}`);

    const res = await request(app)
      .post(`/api/assignments/student/${studentId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.student}`);

    expect(res.statusCode).toBe(409);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/already enrolled/);
  });

  it("should assign a teacher to a course as Admin", async () => {
    const res = await request(app)
      .post(`/api/assignments/teacher/${teacherId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.teaches).toContain(courseId);
  });

  it("should fail assigning teacher twice", async () => {
    await request(app)
      .post(`/api/assignments/teacher/${teacherId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    const res = await request(app)
      .post(`/api/assignments/teacher/${teacherId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(409);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/already assigned/);
  });

  it("should unenroll a student from a course", async () => {
    await request(app)
      .post(`/api/assignments/student/${studentId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.student}`);

    const res = await request(app)
      .delete(`/api/assignments/student/${studentId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.student}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.courses).not.toContain(courseId);
  });

  it("should fail unenrolling student not in course", async () => {
    const res = await request(app)
      .delete(`/api/assignments/student/${studentId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.student}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/not enrolled/);
  });

  it("should unassign a teacher from a course", async () => {
    await request(app)
      .post(`/api/assignments/teacher/${teacherId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    const res = await request(app)
      .delete(`/api/assignments/teacher/${teacherId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.teaches).not.toContain(courseId);
  });

  it("should fail unassigning teacher not assigned to course", async () => {
    const res = await request(app)
      .delete(`/api/assignments/teacher/${teacherId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/not assigned/);
  });

  it("should get all students for a course", async () => {
    await request(app)
      .post(`/api/assignments/student/${studentId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.student}`);

    const res = await request(app)
      .get(`/api/assignments/students/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.some((s: any) => s.userId === studentId)).toBe(true);
  });

  it("should get all teachers for a course", async () => {
    await request(app)
      .post(`/api/assignments/teacher/${teacherId}/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    const res = await request(app)
      .get(`/api/assignments/teachers/${courseId}`)
      .set("Authorization", `Bearer ${tokenStore.admin}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data[0].userId).toBe(teacherId);
  });
});
