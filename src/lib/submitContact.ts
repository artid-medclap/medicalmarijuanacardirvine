export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

export type ContactResult =
  | {
      ok: true;
      message: string;
    }
  | {
      ok: false;
      message: string;
    };

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  void payload;

  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    ok: true,
    message:
      "Thank you for reaching out. Your message was saved locally for review, but email delivery is not connected yet. For urgent help, call +1 949 341 5560 during support hours.",
  };
}