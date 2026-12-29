import bcrypt from "bcryptjs";

import type { Request, Response } from "express";
import { signupSchema, singinSchema } from "../utils/validation";
import prisma from "../db/model";
import { clearSession, createSession } from "../utils/session";
import { sendWelcomeEmail } from "../lib/email";
import { email } from "zod";

export async function singup(req: Request, res: Response) {
  const result = signupSchema.safeDecode(req.body);

  if (!result.success) {
    return res.status(401).json({ message: "Invalid inputs" });
  }

  const { email, password, username } = result.data;

  const isUserAlreadyExist = await prisma.user.findUnique({ where: { email } });

  if (isUserAlreadyExist) {
    return res.status(400).json({ message: "user already exist" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await prisma.user.create({
    data: {
      email,
      username,
      password: hashedPassword,
    },
  });

  const welcomeEmail = await sendWelcomeEmail(newUser.username, newUser.email);

  createSession(res, newUser.id);

  res.status(200).json({
    message: "user created",
    newUser: {
      userId: newUser.id,
      userEmail: newUser.email,
      username: newUser.username,
      createdAt: newUser.createdAt,
    },
    welcomeEmail,
  });
}

export async function singin(req: Request, res: Response) {
  const result = singinSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(409).json({
      message: "invalid input",
      error: result.error.flatten().fieldErrors,
    });
  }

  const { email, password } = result.data;

  const findTheRightPerson = await prisma.user.findUnique({ where: { email } });

  if (!findTheRightPerson) {
    return res
      .status(400)
      .json({ message: "invalid email: email does not exist" });
  }

  const isMatch = await bcrypt.compare(password, findTheRightPerson.password);

  if (!isMatch) {
    return res.status(409).json({ message: "Invalid password mfs" });
  }

  alert("✅✅✅✅ Logged in successfully");

  createSession(res, findTheRightPerson.id);

  res.status(200).json({
    user: {
      id: findTheRightPerson.id,
      email: findTheRightPerson.email,
      username: findTheRightPerson.email,
    },
  });
}

export async function me(req: Request, res: Response) {
  const userId = req.userId;

  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user) {
    clearSession(res);
    return res.status(400).json({ message: "Please sign in again" });
  }

  res.status(200).json({
    user: { id: user.id, email: user.email, username: user.username },
  });
}

export function logout(req: Request, res: Response) {
  clearSession(res);

  res.status(200).json({ message: "Logout successfully" });
}
