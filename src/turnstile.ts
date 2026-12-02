// turnstile.ts
export async function verifyTurnstileToken(
  captchaToken: string,
  remoteIp?: string | null,
): Promise<boolean> {
  const verifyResponse = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: captchaToken,
        ...(remoteIp ? { remoteip: remoteIp } : {}),
      }),
    },
  );

  const data = (await verifyResponse.json()) as { success: boolean };
  return data.success;
}
