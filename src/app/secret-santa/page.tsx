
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

const timeline = [
  {
    date: "3 December",
    title: "Reserve your place",
    description:
      "Confirm your attendance before 8:00 PM and share up to three optional gift interests to help your Secret Santa.",
  },
  {
    date: "4 December",
    title: "The secret reveal",
    description:
      "Joylan will personally tell you who you will be buying a gift for, along with any interests they have shared.",
  },
  {
    date: "4 – 20 December",
    title: "Find the perfect gift",
    description:
      "Take your time choosing something thoughtful. Order early if shopping online and allow sufficient time for delivery.",
  },
  {
    date: "21 December",
    title: "The Christmas exchange",
    description:
      "Bring your beautifully wrapped gift to our Christmas celebration and enjoy the excitement of the Secret Santa exchange.",
  },
];

const rules = [
  {
    title: "Keep the mystery alive",
    description:
      "Please keep your assigned recipient a secret until the Christmas gift exchange.",
  },
  {
    title: "Make it personal",
    description:
      "Use their shared interests as inspiration. A thoughtful gift means more than an expensive one.",
  },
  {
    title: "Respect the budget",
    description:
      "Your gift should have a minimum value of $20 and a maximum value of $30 AUD.",
  },
  {
    title: "Wrap it with love",
    description:
      "Wrap your present and label it with your recipient's name, without revealing your own identity.",
  },
  {
    title: "Remember to bring it",
    description:
      "Please bring your gift on the day of the celebration. Someone will be looking forward to receiving it.",
  },
];

export default function SecretSantaPage() {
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

        {/* HERO SECTION */}

        <header className="py-14 text-center md:py-20">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#a38a59] bg-[#103126]">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              className="h-10 w-10 text-[#d4b477]"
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

          </div>

          <span className="text-[10px] font-medium tracking-[4px] text-[#d4b477]">
            THE SECRET SANTA EXPERIENCE · 2026
          </span>

          <h1
            className={`${serif.className} mt-6 text-5xl font-medium leading-tight md:text-8xl`}
          >
            The Art of Giving
          </h1>

          <p
            className={`${script.className} mt-4 text-4xl text-[#d4b477] md:text-5xl`}
          >
            A little mystery, a lot of joy.
          </p>

          <div className="my-8 flex items-center justify-center gap-4 text-[#d4b477]">

            <span className="h-px w-20 bg-[#a38a5960]" />

            ✦

            <span className="h-px w-20 bg-[#a38a5960]" />

          </div>

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[#b2c5b9]">
            Christmas is a beautiful opportunity
            to make someone feel special.
            This year, every attending guest
            will take part in our Secret Santa
            gift exchange.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#b2c5b9]">
            One thoughtful gift. One special
            person. A Christmas surprise
            worth remembering.
          </p>

        </header>

        {/* GIFT BUDGET AND ASSIGNMENT DATE */}

        <section className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2">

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
                height="15"
                rx="2"
              />

              <path d="M3 9h18M16 13h5" />

              <circle
                cx="17"
                cy="15"
                r="0.5"
              />
            </svg>

            <span className="text-[10px] tracking-[3px] text-[#d4b477]">
              THE GIFT BUDGET
            </span>

            <h2
              className={`${serif.className} mt-4 text-6xl font-medium text-[#d4b477]`}
            >
              $20 – $30
            </h2>

            <div className="mt-6 grid grid-cols-2 divide-x divide-[#a38a5940]">

              <div>
                <p className="text-xl font-medium">
                  $20
                </p>

                <p className="mt-2 text-xs text-[#b2c5b9]">
                  Minimum
                </p>
              </div>

              <div>
                <p className="text-xl font-medium">
                  $30
                </p>

                <p className="mt-2 text-xs text-[#b2c5b9]">
                  Maximum
                </p>
              </div>

            </div>

            <p className="mt-6 text-xs leading-7 text-[#b2c5b9]">
              All prices are in Australian dollars.
              Let&apos;s keep the exchange fair,
              affordable and enjoyable for everyone.
            </p>

          </article>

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
              THE SECRET REVEAL
            </span>

            <h2
              className={`${serif.className} mt-4 text-6xl font-medium text-[#d4b477]`}
            >
              4 December
            </h2>

            <p className="mt-4 text-sm font-medium">
              Friday, 2026
            </p>

            <p className="mt-5 text-sm leading-7 text-[#b2c5b9]">
              Your Secret Santa recipient
              will be personally revealed
              to you by Joylan.
            </p>

            <p className="mt-4 text-xs leading-6 text-[#b2c5b9]">
              Keep their identity a secret!
            </p>

          </article>

        </section>

        {/* HOW SECRET SANTA WORKS */}

        <section className="mb-10 rounded-lg border border-[#a38a5960] bg-[#0d2b22] p-7 md:p-12">

          <span className="text-[10px] tracking-[3px] text-[#d4b477]">
            A GIFT FOR SOMEONE SPECIAL
          </span>

          <h2
            className={`${serif.className} mt-4 text-4xl font-medium md:text-5xl`}
          >
            How does it work?
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#b2c5b9]">
            After RSVP registrations close,
            Joylan will organise the Secret
            Santa assignments and personally
            inform each attending guest of
            their assigned recipient.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#b2c5b9]">
            You may already know this person,
            or they may be someone you have
            never met before. That is part
            of the excitement!
          </p>

          <p className="mt-5 text-sm leading-8 text-[#b2c5b9]">
            Along with their name, you will
            receive any gift interests they
            have shared during registration.
            These interests will help you
            choose something they might
            genuinely enjoy.
          </p>

          <div className="mt-8 rounded-md border border-[#a38a5940] bg-[#061d17] p-6">

            <h3
              className={`${serif.className} text-3xl text-[#d4b477]`}
            >
              You give one. You receive one.
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#b2c5b9]">
              Every participating guest will
              prepare one gift for their assigned
              recipient and receive a surprise
              gift from another Secret Santa.
            </p>

          </div>

        </section>

        {/* TIMELINE */}

        <section className="mb-10 rounded-lg border border-[#a38a5960] bg-[#0d2b22] p-7 md:p-12">

          <span className="text-[10px] tracking-[3px] text-[#d4b477]">
            THE COUNTDOWN TO CHRISTMAS
          </span>

          <h2
            className={`${serif.className} mt-4 text-4xl font-medium md:text-5xl`}
          >
            Your Secret Santa journey
          </h2>

          <div className="mt-10">

            {timeline.map((item, index) => (

              <div
                key={item.date}
                className="relative flex gap-5 pb-10 last:pb-0 md:gap-8"
              >

                {index !== timeline.length - 1 && (

                  <div className="absolute bottom-0 left-[19px] top-10 w-px bg-[#a38a5960]" />

                )}

                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#a38a59] bg-[#061d17] text-sm font-medium text-[#d4b477]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0 pt-1">

                  <span className="text-xs font-semibold uppercase tracking-widest text-[#d4b477]">
                    {item.date}
                  </span>

                  <h3
                    className={`${serif.className} mt-2 text-3xl font-medium`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#b2c5b9]">
                    {item.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* SHOPPING SECTION */}

        <section className="mb-10 rounded-lg border border-[#a38a5960] bg-[#0d2b22] p-7 md:p-12">

          <div className="text-center">

            <span className="text-[10px] tracking-[3px] text-[#d4b477]">
              THOUGHTFUL DOES NOT MEAN EXPENSIVE
            </span>

            <h2
              className={`${serif.className} mt-4 text-4xl font-medium md:text-5xl`}
            >
              Shop smart. Give thoughtfully.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#b2c5b9]">
              We have intentionally allowed time
              between the Secret Santa reveal
              and the Christmas celebration,
              so everyone has the opportunity
              to find affordable gifts and
              order them in advance.
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#b2c5b9]">
              Feel free to explore online stores
              such as Temu and SHEIN, or visit
              your favourite local retailers.
              You do not need to spend a fortune
              to make someone smile.
            </p>

          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* TEMU */}

            <a
              href="https://www.temu.com/au"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#a38a5960] bg-[#061d17] p-7 text-center transition-colors hover:border-[#d4b477] hover:bg-[#103126]"
            >

              <span className="text-3xl font-bold tracking-wider text-[#ff8b46]">
                TEMU
              </span>

              <p className="mt-4 text-xs leading-6 text-[#b2c5b9]">
                Explore affordable and creative
                gift ideas.
              </p>

              <span className="mt-5 inline-block text-xs font-medium text-[#d4b477]">
                Explore gifts ↗
              </span>

            </a>

            {/* SHEIN */}

            <a
              href="https://au.shein.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#a38a5960] bg-[#061d17] p-7 text-center transition-colors hover:border-[#d4b477] hover:bg-[#103126]"
            >

              <span className="text-3xl font-bold tracking-wider text-[#f9f4e8]">
                SHEIN
              </span>

              <p className="mt-4 text-xs leading-6 text-[#b2c5b9]">
                Discover accessories, lifestyle
                items and little surprises.
              </p>

              <span className="mt-5 inline-block text-xs font-medium text-[#d4b477]">
                Explore gifts ↗
              </span>

            </a>

          </div>

          {/* DELIVERY REMINDER */}

          <div className="mt-6 rounded-md border border-[#a38a5940] bg-[#103126] p-6">

            <div className="flex items-center gap-3">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                className="h-6 w-6 shrink-0 text-[#d4b477]"
                aria-hidden="true"
              >
                <path d="M3 5h12v12H3zM15 9h4l3 4v4h-7" />
                <circle cx="7" cy="18" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>

              <h3 className="text-sm font-semibold text-[#d4b477]">
                Order early to avoid delays
              </h3>

            </div>

            <p className="mt-4 text-xs leading-7 text-[#b2c5b9]">
              Christmas is a busy period for
              delivery services. Please check
              estimated arrival dates before
              placing an order and aim to have
              your gift ready several days
              before the celebration.
            </p>

            <p className="mt-3 text-xs leading-7 text-[#b2c5b9]">
              If delivery times are uncertain,
              consider purchasing your gift
              from a local store instead.
            </p>

          </div>

        </section>

        {/* SECRET SANTA RULES */}

        <section className="mb-10 rounded-lg border border-[#a38a5960] bg-[#0d2b22] p-7 md:p-12">

          <span className="text-[10px] tracking-[3px] text-[#d4b477]">
            A LITTLE CHRISTMAS ETIQUETTE
          </span>

          <h2
            className={`${serif.className} mt-4 text-4xl font-medium md:text-5xl`}
          >
            The little rules of giving
          </h2>

          <div className="mt-8 divide-y divide-[#a38a5940]">

            {rules.map((rule) => (

              <article
                key={rule.title}
                className="flex gap-4 py-6 first:pt-0 last:pb-0"
              >

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#a38a5960] text-[#d4b477]">
                  ✓
                </div>

                <div>

                  <h3 className="text-sm font-semibold text-[#f9f4e8]">
                    {rule.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#b2c5b9]">
                    {rule.description}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* IMPORTANT WARNING */}

        <section className="mb-10 rounded-lg border border-[#986b55] bg-[#35221f] p-7 md:p-10">

          <div className="flex items-center gap-3">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-7 w-7 shrink-0 text-[#e4c09c]"
              aria-hidden="true"
            >
              <path d="M12 3L2 21h20L12 3zM12 9v5M12 17h.01" />
            </svg>

            <span className="text-[10px] font-semibold tracking-[2px] text-[#e4c09c]">
              IMPORTANT — PLEASE READ
            </span>

          </div>

          <h2
            className={`${serif.className} mt-5 text-4xl font-medium text-[#e8c9b8] md:text-5xl`}
          >
            Someone is thinking of you.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#e8c9b8]">
            Secret Santa is more than just
            exchanging presents. It is about
            taking the time to make another
            person feel appreciated.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#e8c9b8]">
            Once assignments are revealed
            on the 4th of December, someone
            will be spending their time,
            effort and money preparing a
            gift especially for you.
          </p>

          <p className="mt-5 text-sm font-semibold leading-8 text-[#e8c9b8]">
            Please do not withdraw from your
            confirmed RSVP unnecessarily.
            A last-minute cancellation may
            leave another guest without a
            gift and disrupt the arrangements
            made for everyone.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#e8c9b8]">
            We understand that unexpected
            circumstances can arise. If you
            genuinely cannot attend, please
            inform Joylan as soon as possible
            so alternative arrangements
            can be made.
          </p>

          <div className="mt-7 border-t border-[#986b55] pt-6">

            <p
              className={`${serif.className} text-2xl font-medium text-[#e4c09c]`}
            >
              A little commitment goes a long way.
            </p>

          </div>

        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}

        <section className="mb-10 rounded-lg border border-[#a38a5960] bg-[#0d2b22] p-7 md:p-12">

          <span className="text-[10px] tracking-[3px] text-[#d4b477]">
            GOOD TO KNOW
          </span>

          <h2
            className={`${serif.className} mt-4 text-4xl font-medium md:text-5xl`}
          >
            A few little questions
          </h2>

          <div className="mt-8 space-y-4">

            <details className="rounded-md border border-[#a38a5940] bg-[#061d17] p-5">

              <summary className="cursor-pointer text-sm font-medium text-[#d4b477]">
                What if I do not know my recipient?
              </summary>

              <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
                That is absolutely fine!
                You will receive any interests
                they have shared. If you need
                additional guidance, feel free
                to contact Joylan.
              </p>

            </details>

            <details className="rounded-md border border-[#a38a5940] bg-[#061d17] p-5">

              <summary className="cursor-pointer text-sm font-medium text-[#d4b477]">
                Can I spend more than $30?
              </summary>

              <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
                Please stay within the agreed
                $20–$30 budget. This keeps the
                exchange fair and comfortable
                for every participant.
              </p>

            </details>

            <details className="rounded-md border border-[#a38a5940] bg-[#061d17] p-5">

              <summary className="cursor-pointer text-sm font-medium text-[#d4b477]">
                Do I have to buy from Temu or SHEIN?
              </summary>

              <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
                Not at all. These are simply
                affordable shopping suggestions.
                You are welcome to purchase
                your gift from any retailer.
              </p>

            </details>

            <details className="rounded-md border border-[#a38a5940] bg-[#061d17] p-5">

              <summary className="cursor-pointer text-sm font-medium text-[#d4b477]">
                What if my gift delivery is delayed?
              </summary>

              <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
                Please contact Joylan as soon
                as possible. If necessary,
                consider finding an alternative
                gift locally so your recipient
                does not miss out.
              </p>

            </details>

            <details className="rounded-md border border-[#a38a5940] bg-[#061d17] p-5">

              <summary className="cursor-pointer text-sm font-medium text-[#d4b477]">
                When is the gift exchange?
              </summary>

              <p className="mt-4 text-sm leading-7 text-[#b2c5b9]">
                During our Christmas celebration
                on Monday, 21 December 2026,
                at 43 Sleep Road, Para Hills,
                South Australia 5096.
              </p>

            </details>

          </div>

        </section>

        {/* FINAL INVITATION */}

        <section className="rounded-lg border border-[#a38a5980] bg-[#103126] p-8 text-center md:p-14">

          <span className="text-3xl text-[#d4b477]">
            ✦
          </span>

          <h2
            className={`${serif.className} mt-5 text-4xl font-medium md:text-6xl`}
          >
            Ready to spread a little joy?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#b2c5b9]">
            Confirm your attendance, share
            your interests and be part of
            a Christmas celebration filled
            with thoughtful surprises and
            beautiful memories.
          </p>

          <div className="mx-auto mt-8 flex max-w-md flex-col gap-4">

            <Link
              href="/rsvp"
              className="flex items-center justify-between rounded-md bg-[#d4b477] px-6 py-5 text-sm font-semibold text-[#061d17] transition-colors hover:bg-[#e5ca91]"
            >
              <span>Reserve your place</span>
              <span>→</span>
            </Link>

            <Link
              href="/potluck"
              className="flex items-center justify-between rounded-md border border-[#d4b477] px-6 py-5 text-sm font-medium text-[#d4b477] transition-colors hover:bg-[#174434]"
            >
              <span>Cook your meal</span>
              <span>→</span>
            </Link>

          </div>

          <p className="mt-6 text-xs text-[#b2c5b9]">
            RSVP closes 3 December 2026
            at 8:00 PM.
          </p>

        </section>

        {/* CLOSING */}

        <section className="py-14 text-center">

          <div className="mb-6 flex items-center justify-center gap-4 text-[#d4b477]">

            <span className="h-px w-16 bg-[#a38a5960]" />

            ✦

            <span className="h-px w-16 bg-[#a38a5960]" />

          </div>

          <p
            className={`${script.className} text-4xl text-[#d4b477] md:text-5xl`}
          >
            It&apos;s the thought that counts.
          </p>

          <p className="mt-5 text-xs tracking-widest text-[#b2c5b9]">
            WITH LOVE, CHRISTMAS TOGETHER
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
