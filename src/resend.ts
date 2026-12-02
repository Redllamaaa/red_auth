import { Resend } from "resend";

let client: Resend | undefined;

export function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("Missing RESEND_API_KEY environment variable");
  return (client ??= new Resend(apiKey));
}
