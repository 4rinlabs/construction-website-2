// src/app/api/consultation/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  location: z.string().min(2),
  plotSize: z.string().optional(),
  budget: z.string().min(1),
  homeType: z.string().optional(),
  floors: z.string().optional(),
  timeline: z.string().optional(),
  requirements: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // Send via Resend / Nodemailer here
    // const { Resend } = await import("resend");
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({ ... });

    console.log("Consultation request:", data);

    return NextResponse.json(
      { success: true, message: "Consultation booked! We will call you within 2 hours." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, message: "Server error." }, { status: 500 });
  }
}
