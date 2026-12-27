export interface ContactFormPayloadInput {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  services: string[];
  projectDescription: string;
  budget: string;
  timeline: string;
  referralSource: string;
  website?: string;
}

export interface LeadApiPayload {
  full_name: string;
  email: string;
  phone: string;
  company?: string;
  service_interest: string;
  budget: string;
  timeline: string;
  referral_source: string;
  message: string;
  website: string;
}

export interface LeadCreateSuccess {
  id: string;
  status: string;
  created_at: string;
}

export type SubmitLeadResult =
  | { ok: true; data: LeadCreateSuccess }
  | {
      ok: false;
      kind: "config" | "validation" | "rate_limit" | "server" | "network";
      title: string;
      message: string;
      statusCode?: number;
      retryAfterSeconds?: number;
    };

/**
 * Normalize the API base URL and build the POST /api/v1/leads endpoint URL.
 * Throws if NEXT_PUBLIC_API_BASE_URL is missing or blank.
 */
export function buildLeadsEndpoint(
  baseUrl: string | undefined = process.env.NEXT_PUBLIC_API_BASE_URL,
): string {
  const cleaned = (baseUrl ?? "").trim().replace(/\/+$/, "");
  if (!cleaned) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured.");
  }
  return `${cleaned}/api/v1/leads`;
}

/**
 * Map CloverScale ContactForm values to the FastAPI LeadCreateRequest schema.
 */
export function mapContactFormToLeadPayload(
  input: ContactFormPayloadInput,
): LeadApiPayload {
  const trimmedCompany = input.company?.trim();
  const payload: LeadApiPayload = {
    full_name: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    service_interest: input.services
      .map((s) => s.trim())
      .filter(Boolean)
      .join(", "),
    budget: input.budget.trim(),
    timeline: input.timeline.trim(),
    referral_source: input.referralSource.trim(),
    message: input.projectDescription.trim(),
    website: (input.website ?? "").trim(),
  };

  if (trimmedCompany) {
    payload.company = trimmedCompany;
  }

  return payload;
}

function parseRetryAfterSeconds(headerValue: string | null): number | undefined {
  if (!headerValue) return undefined;
  const parsed = Number.parseInt(headerValue.trim(), 10);
  if (!Number.isFinite(parsed) || parsed <= 0) return undefined;
  return parsed;
}

function formatRetryGuidance(retryAfterSeconds: number | undefined): string {
  if (!retryAfterSeconds) {
    return "Please wait a few minutes before trying again.";
  }
  if (retryAfterSeconds < 60) {
    const unit = retryAfterSeconds === 1 ? "second" : "seconds";
    return `Please wait about ${retryAfterSeconds} ${unit} before trying again.`;
  }
  const minutes = Math.ceil(retryAfterSeconds / 60);
  const unit = minutes === 1 ? "minute" : "minutes";
  return `Please wait about ${minutes} ${unit} before trying again.`;
}

/**
 * Submit a validated enquiry payload directly to the FastAPI lead endpoint.
 * Never sends credentials/cookies and never auto-retries failed submissions.
 */
export async function submitLead(
  input: ContactFormPayloadInput,
  options?: {
    baseUrl?: string;
    fetchImpl?: typeof fetch;
  },
): Promise<SubmitLeadResult> {
  let endpoint: string;
  try {
    endpoint = buildLeadsEndpoint(options?.baseUrl);
  } catch {
    return {
      ok: false,
      kind: "config",
      title: "Submission service is not configured.",
      message:
        "Please reach out via our direct contact details while online enquiries are being configured.",
    };
  }

  const fetchFn = options?.fetchImpl ?? fetch;
  const payload = mapContactFormToLeadPayload(input);

  let response: Response;
  try {
    response = await fetchFn(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "omit",
      body: JSON.stringify(payload),
    });
  } catch {
    return {
      ok: false,
      kind: "network",
      title: "Unable to connect right now.",
      message:
        "Please check your internet connection and try again, or reach out via email.",
    };
  }

  if (response.status === 201) {
    try {
      const data = (await response.json()) as LeadCreateSuccess;
      return { ok: true, data };
    } catch {
      return {
        ok: true,
        data: { id: "", status: "new", created_at: "" },
      };
    }
  }

  if (response.status === 422) {
    return {
      ok: false,
      kind: "validation",
      statusCode: 422,
      title: "Please review your enquiry details.",
      message:
        "Some fields could not be validated. Please check your name, email, phone number, and message and try again.",
    };
  }

  if (response.status === 429) {
    const retryAfterSeconds = parseRetryAfterSeconds(
      response.headers.get("Retry-After"),
    );
    return {
      ok: false,
      kind: "rate_limit",
      statusCode: 429,
      retryAfterSeconds,
      title: "Too many submission attempts.",
      message: formatRetryGuidance(retryAfterSeconds),
    };
  }

  return {
    ok: false,
    kind: "server",
    statusCode: response.status,
    title: "We could not send your enquiry right now.",
    message:
      "Something went wrong on our side. Please try again later or email us directly.",
  };
}
