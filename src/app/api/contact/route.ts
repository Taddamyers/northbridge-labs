import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // 1. Save lead to Supabase
    const { error: dbError } = await supabase
      .from("leads")
      .insert([{ name, email, message }]);

    if (dbError) {
      console.error("Supabase error:", dbError);
      return NextResponse.json(
        { error: "Failed to save your request." },
        { status: 500 }
      );
    }

    // 2. Send notification email via Resend
    if (process.env.RESEND_API_KEY && process.env.CONTACT_NOTIFICATION_EMAIL) {
      await resend.emails.send({
        from: "Northbridge Labs <onboarding@resend.dev>",
        to: process.env.CONTACT_NOTIFICATION_EMAIL,
        replyTo: email,
        subject: `New Scoping Request from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nWhat they want to automate:\n${message}`,
      });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}