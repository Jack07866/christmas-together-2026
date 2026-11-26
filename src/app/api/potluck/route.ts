
import { NextResponse } from "next/server";
import { db } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import { createHash } from "node:crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name =
      typeof body?.name === "string"
        ? body.name.trim()
        : "";

    const dish =
      typeof body?.dish === "string"
        ? body.dish.trim()
        : "";

    // Validate guest details

    if (
      !name ||
      !dish ||
      name.length > 100 ||
      dish.length > 100
    ) {
      return NextResponse.json(
        {
          message:
            "Please enter a valid name and food contribution.",
        },
        { status: 400 }
      );
    }

    // Normalise the dish name to prevent duplicates

    const normalisedDish = dish
      .normalize("NFKC")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

    // Generate a unique document ID for each dish

    const dishId = createHash("sha256")
      .update(normalisedDish)
      .digest("hex");

    const contributionRef = db
      .collection("potluck")
      .doc(dishId);

    // Prevent duplicate dishes using a transaction

    const registered = await db.runTransaction(
      async (transaction) => {
        const existingContribution =
          await transaction.get(contributionRef);

        if (existingContribution.exists) {
          return false;
        }

        transaction.set(contributionRef, {
          name,
          dish,
          normalisedDish,
          createdAt: FieldValue.serverTimestamp(),
        });

        return true;
      }
    );

    // Duplicate contribution

    if (!registered) {
      return NextResponse.json(
        {
          message:
            "This dish has already been registered. Kindly choose something different.",
        },
        { status: 409 }
      );
    }

    // Successful registration

    return NextResponse.json(
      {
        success: true,
        message:
          "Your contribution has been confirmed. Thank you for being part of our Christmas celebration!",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error(
      "Potluck registration failed:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
