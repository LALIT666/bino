import { env } from "../lib/env";
import type { Response, CookieOptions } from "express";
import jwt from "jsonwebtoken";

export const COOKIE_NAME = "session";

export const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  path: "/",
  sameSite: "lax",
  maxAge: 24 * 60 * 60 * 1000,
};

export function createSession(res: Response, userId: string) {
  const token = jwt.sign({ userId }, env.JWT_SECRET, { expiresIn: "1d" });

  res.cookie(COOKIE_NAME, token, { ...cookieOptions });
}

export function clearSession(res: Response) {
  res.clearCookie(COOKIE_NAME, cookieOptions);
}
