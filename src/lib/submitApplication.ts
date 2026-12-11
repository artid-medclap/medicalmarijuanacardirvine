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
      "Your details were validated, but online form delivery is not connected yet. Please call +1 949 341 5560 to finish your evaluation request.",
  };
}
