"use server";

import { revalidatePath } from "next/cache";
import { createReview, updateReviewStatus } from "@/lib/reviews-store";

export interface SubmitReviewState {
  status: "idle" | "success" | "error";
  message?: string;
}

/**
 * Public-facing action behind the testimonial form. New reviews are always
 * created with status "pending" — see lib/reviews-store.ts — so nothing
 * submitted here can ever appear on the site without admin approval.
 */
export async function submitReviewAction(
  _prevState: SubmitReviewState,
  formData: FormData
): Promise<SubmitReviewState> {
  const authorName = String(formData.get("authorName") ?? "").trim();
  const ratingRaw = String(formData.get("rating") ?? "");
  const comment = String(formData.get("comment") ?? "").trim();
  // Honeypot field — real visitors never fill this in, bots usually do.
  const honeypot = String(formData.get("company") ?? "").trim();

  if (honeypot) {
    // Pretend success so bots don't learn anything; just don't write.
    return { status: "success" };
  }

  const rating = Number(ratingRaw);

  if (authorName.length < 2 || authorName.length > 80) {
    return { status: "error", message: "Моля, въведете име между 2 и 80 символа." };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { status: "error", message: "Моля, изберете оценка от 1 до 5 звезди." };
  }
  if (comment.length < 10 || comment.length > 1000) {
    return { status: "error", message: "Отзивът трябва да е между 10 и 1000 символа." };
  }

  const result = await createReview({ authorName, rating, comment });

  if (!result.ok) {
    return { status: "error", message: "Възникна грешка. Опитайте отново след малко." };
  }

  revalidatePath("/admin/reviews");
  return {
    status: "success",
    message: "Благодарим ви! Отзивът ви беше изпратен и ще се появи на сайта след одобрение.",
  };
}

/** Admin-only: approve or reject a pending/rejected review. */
export async function moderateReviewAction(id: string, status: "approved" | "rejected") {
  const result = await updateReviewStatus(id, status);
  if (result.ok) {
    revalidatePath("/admin/reviews");
    revalidatePath("/");
  }
  return result;
}
