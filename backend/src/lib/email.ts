import { Resend } from "resend";
import { env } from "./env";

export async function sendWelcomeEmail(username: string, email: string) {
  if (!env.RESEND_API_KEY) {
    console.log("first");
    return "preview";
  }

  try {
    const resend = new Resend(env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: env.EMAIL_FROM,
      to: email,
      subject: "Welcome to Exchange!",
      text: `Hi ${username},\n\nWelcome to Exchange! Your account is ready.`,
    });

    if (error) {
      console.error("Welcome email failed:", error.message);
      return "failed";
    }

    return "send";
  } catch (error) {
    console.error("Welcome email failed:", error);
    return "failed";
  }
}
