
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, phone, service, time } = await req.json();

    if (!name || !phone) {
      return NextResponse.json({ error: "Имя и телефон обязательны" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Hayat Dental Website" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      subject: "🦷 Новая заявка — Hayat Dental Clinic",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f8f6f1;border-radius:12px;overflow:hidden;">
          <div style="background:#0A1628;padding:32px;text-align:center;">
            <div style="display:inline-block;background:#C9A84C;color:#0A1628;font-weight:bold;border-radius:50%;width:48px;height:48px;line-height:48px;font-size:18px;margin-bottom:12px;">HD</div>
            <h1 style="color:white;margin:0;font-size:22px;">Новая заявка на приём</h1>
            <p style="color:rgba(255,255,255,0.6);margin:8px 0 0;font-size:14px;">Hayat Dental Clinic</p>
          </div>
          <div style="padding:32px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#6b7280;font-size:14px;width:40%;">Имя</td>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#0A1628;font-weight:600;font-size:14px;">${name}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#6b7280;font-size:14px;">Телефон</td>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#0A1628;font-weight:600;font-size:14px;">${phone}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#6b7280;font-size:14px;">Услуга</td>
                <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;color:#0A1628;font-weight:600;font-size:14px;">${service || "Не указана"}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;color:#6b7280;font-size:14px;">Удобное время</td>
                <td style="padding:12px 0;color:#0A1628;font-weight:600;font-size:14px;">${time || "Любое"}</td>
              </tr>
            </table>
            <div style="margin-top:24px;padding:16px;background:rgba(201,168,76,0.1);border-radius:8px;border-left:3px solid #C9A84C;">
              <p style="margin:0;font-size:13px;color:#6b7280;">Заявка получена. Пожалуйста, свяжитесь с клиентом в течение 15 минут.</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "Ошибка отправки" }, { status: 500 });
  }
}
