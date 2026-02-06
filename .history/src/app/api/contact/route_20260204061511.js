import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("CONTACT BODY:", body);

    const { firstName, lastName, phone, email } = body;

    if (!firstName || !lastName || !phone || !email) {
      return new Response("Missing fields", { status: 400 });
    }

    console.log("ENV CHECK:", {
      SMTP_HOST: process.env.SMTP_HOST,
      SMTP_PORT: process.env.SMTP_PORT,
      SMTP_USER: process.env.SMTP_USER,
      HAS_PASS: Boolean(process.env.SMTP_PASS),
      RECEIVE_EMAIL: process.env.RECEIVE_EMAIL,
    });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // verifies connection + login (gives clear error)
    await transporter.verify();

    await transporter.sendMail({
      from: `"Ayzal Creative Decor" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVE_EMAIL,
      subject: "New Contact Request - Ayzal Creative Decor",
      text: `Name: ${firstName} ${lastName}\nPhone: ${phone}\nEmail: ${email}`,
    });

    return new Response("OK", { status: 200 });
  } catch (err) {
    console.error("CONTACT API ERROR:", err);
    return new Response(`Server error: ${err?.message || "Unknown error"}`, {
      status: 500,
    });
  }
}
