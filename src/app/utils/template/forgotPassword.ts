interface ForgotPasswordTemplateProps {
  name: string;
  resetToken: string;
  resetUILink: string;
}

export const forgotPasswordTemplate = ({
  name,
  resetToken,
  resetUILink,
}: ForgotPasswordTemplateProps) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Forgot Password - AVIJAT HOME SOLUTION</title>
</head>

<body style="margin:0;padding:0;background-color:#F1F8FA;font-family:Arial,Helvetica,sans-serif;color:#263746;">

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background-color:#F1F8FA;padding:30px 12px;">
    <tr>
      <td align="center">

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
          style="max-width:560px;background-color:#FFFFFF;border:1px solid #A9BEC8;border-radius:13px;overflow:hidden;">

          <tr>
            <td align="center" style="padding:24px 20px 10px;">

              <div style="font-size:65px;line-height:1.1;font-weight:bold;color:#287A9E;font-family:Georgia,serif;">
                اللباس
              </div>

              <div style="font-size:37px;line-height:1.2;font-weight:700;color:#111827;margin-top:5px;">
                AVIJAT HOME SOLUTION
              </div>

              <div style="font-size:19px;font-weight:600;color:#287A9E;margin-top:3px;">
                Forgot Password
              </div>

            </td>
          </tr>

          <tr>
            <td style="padding:14px 22px 25px;">

              <p style="margin:0 0 12px;font-size:13px;font-weight:600;color:#287A9E;">
                Hello, ${escapeHtml(name)},
              </p>

              <p style="margin:0 0 12px;font-size:13px;line-height:1.7;color:#64748B;">
                Not to worry, we've got your back! To reset your password,
                use the code below in the Avijat Home Solution app:
              </p>

              <p style="margin:0 0 12px;font-size:13px;line-height:1.7;color:#475569;word-break:break-all;">
                <strong style="color:#287A9E;">Code:</strong>
                <strong style="color:#263746;">${escapeHtml(resetToken)}</strong>
              </p>

              <p style="margin:0 0 17px;font-size:12px;line-height:1.6;color:#64748B;">
                Or click the button below to reset your password through your browser.
              </p>

              <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
                <tr>
                  <td align="center" bgcolor="#287A9E" style="border-radius:8px;">
                    <a href="${escapeHtml(resetUILink)}"
                      target="_blank"
                      style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:8px;">
                      Reset Password
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:17px 0 0;font-size:12px;line-height:1.7;color:#64748B;">
                This link and code will expire in
                <strong style="color:#263746;">15 minutes.</strong>
                If you didn't request this, you can safely ignore this email.
              </p>

            </td>
          </tr>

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
