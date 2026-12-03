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

/**
 * Short form (Workshop Outcome-First brief, p.7): name, email OR mobile,
 * session choice and consent. No goal or health questions are asked.
 */
export type RegistrationValues = {
  name: string;
  email: string;
  phone: string;
  /** Session id, or NEXT_SESSION when no date is confirmed yet. */
  session: string;
  consent: boolean;
};

export const NEXT_SESSION = "next-available";

export type FieldName = "name" | "contact" | "email" | "phone" | "session" | "consent";
export type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[0-9+() .-]{8,18}$/;

export function validate(values: RegistrationValues): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name (at least 2 characters).";
  const email = values.email.trim();
  const phone = values.phone.trim();
  if (!email && !phone) errors.contact = "Enter an email address or a mobile number so we can send your joining details.";
  if (email && !EMAIL_RE.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (phone && (!PHONE_CHARS_RE.test(phone) || phone.replace(/\D/g, "").length < 10))
    errors.phone = "Enter a valid mobile number, e.g. 98765 43210 or +91 98765 43210.";
  if (!values.session) errors.session = "Choose a session.";
  if (!values.consent) errors.consent = "Please agree so we can send your confirmation, joining link and reminders.";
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
