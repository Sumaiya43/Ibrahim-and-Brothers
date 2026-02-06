import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { firstName, lastName, phone, email } = await req.json();

    if (!firstName || !lastName || !phone || !email) {
      return Response.json(
        { error: "Missing required fields." },
        { status: 400 },
      );
    }

    // Quick env check (helps debugging)
    if (
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.RECEIVE_EMAIL
    ) {
      return Response.json(
        { error: "Email is not configured. Check .env.local." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Ayzal Creative Decor" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVE_EMAIL,
      subject: "New Contact Request - Ayzal Creative Decor",
      text: `Name: ${firstName} ${lastName}\nPhone: ${phone}\nEmail: ${email}`,
    });

    return Response.json({ ok: true }, { status: 200 });
  } catch (err) {
    // This shows the real reason in your terminal
    console.error("CONTACT API ERROR:", err);
    return Response.json(
      { error: "Server error. Check terminal for details." },
      { status: 500 },
    );
  }
}
