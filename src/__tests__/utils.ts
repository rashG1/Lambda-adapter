import jwt from "jsonwebtoken";

export const generateToken = (payload = {}) => {
  return jwt.sign(payload, "testsecret", { expiresIn: "1h" });
};
