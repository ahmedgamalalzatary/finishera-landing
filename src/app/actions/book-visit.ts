"use server";

import nodemailer from "nodemailer";
import { bookingEmail, parseBooking, type BookingRequest } from "@/lib/booking";

export type BookingResult = { ok: true; reference: string } | { ok: false; reason: "invalid" | "unavailable" };

/**
 * Emails a site-visit request to the office mailbox through Hostinger's mail server.
 * Settings come from the environment (set on Vercel): SMTP_USER and SMTP_PASS are the mailbox login;
 * BOOKING_TO is where requests go (defaults to the mailbox itself).
 */
export async function bookVisit(request: BookingRequest): Promise<BookingResult> {
  const booking = parseBooking(request);
  if (!booking) return { ok: false, reason: "invalid" };

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.error("bookVisit: SMTP_USER or SMTP_PASS is not set");
    return { ok: false, reason: "unavailable" };
  }

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: true,
    auth: { user, pass },
  });

  const { subject, text } = bookingEmail(booking);
  try {
    await transport.sendMail({
      from: { name: "Finishera website", address: user },
      to: process.env.BOOKING_TO ?? user,
      subject,
      text,
    });
  } catch (error) {
    console.error("bookVisit: sending failed", error);
    return { ok: false, reason: "unavailable" };
  }
  return { ok: true, reference: booking.reference };
}
