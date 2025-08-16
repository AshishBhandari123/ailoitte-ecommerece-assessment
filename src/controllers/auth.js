import * as authService from "../services/auth.js";

export const signup = async (req, res, next) => {
  try {
    const out = await authService.signup(req.body);
    res.status(201).json({
      error: false,
      message: "User Registered Successfully.",
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const out = await authService.login(req.body);
    res.status(200).json({
      error: false,
      message: "Login Successfull",
      token: out.token,
    });
  } catch (err) {
    next(err);
  }
};
