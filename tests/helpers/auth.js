import request from "supertest";
import app from "./app.js";

export async function signupAndLogin({
  name,
  email,
  password,
  role = "customer",
}) {
  await request(app)
    .post("/auth/signup")
    .send({ name, email, password, role })
    .expect(201);

  const { body } = await request(app)
    .post("/auth/login")
    .send({ email, password })
    .expect(200);

  return body.token;
}

export async function createAdminToken() {
  return signupAndLogin({
    name: "Admin",
    email: "admin@test.com",
    password: "pass1234",
    role: "admin",
  });
}

export async function createUserToken() {
  return signupAndLogin({
    name: "User",
    email: "user@test.com",
    password: "pass1234",
    role: "customer",
  });
}
