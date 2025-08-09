
'use server';

import * as nodemailer from 'nodemailer';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

type ContactFormData = z.infer<typeof formSchema>;

export async function sendContactEmail(data: ContactFormData) {
  const { name, email, message } = formSchema.parse(data);

  // IMPORTANT: It is not recommended to hardcode credentials in your code.
  // Use environment variables instead.
  // For example, process.env.GMAIL_USER and process.env.GMAIL_APP_PASS
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'matrixnetwork@gmail.com', // Replace with process.env.GMAIL_USER
      pass: 'zshx xptx qqha msau',      // Replace with process.env.GMAIL_APP_PASS
    },
  });

  const mailOptions = {
    from: `"${name}" <${email}>`,
    to: 'hashirhala9@gmail.com',
    subject: `New Contact Form Submission from ${name}`,
    text: message,
    html: `<p>You have a new contact form submission from:</p>
           <p><strong>Name:</strong> ${name}</p>
           <p><strong>Email:</strong> ${email}</p>
           <p><strong>Message:</strong></p>
           <p>${message}</p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Failed to send email:', error);
    throw new Error('Failed to send email.');
  }
}
