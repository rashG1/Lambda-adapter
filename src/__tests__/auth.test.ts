import request from "supertest";
import app from "../app";
import { connect, clearDatabase, closeDatabase } from "./setup";

const cache: Record<string, string> = {};

jest.mock("../config/redis", () => ({
  redisClient: {
    get: jest.fn((key) => Promise.resolve(cache[key] || null)),
    set: jest.fn((key, val) => {
      cache[key] = val;
      return Promise.resolve();
    }),
    del: jest.fn((key) => {
      delete cache[key];
      return Promise.resolve();
    }),
    on: jest.fn(),
    connect: jest.fn(),
  },
}));
beforeAll(async () => {
  await connect();
});

afterEach(async () => {
  await clearDatabase();
});

afterAll(async () => {
  await closeDatabase();
});

describe("Auth API Tests", () => {
  it("should signup successfully", async () => {
    const res = await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Alicen",
        email: "alicen@test.com",
        password: "password123",
        role: "Teacher",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.email).toBe("alicen@test.com");
    expect(res.body.data.role).toBe("Teacher");
  });

  it("should fail signup when required fields are missing", async () => {
    const res = await request(app)
      .post("/api/auth/signup")
      .send({
        name: "",
        email: "bademail",
        password: "123",
        role: "Admin",
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("should fail signup if email already exists", async () => {
    await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Bob",
        email: "bob@test.com",
        password: "password123",
        role: "Student",
      });

    const res = await request(app)
      .post("/api/auth/signup")
      .send({
        name: "BobAgain",
        email: "bob@test.com",
        password: "password123",
        role: "Student",
      });

    expect(res.statusCode).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it("should login successfully", async () => {
    await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Login User",
        email: "login@test.com",
        password: "password123",
        role: "Teacher",
      });

    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "login@test.com",
        password: "password123",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
    expect(res.body.data.email).toBe("login@test.com");
  });

  it("should fail login with wrong password", async () => {
    await request(app)
      .post("/api/auth/signup")
      .send({
        name: "WrongPass",
        email: "wrongpass@test.com",
        password: "password123",
        role: "Student",
      });

    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "wrongpass@test.com",
        password: "wrongpassword",
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it("should fail login if user does not exist", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "notfound@test.com",
        password: "password123",
      });

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  it("should fail login with invalid body", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "bademail",
        password: "1234567",
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
