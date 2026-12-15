
interface VerifyEmailTemplateProps {
  name: string;
  verificationCode: string;
}

export const verifyEmailTemplate = ({
  name,
  verificationCode,
}: VerifyEmailTemplateProps) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify Email - AVIJAT HOME SOLUTION</title>
</head>

<body style="margin:0;padding:0;background-color:#F1F8FA;font-family:Arial,Helvetica,sans-serif;color:#263746;">

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background-color:#F1F8FA;padding:30px 12px;">
    <tr>
      <td align="center">

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
          style="max-width:560px;background-color:#FFFFFF;border:1px solid #A9BEC8;border-radius:13px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td align="center" style="padding:24px 20px 10px;">

              <div style="font-size:65px;line-height:1.1;font-weight:bold;color:#287A9E;font-family:Georgia,serif;">
                اللباس
              </div>

              <div style="font-size:37px;line-height:1.2;font-weight:700;color:#111827;margin-top:5px;">
                AVIJAT HOME SOLUTION
              </div>

              <div style="font-size:19px;font-weight:600;color:#287A9E;margin-top:3px;">
                Verify Your Email
              </div>

            </td>
          </tr>

          <!-- Email Content -->
          <tr>
            <td style="padding:14px 22px 25px;">

              <p style="margin:0 0 12px;font-size:13px;font-weight:600;color:#287A9E;">
                Hello, ${escapeHtml(name)},
              </p>

              <p style="margin:0 0 15px;font-size:13px;line-height:1.7;color:#64748B;">
                Thank you for choosing AVIJAT HOME SOLUTION!
                To complete your account registration, please verify your email address
                using the verification code below.
              </p>

              <p style="margin:0 0 10px;font-size:13px;line-height:1.7;color:#475569;text-align:center;">
                Your 6-digit verification code:
              </p>

              <!-- OTP Code -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"
                style="margin:0 auto 18px;">
                <tr>
                  <td align="center"
                    style="background-color:#F1F8FA;border:1px solid #A9BEC8;border-radius:9px;padding:15px 28px;">
                    <span style="font-size:30px;line-height:1.4;font-weight:700;letter-spacing:9px;color:#287A9E;font-family:Arial,Helvetica,sans-serif;">
                      ${escapeHtml(verificationCode)}
                    </span>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 15px;font-size:12px;line-height:1.7;color:#64748B;text-align:center;">
                Enter this code on the email verification page to activate your account.
              </p>

              <p style="margin:0;font-size:12px;line-height:1.7;color:#64748B;">
                This verification code will expire in
                <strong style="color:#263746;">15 minutes.</strong>
                Please do not share this code with anyone.
                If you didn't create an account with us, you can safely ignore this email.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding:17px 15px;border-top:1px solid #A9BEC8;">
              <p style="margin:0;font-size:12px;color:#64748B;">
                &copy; 2026 <strong style="color:#287A9E;">AVIJAT HOME SOLUTION</strong>
                All rights reserved.
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>`;
};

// Escape dynamic values to prevent HTML injection.
function escapeHtml(value: string | undefined): string {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char: string): string => {
      const escapeMap: Record<string, string> = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };

      return escapeMap[char];
    },
  );
}
