// src/app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  service: z.string().optional(),
  message: z.string().min(5, "Message is too short"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // If using Resend for email delivery:
    // const { Resend } = await import("resend");
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "Sab Builders <noreply@keralaconstruction.in>",
    //   to: ["info@keralaconstruction.in"],
    //   subject: `New Contact: ${data.name} — ${data.service || "General Enquiry"}`,
    //   html: `<h2>New Enquiry from Sab Builders Website</h2>
    //          <p><strong>Name:</strong> ${data.name}</p>
    //          <p><strong>Phone:</strong> ${data.phone}</p>
    //          <p><strong>Email:</strong> ${data.email || "Not provided"}</p>
    //          <p><strong>Service:</strong> ${data.service || "Not specified"}</p>
    //          <p><strong>Message:</strong> ${data.message}</p>`,
    // });

    console.log("Contact form submission:", data);

    return NextResponse.json(
      { success: true, message: "Message received! We will contact you within 2 hours." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.errors },
        { status: 400 }
      );
    }
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred. Please try again." },
      { status: 500 }
    );
  }
}
