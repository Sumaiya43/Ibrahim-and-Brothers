import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { firstName, lastName, phone, email } = await req.json();

    if (!firstName || !lastName || !phone || !email) {
      return new Response("Please fill all fields.", { status: 400 });
    }

    // Configure SMTP (use your email provider)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Ayzal Creative Decor" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVE_EMAIL, // your receiving email
      subject: "New Contact Request - Ayzal Creative Decor",
      text: `
New Contact Request

Name: ${firstName} ${lastName}
Phone: ${phone}
Email: ${email}
      `.trim(),
    });

    return new Response("OK", { status: 200 });
  } catch (err) {
    return new Response("Server error. Please try again.", { status: 500 });
  }
}
