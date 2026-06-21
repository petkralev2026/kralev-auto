"use server";

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message?: string;
}

/**
 * TODO: wire this up to a real email provider (e.g. Resend, Postmark) or
 * insert into a Supabase `contact_messages` table for a dashboard view —
 * whichever your brother prefers to monitor day to day. For now it
 * validates input and logs server-side so the form is fully functional to
 * demo end to end.
 */
export async function submitContactAction(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const honeypot = String(formData.get("website") ?? "").trim();

  if (honeypot) return { status: "success" };

  if (name.length < 2) {
    return { status: "error", message: "Моля, въведете името си." };
  }
  if (phone.length < 6) {
    return { status: "error", message: "Моля, въведете валиден телефон." };
  }
  if (message.length < 5) {
    return { status: "error", message: "Моля, добавете кратко съобщение." };
  }

  console.info("[contact] New inquiry:", { name, phone, message });

  return {
    status: "success",
    message: "Получихме съобщението ви и ще се свържем с вас възможно най-скоро.",
  };
}
