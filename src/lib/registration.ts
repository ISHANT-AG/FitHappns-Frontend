/**
 * Registration — FRONT-END ONLY (no backend connected).
 *
 * The owner asked for UI/UX and front end only for now. Submitting the form
 * validates it, shows the loading and success states, then opens /thankyou.
 * Nothing is sent over the network and nothing is stored.
 *
 * When a backend is added later, replace `submitRegistration` with a real
 * POST and re-add attribution. The live fithappns.com contract was:
 *   POST /api/signup { name, email (lowercased), phone (10 digits),
 *   countryCode, timezone, route, platform: "web", userAgent, ...utm }.
 */
export const THANK_YOU_PATH = "/thankyou";
const THANK_YOU_ORIGIN_KEY = "fithappns:thankyou-from";

/** Optional single-select (handover PDF, section 08). */
export const GOAL_OPTIONS = [
  "Weight loss",
  "Sustainable fat loss",
  "Health markers",
  "Strength / aesthetics",
] as const;

export type RegistrationValues = {
  name: string;
  email: string;
  phone: string;
  goal: string;
  marketingOptIn: boolean;
};

export type FieldErrors = Partial<Record<"name" | "email" | "phone", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[0-9+() .-]{8,18}$/;

export function validate(values: RegistrationValues): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name (at least 2 characters).";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_RE.test(values.email.trim()))
    errors.email = "Enter an email address like name@example.com.";
  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) errors.phone = "Enter your mobile number.";
  else if (!PHONE_CHARS_RE.test(values.phone.trim()) || digits.length < 10)
    errors.phone = "Enter a valid mobile number, e.g. 98765 43210 or +91 98765 43210.";
  return errors;
}

/** Same rules as the live site: last 10 digits are the number; default +91. */
export function parsePhone(raw: string) {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+") && digits.length > 10) {
    const phone = digits.slice(-10);
    const cc = digits.slice(0, -10);
    return { phone, countryCode: cc ? `+${cc}` : "+91" };
  }
  if (digits.startsWith("91") && digits.length === 12) {
    return { phone: digits.slice(2), countryCode: "+91" };
  }
  return { phone: digits, countryCode: "+91" };
}

export type SubmitResult = { ok: true } | { ok: false; message: string };

/** Simulated submission for the front-end preview. No network request is made. */
export async function submitRegistration(values: RegistrationValues): Promise<SubmitResult> {
  void values;
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { ok: true };
}

/** Remembers where the visitor registered from; the caller then navigates with the router. */
export function rememberRegistrationOrigin() {
  try {
    sessionStorage.setItem(
      THANK_YOU_ORIGIN_KEY,
      `${window.location.pathname || "/"}${window.location.search}`,
    );
  } catch {
    /* ignore */
  }
}
