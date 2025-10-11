
'use server';

import nodemailer from 'nodemailer';

// NOTE: Using environment variables for credentials is highly recommended for security.
const USER_EMAIL = 'clixforbusiness@gmail.com';
const APP_PASSWORD = 'uxkx twrm jfoa ybng';
const RECIPIENT_EMAIL = 'akirastreamingzone@gmail.com';
const VISA_RECIPIENT_EMAIL = 'akirastreamingzone@gmail.com';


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

interface VisaApplicationDetails {
    name: string;
    email: string;
    phone: string;
    whatsapp: string;
    relation: string;
    visaType: string;
    documents: string[];
}

interface FamilyVisaApplicationDetails {
    name: string;
    email: string;
    phone: string;
    whatsapp?: string;
    gender: string;
}

interface BusinessSetupApplicationDetails {
    name: string;
    email: string;
    phone: string;
    whatsapp?: string;
    gender: string;
}


export async function sendFamilyVisaApplicationEmail(details: FamilyVisaApplicationDetails) {
    const { name, email, phone, whatsapp, gender } = details;

    const emailHtml = `
    <body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: auto; background: #fff; padding: 20px; border-top: 3px solid #007bff;">
            <div style="text-align: center; margin-bottom: 20px;">
                <img src="https://i.ibb.co/1YfgbrVk/images-3.png" alt="Success" style="width: 50px; height: 50px;">
                <h2 style="font-size: 24px; color: #333;">A new application has been submitted</h2>
            </div>
            <hr style="border: none; border-top: 1px solid #eee;">
            <div style="margin-top: 20px;">
                <h3 style="font-size: 18px; color: #333;">Application Type</h3>
                <p style="color: #555;">Family Visa Application</p>
            </div>
            <div style="margin-top: 20px;">
                <h3 style="font-size: 18px; color: #333;">Applicant Details</h3>
                <ul style="list-style-type: none; padding: 0; color: #555;">
                    <li style="padding-bottom: 10px;"><strong>Name:</strong> ${name}</li>
                    <li style="padding-bottom: 10px;"><strong>Email:</strong> ${email}</li>
                    <li style="padding-bottom: 10px;"><strong>Phone:</strong> ${phone}</li>
                    ${whatsapp ? `<li style="padding-bottom: 10px;"><strong>WhatsApp:</strong> ${whatsapp}</li>` : ''}
                    <li style="padding-bottom: 10px;"><strong>Gender:</strong> ${gender}</li>
                </ul>
            </div>
            <hr style="border: none; border-top: 1px solid #eee;">
            <div style="text-align: center; margin-top: 20px; font-size: 12px; color: #999;">
                <p>Email Automated By Clix Studio</p>
            </div>
        </div>
    </body>`;

    const mailOptions = {
        from: `"Al Raha Apply Form" <${USER_EMAIL}>`,
        to: 'akirastreamingzone@gmail.com',
        subject: `New Family Visa Application from ${name}`,
        html: emailHtml,
    };

    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Nodemailer error:', error);
        throw new Error('Failed to send application email.');
    }
}

export async function sendBusinessSetupApplicationEmail(details: BusinessSetupApplicationDetails) {
    const { name, email, phone, whatsapp, gender } = details;

    const emailHtml = `
    <body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: auto; background: #fff; padding: 20px; border-top: 3px solid #007bff;">
            <div style="text-align: center; margin-bottom: 20px;">
                <img src="https://i.ibb.co/1YfgbrVk/images-3.png" alt="Success" style="width: 50px; height: 50px;">
                <h2 style="font-size: 24px; color: #333;">A new application has been submitted</h2>
            </div>
            <hr style="border: none; border-top: 1px solid #eee;">
            <div style="margin-top: 20px;">
                <h3 style="font-size: 18px; color: #333;">Application Type</h3>
                <p style="color: #555;">Business Setup Inquiry</p>
            </div>
            <div style="margin-top: 20px;">
                <h3 style="font-size: 18px; color: #333;">Applicant Details</h3>
                <ul style="list-style-type: none; padding: 0; color: #555;">
                    <li style="padding-bottom: 10px;"><strong>Name:</strong> ${name}</li>
                    <li style="padding-bottom: 10px;"><strong>Email:</strong> ${email}</li>
                    <li style="padding-bottom: 10px;"><strong>Phone:</strong> ${phone}</li>
                    ${whatsapp ? `<li style="padding-bottom: 10px;"><strong>WhatsApp:</strong> ${whatsapp}</li>` : ''}
                    <li style="padding-bottom: 10px;"><strong>Gender:</strong> ${gender}</li>
                </ul>
            </div>
            <hr style="border: none; border-top: 1px solid #eee;">
            <div style="text-align: center; margin-top: 20px; font-size: 12px; color: #999;">
                <p>Email Automated By Clix Studio</p>
            </div>
        </div>
    </body>`;


    const mailOptions = {
        from: `"Al Raha Apply Form" <${USER_EMAIL}>`,
        to: 'akirastreamingzone@gmail.com',
        subject: `New Business Setup Inquiry from ${name}`,
        html: emailHtml,
    };

    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Nodemailer error:', error);
        throw new Error('Failed to send application email.');
    }
}


export async function sendVisaApplicationEmail(details: VisaApplicationDetails) {
  
  const { name, email, phone, whatsapp, relation, visaType, documents } = details;

  const emailHtml = `
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            body {
                font-family: 'Poppins', Arial, sans-serif;
                background-color: #F0F0F0;
                color: #333;
                margin: 0;
                padding: 0;
            }
            .container {
                max-width: 600px;
                margin: 20px auto;
                background-color: #ffffff;
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }
            .header {
                background-color: #9400D3;
                color: #ffffff;
                padding: 20px;
                text-align: center;
            }
            .header h1 {
                margin: 0;
                font-size: 24px;
            }
            .content {
                padding: 30px;
                line-height: 1.6;
            }
            .content h2 {
                color: #9400D3;
                font-size: 20px;
            }
            .info-box {
                background-color: #F8F8F8;
                border-left: 4px solid #9400D3;
                padding: 15px;
                margin-top: 20px;
            }
            .info-box p {
                margin: 5px 0;
            }
            .document-list {
                margin-top: 20px;
            }
            .document-list ul {
                list-style: none;
                padding: 0;
            }
             .document-list li {
                background-color: #F8F8F8;
                padding: 10px;
                border-radius: 4px;
                margin-bottom: 5px;
            }
            .footer {
                text-align: center;
                padding: 20px;
                font-size: 12px;
                color: #777;
            }
            .footer a {
                color: #9400D3;
                text-decoration: none;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>Al Raha Document Clearing</h1>
            </div>
            <div class="content">
                <h2>New ${visaType} Application</h2>
                <p>A new application has been submitted via the mtx AI Assistant. Please find the applicant's details below and follow up accordingly.</p>
                <div class="info-box">
                    <p><strong>Applicant Name:</strong> ${name}</p>
                    <p><strong>Applicant Email:</strong> <a href="mailto:${email}" style="color: #9400D3; text-decoration: none;">${email}</a></p>
                    <p><strong>Contact Number:</strong> ${phone}</p>
                    <p><strong>WhatsApp Number:</strong> ${whatsapp}</p>
                    <p><strong>Application For:</strong> ${relation}</p>
                </div>
                 <div class="document-list">
                    <h3>Documents to Request:</h3>
                    <ul>
                       ${documents.map(doc => `<li>${doc}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
        <div class="footer">
            <p>This is an automated notification from <a href="#">alraha.com</a></p>
            <p>&copy; ${new Date().getFullYear()} Al Raha. Powered by mtx.</p>
        </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: `"mtx Visa Bot" <${USER_EMAIL}>`,
    to: VISA_RECIPIENT_EMAIL,
    subject: `New ${visaType} Application from ${name}`,
    html: emailHtml,
    text: `A new visa application has been submitted.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nWhatsApp: ${whatsapp}\nVisa Type: ${visaType}\nFor: ${relation}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Nodemailer error during visa application:', error);
    throw new Error('Failed to send visa application email.');
  }
}
