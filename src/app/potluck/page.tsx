
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  Great_Vibes,
  Cormorant_Garamond,
  Montserrat,
} from "next/font/google";

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = Montserrat({
  subsets: ["latin"],
});

export default function PotluckPage() {
  const [name, setName] = useState("");
  const [dish, setDish] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const formLocked = submitted || loading;

  // SUBMIT CONTRIBUTION TO FIREBASE

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (formLocked) return;

    if (!name.trim() || !dish.trim()) {
      setError("Please enter your name and dish.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/potluck", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          dish: dish.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        setError(
          data.message ||
            "Something went wrong. Please try again."
        );
        return;
      }

      setSubmitted(true);

    } catch {
      setError(
        "Unable to submit your contribution. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className={`${sans.className} min-h-screen bg-[#061d17] text-[#f9f4e8]`}
    >

      {/* NAVIGATION */}

      <nav className="flex items-center justify-between gap-4 border-b border-[#a38a5940] bg-[#04150f] px-[6%] py-6">

        <Link
          href="/"
          className={`${serif.className} text-xl font-semibold text-[#d4b477] md:text-2xl`}
        >
          ✦ Christmas Together
        </Link>

        <Link
          href="/"
          className="text-xs text-[#b2c5b9] hover:text-[#d4b477]"
        >
          ← Back to invitation
        </Link>

      </nav>

      <div className="mx-auto max-w-5xl px-5">

        {/* HERO */}

        <header className="py-14 text-center md:py-20">

          <span className="text-[10px] font-medium tracking-[4px] text-[#d4b477]">
            CHRISTMAS TOGETHER · 2026
          </span>

          <h1
            className={`${serif.className} mt-6 text-5xl font-medium leading-tight md:text-7xl`}
          >
            The Christmas Table
          </h1>

          <p
            className={`${script.className} mt-3 text-4xl text-[#d4b477] md:text-5xl`}
          >
            A feast made with love.
          </p>

          <div className="my-7 flex items-center justify-center gap-4 text-[#d4b477]">
            <span className="h-px w-20 bg-[#a38a5960]" />
            ✦
            <span className="h-px w-20 bg-[#a38a5960]" />
          </div>

          <p className="mx-auto max-w-lg text-sm leading-8 text-[#b2c5b9]">
            Bring a dish, share a little joy and
            celebrate the season together.
          </p>

        </header>

        {/* FOOD AND DRINKS GUIDELINES */}

        <section className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* FOOD CARD */}

          <article className="rounded-lg border border-[#a38a5960] bg-[#103126] p-8 text-center">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              className="mx-auto mb-5 h-10 w-10 text-[#d4b477]"
              aria-hidden="true"
            >
              <path d="M4 3v6a3 3 0 006 0V3M7 3v18M20 3c-4 3-5 7-5 11h5M20 3v18" />
            </svg>

            <h2
              className={`${serif.className} text-5xl font-medium text-[#d4b477]`}
            >
              8 servings
            </h2>

            <h3 className="mt-3 text-sm font-semibold">
              Food contributions
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
              Please prepare enough food for eight
              people only. Together, we can enjoy
              a wonderful variety without
              unnecessary leftovers.
            </p>

          </article>

          {/* DRINKS CARD */}

          <article className="rounded-lg border border-[#a38a5960] bg-[#103126] p-8 text-center">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              className="mx-auto mb-5 h-10 w-10 text-[#d4b477]"
              aria-hidden="true"
            >
              <path d="M8 3h8l2 6a6 6 0 01-12 0l2-6zM12 15v6M8 21h8M6 9h12" />
            </svg>

            <h2
              className={`${serif.className} text-5xl font-medium text-[#d4b477]`}
            >
              BYOD
            </h2>

            <h3 className="mt-3 text-sm font-semibold">
              Bring your own drinks
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
              Please bring your preferred beverages
              to enjoy throughout the celebration.
            </p>

            <p className="mt-3 text-sm font-medium leading-7 text-[#d4b477]">
              Drinks do not count as a food contribution.
            </p>

          </article>

        </section>

        {/* CONTRIBUTION FORM */}

        <section className="mx-auto max-w-2xl">

          <form
            onSubmit={handleSubmit}
            aria-busy={loading}
            className="rounded-lg border border-[#a38a5980] bg-[#0d2b22] p-6 shadow-2xl md:p-12"
          >

            <span className="text-[10px] tracking-[3px] text-[#d4b477]">
              A LITTLE FROM EVERYONE
            </span>

            <h2
              className={`${serif.className} mt-3 text-4xl font-medium md:text-5xl`}
            >
              Your contribution
            </h2>

            <p className="mb-9 mt-3 text-sm leading-7 text-[#b2c5b9]">
              Let us know what you&apos;re bringing
              to our Christmas celebration.
            </p>

            {/* FULL NAME */}

            <div className="mb-6">

              <label
                htmlFor="guestName"
                className="mb-3 block text-xs font-medium uppercase tracking-widest text-[#d4b477]"
              >
                Full name
              </label>

              <input
                id="guestName"
                name="guestName"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="Enter your full name"
                autoComplete="name"
                maxLength={100}
                disabled={formLocked}
                required
                className="w-full rounded-md border border-[#a38a5960] bg-[#061d17] p-4 text-base text-[#f9f4e8] outline-none placeholder:text-[#82988b] focus:border-[#d4b477] disabled:opacity-60"
              />

            </div>

            {/* FOOD CONTRIBUTION */}

            <div className="mb-8">

              <label
                htmlFor="dish"
                className="mb-3 block text-xs font-medium uppercase tracking-widest text-[#d4b477]"
              >
                What are you bringing?
              </label>

              <input
                id="dish"
                name="dish"
                type="text"
                value={dish}
                onChange={(e) => {
                  setDish(e.target.value);
                  setError("");
                }}
                placeholder="e.g. Chocolate cheesecake"
                maxLength={100}
                disabled={formLocked}
                required
                className="w-full rounded-md border border-[#a38a5960] bg-[#061d17] p-4 text-base text-[#f9f4e8] outline-none placeholder:text-[#82988b] focus:border-[#d4b477] disabled:opacity-60"
              />

              <p className="mt-3 text-xs leading-6 text-[#b2c5b9]">
                Kindly prepare portions for eight
                people only.
              </p>

            </div>

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              disabled={formLocked}
              className="flex w-full cursor-pointer items-center justify-between rounded-md bg-[#d4b477] px-6 py-5 text-sm font-semibold text-[#061d17] transition-colors hover:bg-[#e5ca91] disabled:cursor-not-allowed disabled:opacity-70"
            >

              {loading
                ? "Confirming your contribution..."
                : submitted
                  ? "Contribution confirmed"
                  : "Confirm contribution"}

              {loading ? (
                <span
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-[#061d1740] border-t-[#061d17]"
                />
              ) : (
                <span>
                  {submitted ? "✓" : "→"}
                </span>
              )}

            </button>

            {/* ERROR MESSAGE */}

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-md border border-[#986b55] bg-[#35221f] p-5 text-[#e8c9b8]"
              >

                <h3 className="mb-2 text-sm font-semibold">
                  Unable to confirm contribution
                </h3>

                <p className="text-sm leading-7">
                  {error}
                </p>

              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {submitted && (
              <div
                role="status"
                className="mt-6 rounded-md border border-[#a38a59] bg-[#103d30] p-6 text-center"
              >

                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#d4b477] text-2xl text-[#d4b477]">
                  ✓
                </div>

                <span className="text-[10px] tracking-[3px] text-[#d4b477]">
                  CONTRIBUTION CONFIRMED
                </span>

                <h3
                  className={`${serif.className} mt-3 break-words text-3xl text-[#d4b477]`}
                >
                  Thank you, {name.trim()}!
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
                  Your contribution has been
                  successfully registered.
                </p>

                <div className="my-5 rounded-md border border-[#a38a5940] bg-[#061d17] p-5">

                  <span className="text-[10px] tracking-[2px] text-[#d4b477]">
                    YOUR CHRISTMAS DISH
                  </span>

                  <p
                    className={`${serif.className} mt-2 break-words text-3xl text-[#f9f4e8]`}
                  >
                    {dish.trim()}
                  </p>

                  <p className="mt-2 text-xs text-[#b2c5b9]">
                    Serving eight people
                  </p>

                </div>

                <p className="text-xs leading-6 text-[#b2c5b9]">
                  We look forward to sharing
                  a beautiful Christmas feast
                  with you!
                </p>

                <Link
                  href="/"
                  className="mt-6 inline-block rounded-md border border-[#d4b477] px-6 py-3 text-xs font-medium text-[#d4b477] transition-colors hover:bg-[#d4b477] hover:text-[#061d17]"
                >
                  Return to invitation →
                </Link>

              </div>
            )}

            <p className="mt-6 text-center text-xs leading-6 text-[#b2c5b9]">
              Homemade or store-bought,
              every contribution is appreciated.
            </p>

          </form>

        </section>

        {/* CLOSING SECTION */}

        <section className="py-14 text-center">

          <span className="text-xl text-[#d4b477]">
            ✦
          </span>

          <p
            className={`${serif.className} mt-4 text-2xl text-[#d4b477] md:text-3xl`}
          >
            Good food. Great company. Beautiful memories.
          </p>

        </section>

      </div>

      {/* FOOTER */}

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#a38a5940] bg-[#04150f] px-[6%] py-6 text-xs text-[#d4b477] md:flex-row">

        <span>✦ Christmas Together 2026</span>

        <span>Hosted by Kush, Madhavi, & Joy.</span>

      </footer>

    </main>
  );
}
