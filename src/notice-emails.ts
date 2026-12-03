// Opt-in notices; users toggle them on redllamaaa.uk/settings.
import { emailParagraph as p, sendBrandedEmail } from "./branded-email";
import { SITE_URLS } from "./sites";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function sendPasswordChangedEmail(email: string) {
  return sendBrandedEmail({
    to: email,
    subject: "Your Redllamaaa.uk password was changed",
    heading: "Your password was changed",
    intro:
      p("The password for your Redllamaaa.uk account was just changed, and every session was signed out.") +
      p("If this wasn't you, reset your password now."),
    buttonHref: `${SITE_URLS.home}/forgot-password`,
    buttonLabel: "Reset Password",
    outro: p("You can turn these emails off in your settings.", ";margin-top:3rem"),
    errorMessage: "Failed to send password changed email",
  });
}

export function sendInviteClaimedEmail(to: string, newUserEmail: string) {
  return sendBrandedEmail({
    to,
    subject: "Someone joined Redllamaaa.uk from your invite",
    heading: "Your invite was claimed",
    intro: p(`<strong>${escapeHtml(newUserEmail)}</strong> created an account from your invite.`),
    buttonHref: `${SITE_URLS.dashboard}/management/users`,
    buttonLabel: "Manage Users",
    outro: p("You can turn these emails off in your settings.", ";margin-top:3rem"),
    errorMessage: "Failed to send invite claimed email",
  });
}
