import type { NextFunction, Request, Response } from "express";
import { COOKIE_NAME } from "../utils/session";
import jwt from "jsonwebtoken";
import { env } from "../lib/env";

export function requireUser(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies[COOKIE_NAME];

  if (!token) {
    return res.status(401).json({ error: "Please login first" });
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as { userId: string };

    req.userId = payload.userId;
    next();
  } catch (error) {
    console.error("Error in the reqireUser middleware: ", error);
    res.status(500).json({ error: "request failed login again" });
  }
}
