'use server';

import nodemailer from 'nodemailer';

// NOTE: Using environment variables for credentials is highly recommended for security.
const USER_EMAIL = 'tech.matrixnetwork@gmail.com';
const APP_PASSWORD = 'cbno fqpb bbgc lvxb';
const RECIPIENT_EMAIL = 'akirastreamingzone@gmail.com';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // use SSL
  auth: {
    user: USER_EMAIL,
    pass: APP_PASSWORD,
  },
});

export async function sendContactEmail(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  const mailOptions = {
    from: `"${name}" <${USER_EMAIL}>`, // Sender address must be the authenticated user
    replyTo: email,
    to: RECIPIENT_EMAIL,
    subject: `New message from ${name} via Al Raha contact form`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br>')}</p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Nodemailer error:', error);
    // Re-throwing a generic error to the client to avoid leaking implementation details.
    throw new Error('Failed to send email.');
  }
}
