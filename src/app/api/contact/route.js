import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'حقول مطلوبة ناقصة' },
        { status: 400 }
      );
    }

    // ← transporter created inside the function
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    await transporter.sendMail({
      from: `"${name}" <${process.env.GMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      replyTo: email,
      subject: `[تواصل معنا] ${subject || 'رسالة جديدة'}`,
      html: `
        <div dir="rtl" style="font-family: sans-serif; line-height: 1.8;">
          <h2>رسالة جديدة من صفحة التواصل</h2>
          <p><strong>الاسم:</strong> ${name}</p>
          <p><strong>البريد:</strong> ${email}</p>
          <p><strong>الموضوع:</strong> ${subject}</p>
          <hr/>
          <p><strong>الرسالة:</strong></p>
          <p>${message}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (err) {
    // ← log the full error so you can see exactly what's wrong
    console.error('Gmail SMTP error:', JSON.stringify(err, null, 2));
    return NextResponse.json(
      { error: err.message || 'فشل إرسال الرسالة' },
      { status: 500 }
    );
  }
}