import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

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

    // 2. Optionally send notification email via Resend (skipped if key isn't set)
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_NOTIFICATION_EMAIL;

    if (apiKey && toEmail) {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: "Northbridge Labs <onboarding@resend.dev>",
        to: toEmail,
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