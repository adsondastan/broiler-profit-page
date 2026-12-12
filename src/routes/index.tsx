import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import ebookCover from "../assets/ebook-cover.jpg.asset.json";
import farmerMan from "../assets/farmer-man.jpg.asset.json";
import farmerWoman from "../assets/farmer-woman.jpg.asset.json";
import poultryFarm from "../assets/poultry-farm.png.asset.json";

export const checkoutUrl = "https://checkout.escalepay.com/2598792";

const lessons = [
  ["🐣", "Choosing your chicks", "How to pick healthy day-old chicks and where to buy them in South Africa."],
  ["🏠", "Building the coop", "A simple, low-cost design using materials you can find locally."],
  ["🌽", "Correct feeding", "How much, when and what to feed at every growth stage."],
  ["💉", "Vaccination", "A complete vaccination schedule to avoid losses."],
  ["🛡️", "Disease prevention", "Warning signs and how to act fast to protect your flock."],
  ["📋", "Daily management", "Cleaning, temperature, ventilation and daily routines."],
  ["💰", "Selling your chickens", "Where, how and at what price to sell in your local market."],
  ["📊", "Costs and profit", "Know exactly how much you earn on every single bird."],
  ["⚠️", "Beginner mistakes", "The costly mistakes new farmers make — and how to avoid them."],
] as const;

const benefits = [
  "Learn from absolute zero, even if you've never kept a chicken",
  "Save money by avoiding costly beginner mistakes",
  "Gain the confidence to start as soon as next month",
  "Raise healthy, well-fed chickens",
  "Sell more and at better prices in your market",
  "Build an extra income that fits into your routine",
  "Start small, with the money you have right now",
  "Learn to calculate the real profit of every batch",
  "Drastically reduce losses from disease",
  "Build your own business that no one can take from you",
];

const included = [
  "Complete PDF manual — Broiler Chicken Farming in South Africa",
  "Instant access after payment, delivered to your email",
  "Read on your phone, computer or tablet",
  "Works offline once downloaded",
  "Ready to print at a local print shop",
  "Free future updates",
];

const testimonials = [
  {
    quote: "I started with only 50 chicks in my backyard and I'm already on my third batch. The manual explains everything simply, like a friend teaching you.",
    initials: "SN",
    name: "Sipho Nkosi",
    city: "Johannesburg",
  },
  {
    quote: "I printed the manual at a local print shop. I take it with me every day at the coop and it's helping me so much. I honestly recommend it.",
    initials: "ND",
    name: "Nomvula Dlamini",
    city: "Durban",
  },
  {
    quote: "I had been unemployed for almost two years. Today I sell chickens to my neighbours and to a local tuck shop. Best investment I've ever made.",
    initials: "TM",
    name: "Thabo Mokoena",
    city: "Pretoria",
  },
  {
    quote: "I was scared of losing birds to disease. After following the vaccination steps I only lost 1 bird in my first batch.",
    initials: "LK",
    name: "Lerato Khumalo",
    city: "Bloemfontein",
  },
  {
    quote: "The cost and profit calculations opened my eyes. Now I know exactly how much I earn per bird before I even buy the chicks.",
    initials: "BZ",
    name: "Bongani Zulu",
    city: "Cape Town",
  },
  {
    quote: "Clear language, no difficult words. My 14-year-old daughter reads it with me on the phone and even she understands the whole process.",
    initials: "PM",
    name: "Palesa Mahlangu",
    city: "Polokwane",
  },
  {
    quote: "I built my coop for far less than I expected. The manual shows how to use local materials. Worth every rand.",
    initials: "SN",
    name: "Sizwe Ndlovu",
    city: "Nelspruit",
  },
  {
    quote: "I got it in my inbox minutes after paying. Started reading the same day and I'm already setting up my first coop.",
    initials: "NM",
    name: "Nolwazi Mbatha",
    city: "East London",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Broiler Chicken Farming in South Africa | Complete Manual" },
      {
        name: "description",
        content:
          "Start raising broiler chickens in South Africa with this clear, step-by-step manual for beginners.",
      },
      { property: "og:title", content: "Broiler Chicken Farming in South Africa | Complete Manual" },
      {
        property: "og:description",
        content:
          "Start raising broiler chickens in South Africa with this clear, step-by-step manual for beginners.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});

function Countdown() {
  const [seconds, setSeconds] = useState(5 * 60 * 60 + 59 * 60 + 57);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");

  return (
    <span className="font-display text-xl font-bold tabular-nums text-brand-ink">
      {hours}:{minutes}:{remainingSeconds}
    </span>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-7 text-copy">
          <span aria-hidden="true" className="font-bold text-brand">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SalesPage() {
  return (
    <main className="font-body text-brand-ink">
      <div className="promo-bar flex min-h-11 items-center justify-center px-4 py-2 text-center text-sm font-semibold">
        <span>🔥 ACTIVE PROMO — Manual for just ZAR 69</span>
        <span className="ml-1 opacity-80">(normal price ZAR 297)</span>
      </div>

      <section className="hero-section md:min-h-[916px]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.12fr_0.88fr] md:gap-10 md:py-20">
          <div>
            <div className="badge-soft mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[0.04em]">
              <span className="h-2 w-2 rounded-full bg-brand-green" aria-hidden="true" />
              Made for South Africans
            </div>
            <h1 className="hero-title mb-7">
              Learn to Raise <span className="text-brand">Broiler Chickens</span> in South Africa — Even If You've Never Kept a Chicken in Your Life.
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-7 text-copy">
              The complete step-by-step in plain English — start from scratch, avoid costly mistakes and generate real income by raising chickens in your own backyard, even with little money.
            </p>
            <a
              href={checkoutUrl}
              className="cta-primary inline-flex min-h-15 items-center justify-center gap-3 rounded-full px-8 py-4 text-base font-bold uppercase"
            >
              I want to start now <span aria-hidden="true">→</span>
            </a>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-copy">
              <span>✅ Instant delivery</span>
              <span>📱 Reads on your phone</span>
              <span>🔒 Secure payment</span>
            </div>
          </div>
          <div className="hero-image mx-auto flex aspect-[1.08] w-full max-w-[28rem] items-center justify-center bg-brand-paper p-6 sm:p-8">
            <img src={ebookCover.url} alt="Broiler Chicken Farming: The Complete Manual — cover" className="h-full w-full object-contain" />
          </div>
        </div>
      </section>

      <section className="section-white px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.08em] text-brand">Made for everyday people</p>
            <h2 className="section-title mb-6">Tired of looking for a job and finding nothing?</h2>
            <p className="mb-5 text-lg leading-8 text-copy">
              The cost of living in South Africa keeps rising. Maize meal, cooking oil, transport — everything is more expensive. Meanwhile, formal jobs get harder to find every year.
            </p>
            <p className="mb-5 text-lg leading-8 text-copy">
              Many people feel the same squeeze at the end of the month. The urge to start something of your own is there — but so is that voice: <em>“what if I lose the little money I have?”</em>
            </p>
            <p className="text-lg leading-8 text-copy">
              The good news is that there is a real, proven and affordable path within your reach: <strong className="text-brand-ink">raising broiler chickens.</strong>
            </p>
          </div>
          <img
            src={poultryFarm.url}
            alt="Broiler chicken farmer inside a coop in South Africa"
            className="story-image aspect-[1.2] w-full object-cover"
          />
        </div>
      </section>

      <section className="section-mint px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="section-title mx-auto mb-5 max-w-3xl">There's demand. There's profit. And there's space for you.</h2>
          <p className="mx-auto mb-12 max-w-4xl text-lg leading-8 text-copy">
            Every single day, millions of South Africans buy chicken — in markets, butcheries, tuck shops, restaurants and from their own neighbours. Demand is constant, in Johannesburg, Durban, Cape Town, Pretoria… everywhere.
          </p>
          <p className="mx-auto mb-12 max-w-3xl text-lg leading-8 text-copy">
            A batch of broilers is ready in about <strong className="text-brand-ink">35 to 45 days.</strong> In just over a month, with the right knowledge, you can see your first return.
          </p>
          <div className="grid gap-8 border-t border-brand-line pt-10 sm:grid-cols-3">
            <div>
              <p className="font-display text-4xl font-extrabold text-brand">35–45</p>
              <p className="mt-2 text-copy">days per batch</p>
            </div>
            <div>
              <p className="font-display text-4xl font-extrabold text-brand">ZAR 69</p>
              <p className="mt-2 text-copy">invested in the manual</p>
            </div>
            <div>
              <p className="font-display text-4xl font-extrabold text-brand">100%</p>
              <p className="mt-2 text-copy">made for South Africa</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-paper px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="section-title mb-4">Everything you'll learn in the Manual</h2>
            <p className="text-lg text-copy">From the first chick to the sale — step by step, no fluff.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map(([icon, title, description]) => (
              <article key={title} className="feature-item rounded-md p-6">
                <span aria-hidden="true" className="mb-4 block text-2xl">{icon}</span>
                <h3 className="feature-title mb-2 text-xl">{title}</h3>
                <p className="leading-7 text-copy">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-white px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <h2 className="section-title mb-8">The benefits of having this Manual in your hands</h2>
            <CheckList items={benefits} />
            <a href={checkoutUrl} className="cta-primary mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 py-4 text-base font-bold uppercase">
              I want these benefits <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="mx-auto flex aspect-[1.08] w-full max-w-[27rem] items-center justify-center bg-brand-mint p-7">
            <img src={ebookCover.url} alt="PDF manual cover" className="h-full w-full object-contain" />
          </div>
        </div>
      </section>

      <section className="section-mint px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="section-title mb-8">What you get today</h2>
            <CheckList items={included} />
            <p className="mt-8 border-l-2 border-brand-green pl-5 text-copy leading-7">
              <strong className="text-brand-ink">📩 How delivery works:</strong> as soon as your payment is confirmed, the PDF manual is automatically sent to the email address you provide at checkout.
            </p>
          </div>
          <div className="flex justify-center">
            <img src={ebookCover.url} alt="Broiler Chicken Farming in South Africa PDF manual" className="max-h-[25rem] w-full max-w-[27rem] object-contain" />
          </div>
        </div>
      </section>

      <section className="section-paper px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="section-title mb-4">Those who started are already seeing results</h2>
            <p className="text-lg text-copy">Real stories from everyday people, across every province.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((testimonial) => (
              <article key={`${testimonial.name}-${testimonial.city}`} className="testimonial-item flex min-h-64 flex-col rounded-md p-5">
                <div className="mb-3 text-sm tracking-widest text-brand" aria-label="5 out of 5 stars">★★★★★</div>
                <p className="mb-6 flex-1 leading-7 text-copy">“{testimonial.quote}”</p>
                <div className="flex items-center gap-3 border-t border-brand-line pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-mint-strong text-sm font-bold text-brand-deep">{testimonial.initials}</span>
                  <div>
                    <p className="font-bold text-brand-ink">{testimonial.name}</p>
                    <p className="text-sm text-copy">{testimonial.city}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-white px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <img src={farmerWoman.url} alt="South African woman reading the Broiler Chicken Farming manual" className="story-image aspect-[1.08] w-full object-cover" />
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.08em] text-brand">Authority</p>
            <h2 className="section-title mb-6">Built for South African reality — not copied off the internet.</h2>
            <p className="mb-5 text-lg leading-8 text-copy">
              This manual was designed from the ground up for people living in South Africa. Every example, every calculation and every recommendation takes into account our climate, the breeds available in local markets, our prices and our eating habits.
            </p>
            <p className="text-lg leading-8 text-copy">
              No confusing technical jargon. The goal is simple: give any ordinary person — unemployed, employed, young or old — the confidence to start their own farming with certainty.
            </p>
          </div>
        </div>
      </section>

      <section className="section-mint px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span aria-hidden="true" className="mb-4 block text-4xl">🛡️</span>
          <h2 className="section-title mb-5">Unconditional 7-day guarantee</h2>
          <p className="mx-auto max-w-3xl text-lg leading-8 text-copy">
            Read the manual at your own pace. Apply what you learn. If within the first <strong className="text-brand-ink">7 days</strong> you feel it's not for you, for any reason at all, just send us an email and we refund 100% of what you paid. No questions, no hassle. The risk is entirely on us.
          </p>
        </div>
      </section>

      <section className="section-white px-5 py-20 sm:px-8 md:py-24">
        <div className="offer-frame mx-auto max-w-3xl rounded-md p-6 sm:p-10">
          <div className="mb-6 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.1em] text-brand">Special offer</p>
            <h2 className="offer-title mb-3 text-3xl sm:text-4xl">Broiler Chicken Farming: The Complete Manual — South Africa</h2>
            <p className="text-copy">PDF ebook — instant email delivery</p>
          </div>
          <div className="mb-6 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1">
            <span className="text-xl text-copy line-through">ZAR 297</span>
            <span className="font-display text-5xl font-extrabold text-brand">ZAR 69</span>
          </div>
          <p className="mb-8 text-center text-sm text-copy">one-time payment · no monthly fees</p>
          <div className="mb-7 flex flex-wrap items-center justify-center gap-3 rounded-md bg-brand-mint px-4 py-4 text-center">
            <span aria-hidden="true">⏳</span>
            <span className="font-semibold text-copy">Offer ends in:</span>
            <Countdown />
          </div>
          <a href={checkoutUrl} className="cta-primary flex min-h-16 w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-center text-base font-bold uppercase">
            Yes, I want the manual now <span aria-hidden="true">→</span>
          </a>
          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-copy">
            <span>🔒 100% secure payment</span>
            <span>💳 Card / EFT</span>
            <span>✉️ Delivered to your email</span>
          </div>
          <p className="mt-6 text-center text-xs text-copy">The promotional price may change without prior notice.</p>
        </div>
      </section>

      <section className="section-mint px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <img src={farmerMan.url} alt="Customer holding the Broiler Chicken Farming manual" className="story-image aspect-[1.08] w-full object-cover" />
          <div>
            <h2 className="section-title mb-6">“Today I see my work bear fruit.”</h2>
            <p className="mb-5 text-lg leading-8 text-copy">
              Thousands of South Africans have already decided to stop waiting and start with what they have. With the right knowledge, a backyard becomes a coop. The coop becomes income. Income becomes freedom.
            </p>
            <p className="mb-8 text-lg font-semibold leading-8 text-brand-ink">The next success story could be yours.</p>
            <a href={checkoutUrl} className="cta-primary inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 py-4 text-base font-bold uppercase">
              Get the manual for ZAR 69 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}