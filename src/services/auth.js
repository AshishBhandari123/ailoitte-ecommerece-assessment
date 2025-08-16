import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import models from "../models/index.js";

const { User } = models;

const genToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  });

export const signup = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) {
    const e = new Error("Email already used");
    e.status = 409;
    throw e;
  }
  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email,
    password: hashed,
    role: role ?? "customer",
  });
  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token: genToken(user),
  };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    const e = new Error("Invalid credentials");
    e.status = 401;
    throw e;
  }
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    const e = new Error("Invalid credentials");
    e.status = 401;
    throw e;
  }
  return { token: genToken(user) };
};
