/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Resend } from "resend";
import { envVars } from "../config/env";
import { AppError } from "../errorHelpers/AppError";


interface SendEmailOption {
  to: string;
  subject: string;
  templateData?: string;
  attachments?: {
    filename: string;
    content: Buffer | string;
    contentType: string;
  }[];
}


const resend = new Resend(envVars.EMAIL_SENDER.RESEND_API_KEY);

export const sendEmail = async ({
  to,
  subject,
  templateData,
  attachments,
}: SendEmailOption) => {
  try {


    const recipientEmail = envVars.NODE_ENV === 'production' 
      ? to 
      : 'avijathomesolution@gmail.com';
    
    const { data, error } = await resend.emails.send({
      from: envVars.EMAIL_SENDER.RESEND_FROM_EMAIL,
      to: recipientEmail,
      subject: subject,
      html: templateData as string,
      attachments: attachments?.map((attachment) => ({
        filename: attachment.filename,
        content: attachment.content,
      })),
    });

    if (error) {
      throw new Error(error.message);
    }

    console.log("✅ Email sent successfully:", data);
    console.log("✅ Email sent to this mail:", recipientEmail);
  } catch (err: any) {
    console.log("❌ Email Error:", err);
    throw new AppError(401, "Email Sending Failed", err);
  }
};