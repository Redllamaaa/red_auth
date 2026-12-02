import { getResend } from "./resend";

interface SendPasswordResetEmailProps {
  email: string;
  token: string;
  expiresAt: Date;
}

export async function sendPasswordResetEmail({
  email,
  token,
  expiresAt,
}: SendPasswordResetEmailProps) {
  const resetUrl = `https://redllamaaa.uk/reset-password?token=${token}`;

  const { data, error } = await getResend().emails.send({
    from: process.env.MAIL_NOREPLY ?? "Redllamaaa <noreply@redllamaaa.uk>",
    to: email,
    subject: "Reset your Redllamaaa.uk password",
    html: `
<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="UTF-8" />
    <title>Reset your Redllamaaa.uk password</title>
  </head>

  <body
    style="
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
        'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      margin: 0;
      display: flex;
      justify-content: center;
      height: 100%;
      background-color: #000;
      padding-top: 4rem;
    "
  >
    <table
      align="center"
      width="100%"
      border="0"
      cellpadding="0"
      cellspacing="0"
      style="
        max-width: 37.5em;
        margin: auto;
      "
    >
      <tbody>
        <tr>
          <td>
            <table
              width="100%"
              border="0"
              cellpadding="0"
              cellspacing="0"
              style="
                background: #fff;
                padding: 2rem 4rem;
                font-size: 1.125rem;
                line-height: 1.75rem;
              "
            >
              <tbody>
                <tr>
                  <td>
                    <h1
                      style="
                        font-size: 1.5rem;
                        line-height: 2rem;
                      "
                    >
                      Reset your
                      <span style="color:#000">
                        Redllamaaa.uk
                      </span>
                      password
                    </h1>

                    <p style="font-size:14px;line-height:24px">
                      We received a request to reset the password for your
                      account.
                    </p>

                    <p style="font-size:14px;line-height:24px">
                      Click the button below to choose a new password.
                    </p>

                    <table
                      style="
                        width:100%;
                        margin-top:3rem;
                      "
                    >
                      <tbody>
                        <tr>
                          <td align="center">
                            <a
                              href="${resetUrl}"
                              target="_blank"
                              style="
                                color:#fff;
                                text-decoration:none;
                                border-radius:9999px;
                                background:#000;
                                padding:1rem 2rem;
                                font-weight:500;
                                display:inline-block;
                              "
                            >
                              Reset Password
                            </a>
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <p
                      style="
                        font-size:14px;
                        line-height:24px;
                        margin-top:3rem;
                      "
                    >
                      This link expires on:
                      <strong>
                        ${expiresAt.toLocaleDateString()} at
                        ${expiresAt.toLocaleTimeString()}
                      </strong>
                    </p>

                    <p
                      style="
                        font-size:14px;
                        line-height:24px;
                      "
                    >
                      If you did not request a password reset, you can safely
                      ignore this email - your password will not be changed.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>
    `,
  });

  if (error) {
    console.error("Resend failed:", error);
    throw new Error("Failed to send password reset email");
  }

  return data;
}
