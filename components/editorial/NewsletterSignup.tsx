"use client";

import { useActionState } from "react";
import { subscribe, type SignupState } from "@/app/actions";

export function NewsletterSignup({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [state, action, pending] = useActionState<SignupState, FormData>(subscribe, { status: "idle" });
  const dark = tone === "dark";

  if (state.status === "success") {
    return (
      <p role="status" className={`text-lg ${dark ? "text-bone" : "text-ink"}`}>
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="w-full max-w-lg" noValidate>
      <div className={`flex border-b ${dark ? "border-bone/40" : "border-ink/40"}`}>
        <label htmlFor={`email-${tone}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${tone}`}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Email address"
          aria-invalid={state.status === "error"}
          aria-describedby={state.status === "error" ? `signup-error-${tone}` : undefined}
          className={`min-w-0 flex-1 bg-transparent py-4 text-base outline-none ${
            dark ? "placeholder:text-bone/50" : "placeholder:text-stone-dark"
          }`}
        />
        <button type="submit" disabled={pending} className="eyebrow shrink-0 pl-4 disabled:opacity-50">
          {pending ? "Joining…" : "Join"}
        </button>
      </div>
      <label className={`mt-4 flex items-start gap-3 text-xs ${dark ? "text-bone/70" : "text-stone-dark"}`}>
        <input type="checkbox" name="consent" className="mt-0.5 accent-accent" />
        <span>I would like to receive first access to drops and occasional updates. Unsubscribe at any time.</span>
      </label>
      {state.status === "error" && (
        <p id={`signup-error-${tone}`} role="alert" className={`mt-3 text-sm ${dark ? "text-bone" : "text-accent"}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}
