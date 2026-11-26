
import { NextResponse } from "next/server";
import { db } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import { createHash } from "node:crypto";

const DEADLINE = new Date(
  "2026-12-03T20:00:00+10:30"
).getTime();

export async function POST(request: Request) {
  try {
    if (Date.now() >= DEADLINE) {
      return NextResponse.json(
        { message: "RSVP registrations are now closed." },
        { status: 403 }
      );
    }

    const body = await request.json();

    const fullName =
      typeof body.fullName === "string"
        ? body.fullName.trim()
        : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const attendance = body.attendance;
    const interests = body.interests ?? [];

    if (
      !fullName ||
      fullName.length > 100 ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { message: "Please enter a valid name and email." },
        { status: 400 }
      );
    }

    if (attendance !== "yes" && attendance !== "no") {
      return NextResponse.json(
        { message: "Please select your attendance." },
        { status: 400 }
      );
    }

    if (
      !Array.isArray(interests) ||
      interests.length > 3 ||
      interests.some(
        (item) =>
          typeof item !== "string" || item.length > 100
      )
    ) {
      return NextResponse.json(
        { message: "Please provide up to three valid interests." },
        { status: 400 }
      );
    }

    const giftInterests =
      attendance === "yes"
        ? interests
            .map((item: string) => item.trim())
            .filter(Boolean)
        : [];

    const guestId = createHash("sha256")
      .update(email)
      .digest("hex");

    const guestRef = db.collection("guests").doc(guestId);

    const registered = await db.runTransaction(
      async (transaction) => {
        const existingGuest = await transaction.get(guestRef);

        if (existingGuest.exists) {
          return false;
        }

        if (Date.now() >= DEADLINE) {
          throw new Error("RSVP_CLOSED");
        }

        transaction.set(guestRef, {
          fullName,
          email,
          attendance,
          interests: giftInterests,
          createdAt: FieldValue.serverTimestamp(),
        });

        return true;
      }
    );

    if (!registered) {
      return NextResponse.json(
        { message: "This email has already registered." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        message:
          attendance === "yes"
            ? "Your RSVP is confirmed! We can't wait to celebrate with you."
            : "Thank you for letting us know. You'll be missed!",
      },
      { status: 201 }
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "RSVP_CLOSED"
    ) {
      return NextResponse.json(
        { message: "RSVP registrations are now closed." },
        { status: 403 }
      );
    }

    console.error("RSVP registration failed:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
