import { COOKIE_NAME } from "./../utils/session";

import type { Request, Response, NextFunction } from "express";
import { env } from "../lib/env";
import jwt from "jsonwebtoken";

export function requireUser(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies.COOKIE_NAME;

  if (!token) {
    return res.status(401).json({ error: "Please sign in first" });
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as { userid: string };
    req.userId = payload.userid;

    next();
  } catch (error) {
    console.error("Error in the requireUser middleware ", error);
    res.status(500).json({ erorr: "middleware requireuser failed" });
  }
}
