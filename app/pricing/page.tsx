"use client";

import { useState } from "react";

type BillingPeriod = "monthly" | "yearly";

export default function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>("yearly");

  const isMonthly = billing === "monthly";
  const basicPrice = isMonthly ? 59 : 49;
  const proPrice = isMonthly ? 179 : 149;

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-20 pt-24">
        {/* Badge */}
        <div className="rounded-full bg-neutral-100 px-4 py-1 text-xs font-medium tracking-[0.2em] text-gray-500 uppercase">
          Pricing
        </div>

        {/* Heading */}
        <div className="mt-6 text-center">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Choose a plan
            <br />
            that fits your needs
          </h1>
          <p className="mt-3 max-w-xl text-sm text-gray-500 sm:text-base">
            Most teams save 10× their subscription cost in the first 90 days.
          </p>
        </div>

        {/* Toggle */}
        <div className="mt-8 inline-flex items-center rounded-full bg-neutral-100 p-1 text-sm">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`rounded-full px-4 py-1 ${
              isMonthly ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
            }`}
            aria-pressed={isMonthly}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1 ${
              !isMonthly ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
            }`}
            aria-pressed={!isMonthly}
          >
            Yearly
            {!isMonthly && (
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">
                -20%
              </span>
            )}
          </button>
        </div>

        {/* Cards */}
        <div className="mt-16 grid w-full gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)]">
          {/* Basic */}
          <article className="flex flex-col rounded-3xl bg-neutral-50 p-8 shadow-sm">
            <header className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-900">Basic</h2>
              <p className="text-sm text-gray-500">
                For small teams getting their first clear view of SaaS spend.
              </p>
            </header>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight text-gray-900">
                ${basicPrice}
              </span>
              <span className="text-sm text-gray-500">
                / {isMonthly ? "Month" : "Year"}
              </span>
            </div>

            <button
              type="button"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-gray-200 transition hover:bg-gray-50"
            >
              Start 14 days free trial
            </button>

            <div className="mt-8 h-px w-full bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100" />

            <p className="mt-5 text-xs font-medium tracking-[0.18em] text-gray-500 uppercase">
              Basic plan includes:
            </p>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-emerald-600">
                  ✓
                </span>
                <span>
                  Up to <span className="font-medium text-gray-900">3 users</span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-emerald-600">
                  ✓
                </span>
                <span>
                  Renewal alerts <span className="font-medium text-gray-900">(7-day notice)</span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-emerald-600">
                  ✓
                </span>
                <span>Inactive license detection</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-emerald-600">
                  ✓
                </span>
                <span>Track up to 30 SaaS subscriptions</span>
              </li>
            </ul>
          </article>

          {/* Pro */}
          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 via-emerald-500 to-emerald-700 p-[1px] shadow-lg">
            <div className="flex h-full flex-col rounded-[22px] bg-gradient-to-b from-emerald-700 via-emerald-600 to-emerald-700 p-8 text-white">
              <header className="space-y-2">
                <h2 className="text-lg font-semibold text-white">Pro</h2>
                <p className="text-sm text-emerald-100">
                  For growing teams who need full visibility and proactive cost control.
                </p>
              </header>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight text-white">
                ${proPrice}
                </span>
              <span className="text-sm text-emerald-100">
                / {isMonthly ? "Month" : "Year"}
              </span>
              </div>

              <button
                type="button"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-medium text-gray-900 shadow-sm transition hover:bg-emerald-50"
              >
                Start 14 days free trial
              </button>

              <div className="mt-8 h-px w-full bg-gradient-to-r from-emerald-500/30 via-white/40 to-emerald-500/30" />

              <p className="mt-5 text-xs font-medium tracking-[0.18em] text-emerald-100 uppercase">
                Everything in Basic, plus:
              </p>

              <ul className="mt-4 space-y-3 text-sm text-emerald-50">
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-400/20 text-[10px] text-white">
                    ✓
                  </span>
                  <span className="font-medium text-white">Unlimited users</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-400/20 text-[10px] text-white">
                    ✓
                  </span>
                  <span>Duplicate & overlap detection</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-400/20 text-[10px] text-white">
                    ✓
                  </span>
                  <span>Smart alternative suggestions with savings estimates</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-400/20 text-[10px] text-white">
                    ✓
                  </span>
                  <span>Renewal alerts (30-day + 7-day notice)</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-400/20 text-[10px] text-white">
                    ✓
                  </span>
                  <span>Per-department spend breakdown</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-400/20 text-[10px] text-white">
                    ✓
                  </span>
                  <span>Priority support</span>
                </li>
              </ul>
            </div>
          </article>
        </div>

        {/* Enterprise */}
        <section className="mt-10 grid w-full gap-6 rounded-3xl bg-neutral-50 p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)] md:p-8">
          <div className="flex flex-col justify-center gap-3">
            <h2 className="text-base font-semibold text-gray-900">Enterprise</h2>
            <p className="text-sm text-gray-500">
              Customised to suit your needs.
            </p>
            <button
              type="button"
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-black"
            >
              Contact sales
            </button>
          </div>
          <ul className="grid gap-3 text-sm text-gray-600 sm:grid-cols-2">
            <li className="flex gap-3">
              <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-emerald-600">
                ✓
              </span>
              <span>Multi-entity &amp; multi-currency support</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-emerald-600">
                ✓
              </span>
              <span>Audit logs &amp; compliance reporting</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-emerald-600">
                ✓
              </span>
              <span>Unlimited connected payment sources</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-emerald-600">
                ✓
              </span>
              <span>Unlimited</span>
            </li>
          </ul>
        </section>
      </section>
    </main>
  );
}

