import request from "supertest";
import createApp from "../src/app.js";
import { sequelize } from "../src/config/db.js";

let app;

beforeAll(async () => {
  app = await createApp();
  await sequelize.sync({ force: true });
}, 30000);

afterAll(async () => {
  await sequelize.close();
});

describe("Auth API", () => {
  const userData = {
    name: "Test User",
    email: "test@example.com",
    password: "password123",
  };

  it("should register a new user", async () => {
    const res = await request(app).post("/auth/signup").send(userData);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("error", false);
    expect(res.body).toHaveProperty("message", "User Registered Successfully.");
  }, 15000);

  it("should not allow duplicate email registration", async () => {
    const res = await request(app).post("/auth/signup").send(userData);
    expect(res.statusCode).toBe(409);
    expect(res.body).toHaveProperty("message", "Email already used");
  }, 15000);

  it("should login with valid credentials", async () => {
    const res = await request(app).post("/auth/login").send({
      email: userData.email,
      password: userData.password,
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("error", false);
    expect(res.body).toHaveProperty("message", "Login Successfull");
    expect(res.body).toHaveProperty("token");
  }, 15000);

  it("should reject invalid credentials", async () => {
    const res = await request(app).post("/auth/login").send({
      email: userData.email,
      password: "wrongpassword",
    });
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty("message", "Invalid credentials");
  }, 15000);
});
