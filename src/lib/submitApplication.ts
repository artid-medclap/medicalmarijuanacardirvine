export type ApplicationPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  acceptedTerms: boolean;
  marketingConsent: boolean;
};

export type ApplicationResult =
  | {
      ok: true;
      status: "pending_integration";
      message: string;
    }
  | {
      ok: false;
      message: string;
    };

/**
 * Isolated submission handler.
 * Connect this to a booking or CRM API when the backend is available.
 */
export async function submitApplication(
  payload: ApplicationPayload,
): Promise<ApplicationResult> {
  void payload;

  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    ok: true,
    status: "pending_integration",
    message:
      "Your details are ready. Redirecting you to complete your evaluation scheduling with Heally.",
  };
}
