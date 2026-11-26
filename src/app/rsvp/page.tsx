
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

const DEADLINE = new Date(
  "2026-12-03T20:00:00+10:30"
).getTime();

export default function RSVPPage() {
  const [attendance, setAttendance] = useState("");
  const [interests, setInterests] = useState([""]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const formLocked = loading || submitted;

  // GIFT INTERESTS

  function addInterest() {
    if (interests.length < 3) {
      setInterests([...interests, ""]);
    }
  }

  function updateInterest(
    index: number,
    value: string
  ) {
    setInterests(
      interests.map((interest, i) =>
        i === index ? value : interest
      )
    );
  }

  function removeInterest(index: number) {
    setInterests(
      interests.filter((_, i) => i !== index)
    );
  }

  // RSVP SUBMISSION

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (formLocked) return;

    setError("");

    if (Date.now() >= DEADLINE) {
      setError(
        "Unfortunately, RSVP registrations are now closed."
      );
      return;
    }

    if (!fullName.trim() || !email.trim()) {
      setError(
        "Please enter your full name and email address."
      );
      return;
    }

    if (
      attendance !== "yes" &&
      attendance !== "no"
    ) {
      setError(
        "Please confirm whether you will be attending."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          attendance,
          interests:
            attendance === "yes"
              ? interests
                  .map((item) => item.trim())
                  .filter(Boolean)
              : [],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Something went wrong. Please try again."
        );
        return;
      }

      setSubmitted(true);

    } catch {
      setError(
        "Unable to submit your RSVP. Please try again."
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

        {/* INVITATION HERO */}

        <header className="py-14 text-center md:py-20">

          <span className="text-[10px] font-medium tracking-[4px] text-[#d4b477]">
            A SEASON TO REMEMBER · 2026
          </span>

          <h1
            className={`${serif.className} mt-6 text-5xl font-medium leading-tight md:text-8xl`}
          >
            You&apos;re invited.
          </h1>

          <p
            className={`${script.className} mt-4 text-4xl text-[#d4b477] md:text-5xl`}
          >
            Christmas is better together.
          </p>

          <div className="my-8 flex items-center justify-center gap-4 text-[#d4b477]">

            <span className="h-px w-20 bg-[#a38a5960]" />

            ✦

            <span className="h-px w-20 bg-[#a38a5960]" />

          </div>

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[#b2c5b9]">
            The most beautiful part of Christmas
            isn&apos;t what&apos;s beneath the tree,
            but who we get to share it with.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#b2c5b9]">
            We&apos;ve chosen Monday, the 21st of
            December, hoping it will be a day when
            most of us can come together, unwind,
            and celebrate the festive season.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#b2c5b9]">
            An occasion filled with delicious food,
            thoughtful gifts, laughter, and the
            wonderful company of friends.
          </p>

          <p
            className={`${serif.className} mt-7 text-3xl font-medium text-[#d4b477]`}
          >
            Please come through.
          </p>

          <p className="mt-2 text-sm leading-7 text-[#b2c5b9]">
            We would love to celebrate with you.
          </p>

        </header>

        {/* EVENT INFORMATION */}

        <section className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* DATE CARD */}

          <article className="rounded-lg border border-[#a38a5960] bg-[#103126] p-8 text-center">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              className="mx-auto mb-5 h-10 w-10 text-[#d4b477]"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="2"
              />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>

            <span className="text-[10px] tracking-[3px] text-[#d4b477]">
              SAVE THE DATE
            </span>

            <h2
              className={`${serif.className} mt-4 text-6xl font-medium text-[#d4b477]`}
            >
              21
            </h2>

            <h3
              className={`${serif.className} mt-2 text-3xl`}
            >
              December 2026
            </h3>

            <p className="mt-4 text-sm text-[#b2c5b9]">
              Monday
            </p>

            <p className="mt-3 text-xs leading-6 text-[#b2c5b9]">
              A day to slow down, come together
              and make beautiful memories.
            </p>

          </article>

          {/* VENUE CARD */}

          <article className="rounded-lg border border-[#a38a5960] bg-[#103126] p-8 text-center">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              className="mx-auto mb-5 h-10 w-10 text-[#d4b477]"
              aria-hidden="true"
            >
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>

            <span className="text-[10px] tracking-[3px] text-[#d4b477]">
              WHERE WE CELEBRATE
            </span>

            <h2
              className={`${serif.className} mt-5 text-4xl font-medium text-[#d4b477]`}
            >
              43 Sleep Road
            </h2>

            <p className="mt-4 text-sm leading-7">
              Para Hills
              <br />
              South Australia, 5096
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=43+Sleep+Road+Para+Hills+SA+5096"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-md border border-[#d4b477] px-6 py-3 text-xs text-[#d4b477] transition-colors hover:bg-[#d4b477] hover:text-[#061d17]"
            >
              Get directions ↗
            </a>

          </article>

        </section>

        {/* SECRET SANTA INFORMATION */}

        <section className="mb-10 rounded-lg border border-[#a38a5960] bg-[#0d2b22] p-7 md:p-10">

          <div className="text-center">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              className="mx-auto mb-5 h-10 w-10 text-[#d4b477]"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="8"
                width="18"
                height="4"
                rx="1"
              />
              <path d="M5 12v9h14v-9M12 8v13M12 8H7a3 3 0 113-3l2 3zM12 8h5a3 3 0 10-3-3l-2 3z" />
            </svg>

            <span className="text-[10px] tracking-[3px] text-[#d4b477]">
              THE SECRET SANTA EXPERIENCE
            </span>

            <h2
              className={`${serif.className} mt-4 text-4xl font-medium md:text-5xl`}
            >
              The joy of giving.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-[#b2c5b9]">
              Every attending guest will take part
              in our Secret Santa gift exchange.
              You may be buying for someone you know,
              or someone you are yet to meet.
            </p>

          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div className="rounded-md border border-[#a38a5940] bg-[#061d17] p-6 text-center">

              <span className="text-[10px] tracking-[2px] text-[#b2c5b9]">
                GIFT BUDGET
              </span>

              <h3
                className={`${serif.className} mt-3 text-5xl text-[#d4b477]`}
              >
                $20 – $30
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#b2c5b9]">
                Minimum $20 · Maximum $30 AUD
              </p>

            </div>

            <div className="rounded-md border border-[#a38a5940] bg-[#061d17] p-6 text-center">

              <span className="text-[10px] tracking-[2px] text-[#b2c5b9]">
                SECRET SANTA REVEAL
              </span>

              <h3
                className={`${serif.className} mt-3 text-5xl text-[#d4b477]`}
              >
                4 December
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#b2c5b9]">
                Your recipient will be revealed
                personally by Joylan.
              </p>

            </div>

          </div>

          <p className="mx-auto mt-7 max-w-2xl text-center text-sm leading-8 text-[#b2c5b9]">
            You will receive your assigned
            recipient&apos;s name and any gift
            interests they have shared, giving you
            plenty of time to find something
            thoughtful and affordable.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-8 text-[#b2c5b9]">
            Feel free to explore Temu, SHEIN or
            your favourite local stores. Please
            order early and check delivery dates
            to avoid last-minute delays.
          </p>

          <div className="mt-7 text-center">

            <Link
              href="/secret-santa"
              className="inline-block rounded-md border border-[#d4b477] px-6 py-4 text-xs font-medium text-[#d4b477] transition-colors hover:bg-[#d4b477] hover:text-[#061d17]"
            >
              Know more about Secret Santa →
            </Link>

          </div>

        </section>

        {/* IMPORTANT COMMITMENT NOTICE */}

        <section className="mb-10 rounded-lg border border-[#986b55] bg-[#35221f] p-7 md:p-9">

          <div className="flex items-center gap-3">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-6 w-6 shrink-0 text-[#e4c09c]"
              aria-hidden="true"
            >
              <path d="M12 3L2 21h20L12 3zM12 9v5M12 17h.01" />
            </svg>

            <span className="text-[10px] font-semibold tracking-[2px] text-[#e4c09c]">
              IMPORTANT — PLEASE READ
            </span>

          </div>

          <h2
            className={`${serif.className} mt-4 text-3xl font-medium text-[#e8c9b8] md:text-4xl`}
          >
            A little promise to each other.
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#e8c9b8]">
            Kindly confirm your attendance only
            if you genuinely intend to join us.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#e8c9b8]">
            Once Secret Santa partners have been
            assigned on the 4th of December,
            someone will be spending their time,
            effort and money preparing a gift
            especially for you.
          </p>

          <p className="mt-4 text-sm font-semibold leading-8 text-[#e8c9b8]">
            Please avoid withdrawing from your
            confirmed RSVP, as this may leave
            another guest without a gift and
            disrupt the arrangements.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#e8c9b8]">
            We understand that unexpected
            circumstances can arise. If you are
            unable to attend after confirming,
            please contact Joylan as soon as possible.
          </p>

        </section>

        {/* RSVP FORM */}

        <section
          id="rsvp"
          className="mx-auto max-w-2xl scroll-mt-6"
        >

          <form
            onSubmit={handleSubmit}
            aria-busy={loading}
            className="rounded-lg border border-[#a38a5980] bg-[#0d2b22] p-6 shadow-2xl md:p-12"
          >

            <span className="text-[10px] tracking-[3px] text-[#d4b477]">
              YOUR PERSONAL INVITATION
            </span>

            <h2
              className={`${serif.className} mt-3 text-4xl font-medium md:text-5xl`}
            >
              Reserve your place.
            </h2>

            <p className="mb-9 mt-4 text-sm leading-7 text-[#b2c5b9]">
              A few little details to help us
              prepare a wonderful Christmas
              celebration for everyone.
            </p>

            {/* FULL NAME */}

            <div className="mb-6">

              <label
                htmlFor="fullName"
                className="mb-3 block text-xs font-medium uppercase tracking-widest text-[#d4b477]"
              >
                Full name *
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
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

            {/* EMAIL ADDRESS */}

            <div className="mb-6">

              <label
                htmlFor="email"
                className="mb-3 block text-xs font-medium uppercase tracking-widest text-[#d4b477]"
              >
                Email address *
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="you@example.com"
                autoComplete="email"
                maxLength={254}
                disabled={formLocked}
                required
                className="w-full rounded-md border border-[#a38a5960] bg-[#061d17] p-4 text-base text-[#f9f4e8] outline-none placeholder:text-[#82988b] focus:border-[#d4b477] disabled:opacity-60"
              />

              <p className="mt-3 text-xs leading-6 text-[#b2c5b9]">
                Your email helps us identify your
                registration and avoid duplicate RSVPs.
              </p>

            </div>

            {/* ATTENDANCE SELECTION */}

            <fieldset
              disabled={formLocked}
              className="mb-8"
            >

              <legend className="mb-4 text-xs font-medium uppercase tracking-widest text-[#d4b477]">
                Will you be joining us? *
              </legend>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                <label
                  className={`cursor-pointer rounded-md border p-5 transition-colors ${
                    attendance === "yes"
                      ? "border-[#d4b477] bg-[#174434]"
                      : "border-[#a38a5960] bg-[#061d17]"
                  }`}
                >

                  <div className="flex items-center gap-3">

                    <input
                      type="radio"
                      name="attendance"
                      value="yes"
                      checked={attendance === "yes"}
                      onChange={() => {
                        setAttendance("yes");
                        setError("");
                      }}
                      required
                      className="accent-[#d4b477]"
                    />

                    <span className="text-sm font-medium">
                      Joyfully accepts
                    </span>

                  </div>

                  <p className="mt-3 text-xs leading-6 text-[#b2c5b9]">
                    Count me in for Christmas!
                  </p>

                </label>

                <label
                  className={`cursor-pointer rounded-md border p-5 transition-colors ${
                    attendance === "no"
                      ? "border-[#d4b477] bg-[#174434]"
                      : "border-[#a38a5960] bg-[#061d17]"
                  }`}
                >

                  <div className="flex items-center gap-3">

                    <input
                      type="radio"
                      name="attendance"
                      value="no"
                      checked={attendance === "no"}
                      onChange={() => {
                        setAttendance("no");
                        setError("");
                      }}
                      required
                      className="accent-[#d4b477]"
                    />

                    <span className="text-sm font-medium">
                      Regretfully declines
                    </span>

                  </div>

                  <p className="mt-3 text-xs leading-6 text-[#b2c5b9]">
                    Unfortunately, I cannot attend.
                  </p>

                </label>

              </div>

            </fieldset>

            {/* OPTIONAL GIFT INTERESTS */}

            {attendance === "yes" && (

              <section className="mb-8 rounded-lg border border-[#a38a5940] bg-[#061d17] p-5 md:p-7">

                <span className="text-[10px] tracking-[2px] text-[#d4b477]">
                  A LITTLE CHRISTMAS WISH
                </span>

                <h3
                  className={`${serif.className} mt-3 text-3xl font-medium text-[#d4b477]`}
                >
                  What makes you smile?
                </h3>

                <p className="mb-6 mt-4 text-xs leading-7 text-[#b2c5b9]">
                  Share up to three interests to
                  help your Secret Santa choose
                  something thoughtful for you.
                  These fields are completely optional.
                </p>

                {interests.map((interest, index) => (

                  <div
                    key={index}
                    className="mb-5"
                  >

                    <label
                      htmlFor={`interest-${index}`}
                      className="mb-3 block text-xs text-[#d4b477]"
                    >
                      Gift interest {index + 1}
                    </label>

                    <div className="flex gap-2">

                      <input
                        id={`interest-${index}`}
                        type="text"
                        value={interest}
                        onChange={(e) =>
                          updateInterest(
                            index,
                            e.target.value
                          )
                        }
                        placeholder={
                          [
                            "e.g. Photography",
                            "e.g. Coffee",
                            "e.g. Books",
                          ][index]
                        }
                        maxLength={100}
                        disabled={formLocked}
                        className="min-w-0 flex-1 rounded-md border border-[#a38a5960] bg-[#0d2b22] p-4 text-base text-[#f9f4e8] outline-none placeholder:text-[#82988b] focus:border-[#d4b477] disabled:opacity-60"
                      />

                      <button
                        type="button"
                        disabled={formLocked}
                        onClick={() =>
                          removeInterest(index)
                        }
                        aria-label={`Remove interest ${index + 1}`}
                        className="rounded-md border border-[#a38a5960] px-4 text-xl text-[#d4b477] hover:bg-[#174434] disabled:opacity-50"
                      >
                        ×
                      </button>

                    </div>

                  </div>

                ))}

                {interests.length < 3 && (

                  <button
                    type="button"
                    disabled={formLocked}
                    onClick={addInterest}
                    className="rounded-md border border-dashed border-[#a38a59] px-4 py-3 text-xs text-[#d4b477] hover:bg-[#174434] disabled:opacity-50"
                  >
                    + Add another interest
                  </button>

                )}

                <p className="mt-4 text-xs text-[#b2c5b9]">
                  {interests.length} of 3 interest fields
                </p>

              </section>

            )}

            {/* RSVP DEADLINE */}

            <div className="mb-7 rounded-md border border-[#a38a5940] bg-[#103126] p-5 text-center">

              <span className="text-[10px] tracking-[2px] text-[#d4b477]">
                KINDLY RESPOND BY
              </span>

              <h3
                className={`${serif.className} mt-2 text-3xl text-[#d4b477]`}
              >
                3 December 2026
              </h3>

              <p className="mt-2 text-xs text-[#b2c5b9]">
                8:00 PM · Adelaide time
              </p>

            </div>

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              disabled={formLocked}
              className="flex w-full cursor-pointer items-center justify-between rounded-md bg-[#d4b477] px-6 py-5 text-sm font-semibold text-[#061d17] transition-colors hover:bg-[#e5ca91] disabled:cursor-not-allowed disabled:opacity-70"
            >

              {loading
                ? "Confirming your RSVP..."
                : submitted
                  ? "RSVP confirmed"
                  : "Confirm my RSVP"}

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
                  Unable to confirm RSVP
                </h3>

                <p className="text-sm leading-7">
                  {error}
                </p>

              </div>

            )}

            {/* SUCCESS MESSAGE */}

            {submitted && (

              <section
                role="status"
                className="mt-7 rounded-lg border border-[#a38a59] bg-[#103d30] p-6 text-center md:p-8"
              >

                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#d4b477] text-2xl text-[#d4b477]">
                  ✓
                </div>

                <span className="text-[10px] tracking-[3px] text-[#d4b477]">
                  RSVP CONFIRMED
                </span>

                <h3
                  className={`${serif.className} mt-4 break-words text-4xl text-[#d4b477]`}
                >
                  {attendance === "yes"
                    ? `You're on the list, ${fullName.trim().split(" ")[0]}!`
                    : `Thank you, ${fullName.trim().split(" ")[0]}.`}
                </h3>

                {attendance === "yes" ? (

                  <>

                    <p className="mt-5 text-sm leading-8 text-[#b2c5b9]">
                      Your place at our Christmas
                      celebration has been reserved.
                      We cannot wait to celebrate
                      with you!
                    </p>

                    <div className="my-6 rounded-md border border-[#a38a5940] bg-[#061d17] p-6">

                      <span className="text-[10px] tracking-[2px] text-[#d4b477]">
                        WHAT HAPPENS NEXT?
                      </span>

                      <p className="mt-4 text-sm leading-7">
                        Your Secret Santa recipient
                        will be revealed by Joylan
                        on 4 December.
                      </p>

                      <p className="mt-3 text-xs leading-6 text-[#b2c5b9]">
                        In the meantime, let us know
                        what delicious dish you will
                        be bringing to the table.
                      </p>

                    </div>

                    <div className="flex flex-col gap-3">

                      <Link
                        href="/potluck"
                        className="rounded-md bg-[#d4b477] px-6 py-4 text-sm font-semibold text-[#061d17] hover:bg-[#e5ca91]"
                      >
                        Cook your meal →
                      </Link>

                      <Link
                        href="/secret-santa"
                        className="rounded-md border border-[#d4b477] px-6 py-4 text-xs text-[#d4b477] hover:bg-[#174434]"
                      >
                        Know more about Secret Santa →
                      </Link>

                    </div>

                  </>

                ) : (

                  <p className="mt-5 text-sm leading-8 text-[#b2c5b9]">
                    Thank you for letting us know.
                    You will certainly be missed,
                    and we wish you a beautiful
                    Christmas season.
                  </p>

                )}

                <Link
                  href="/"
                  className="mt-6 inline-block text-xs text-[#d4b477] underline underline-offset-4"
                >
                  ← Return to invitation
                </Link>

              </section>

            )}

            {/* PRIVACY NOTE */}

            <p className="mt-7 text-center text-[11px] leading-6 text-[#b2c5b9]">
              Your personal details will only be
              used to organise the celebration.
              Your gift interests will be shared
              with your assigned Secret Santa.
            </p>

          </form>

        </section>

        {/* CLOSING */}

        <section className="py-16 text-center">

          <span className="text-2xl text-[#d4b477]">
            ✦
          </span>

          <h2
            className={`${serif.className} mt-5 text-4xl font-medium text-[#d4b477] md:text-5xl`}
          >
            Let&apos;s make Christmas memorable.
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
            Good food. Thoughtful gifts.
            Wonderful people.
          </p>

          <p
            className={`${script.className} mt-6 text-4xl text-[#d4b477]`}
          >
            With love, Christmas Together.
          </p>

        </section>

      </div>

      {/* FOOTER */}

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#a38a5940] bg-[#04150f] px-[6%] py-6 text-xs text-[#d4b477] md:flex-row">

        <span>✦ Christmas Together 2026</span>

        <span>Made with Christmas spirit.</span>

      </footer>

    </main>
  );
}
