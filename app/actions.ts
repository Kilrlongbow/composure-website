"use server";

export interface SignupState {
  status: "idle" | "success" | "error";
  message?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter sign-up. Validates only, for now — connect an email provider
 * (e.g. Shopify customer marketing consent or Klaviyo) in Phase 3.
 */
export async function subscribe(_prev: SignupState, formData: FormData): Promise<SignupState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!EMAIL.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (formData.get("consent") !== "on") {
    return { status: "error", message: "Please confirm you would like to hear from us." };
  }
  return { status: "success", message: "You're on the list. First access to every drop — nothing repetitive." };
}
