import Link from "next/link";

import { HalkaRing } from "@/components/halka-ring";

const STEPS = [
  {
    title: "Start the circle",
    body: "Add each member's Stellar address, the amount everyone pays, and how long a round lasts. The order of the list is the payout order.",
  },
  {
    title: "Everyone pays in",
    body: "Each member deposits once per round from their own wallet. The contract refuses a second deposit, or one from someone outside the circle.",
  },
  {
    title: "The pot goes out",
    body: "Once every member has paid, anyone can trigger the payout and the whole pot goes to that round's member. Then the next round begins.",
  },
];

const GUARANTEES = [
  {
    title: "No one holds the pot",
    body: "Deposits stay in the contract until the round is complete, not in the organiser's account.",
  },
  {
    title: "No early payouts",
    body: "The pot can't be paid out until every member has contributed for that round.",
  },
  {
    title: "Your money back if a round stalls",
    body: "If the round deadline passes before everyone pays, members who already deposited can reclaim their contribution.",
  },
  {
    title: "Your keys stay in your wallet",
    body: "Halka never sees or stores a private key. You approve every transaction in your own wallet.",
  },
];

const FAQ = [
  {
    q: "Is this real money?",
    a: "No. Halka runs on the Stellar testnet, where XLM and USDC have no value. It's for trying the idea out with friends.",
  },
  {
    q: "What happens if someone doesn't pay?",
    a: "Every round has a deadline. If it passes before all members have paid, the payout can't happen, and anyone who deposited that round can take their contribution back.",
  },
  {
    q: "Who decides the payout order?",
    a: "Whoever creates the circle, by the order of the member list. It's fixed when the circle is created and every member sees it before joining.",
  },
  {
    q: "What do I need to get started?",
    a: "A Stellar wallet set to Testnet: Freighter or Hana as a browser extension, or Albedo, which works in the browser without installing anything. Fund the account with testnet XLM from Friendbot.",
  },
];

export default function Home() {
  return (
    <main className="font-sans">
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pt-16 pb-20 md:grid-cols-[1.1fr_1fr] md:pt-24">
        <div>
          <h1 className="text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Your altın günü, kept by a contract instead of a person.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Halka runs a rotating savings circle on Stellar. Everyone puts in the same amount each
            round, and the whole pot goes to the next person in line. No one holds the money in
            between.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/create"
              className="rounded-full bg-gradient-to-r from-turquoise to-nazar-blue px-6 py-3 font-medium text-white shadow-sm transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nazar-blue"
            >
              Create a circle
            </Link>
            <a
              href="#demo"
              className="rounded-full px-2 py-3 font-medium text-turquoise-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nazar-blue dark:text-turquoise"
            >
              Watch the demo
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">Runs on Stellar testnet. No real money is involved.</p>
        </div>
        <HalkaRing className="mx-auto w-full max-w-sm" />
      </section>

      <section className="border-y border-card-border bg-card">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">How a round works</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold text-lg font-bold text-terracotta">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What the contract makes sure of</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {GUARANTEES.map((item) => (
            <div key={item.title} className="border-l-4 border-turquoise pl-5">
              <dt className="text-lg font-semibold">{item.title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-2xl leading-relaxed text-muted">
          Works with <strong className="text-foreground">Freighter</strong>,{" "}
          <strong className="text-foreground">Albedo</strong> and{" "}
          <strong className="text-foreground">Hana</strong>. Set your wallet to Testnet before you
          connect.
        </p>
      </section>

      <section id="demo" className="scroll-mt-8 border-y border-card-border bg-card">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">See a full circle</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            Three members create a circle, join, pay in and receive the pot, each from their own
            wallet on testnet.
          </p>
          <video
            className="mt-8 w-full rounded-xl border border-card-border"
            controls
            preload="none"
            poster="/media/halka-demo-poster.jpg"
          >
            <source src="/media/halka-demo.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Questions</h2>
        <div className="mt-8 divide-y divide-card-border border-y border-card-border">
          {FAQ.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nazar-blue">
                {item.q}
                <span aria-hidden="true" className="text-2xl text-terracotta transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/create"
            className="inline-block rounded-full bg-gradient-to-r from-turquoise to-nazar-blue px-6 py-3 font-medium text-white shadow-sm transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nazar-blue"
          >
            Create a circle
          </Link>
        </div>
      </section>
    </main>
  );
}
