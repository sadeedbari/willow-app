"use server";

import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { friendlyErrorMessage } from "@/utils/friendly-error";
import { sendNewPracticeSignupEmail } from "@/utils/admin-notification-email";
import { sendWelcomeEmail } from "@/utils/welcome-email";

export async function createPractice(formData: FormData) {
  const practiceName = formData.get("practiceName") as string;
  const ownerFullName = formData.get("ownerFullName") as string;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: portalClientId } = await supabase.rpc("my_client_id");
  if (portalClientId) {
    redirect("/portal");
  }

  const { error } = await supabase.rpc("create_practice_with_owner", {
    practice_name: practiceName,
    owner_full_name: ownerFullName,
  });

  if (error) {
    redirect(`/onboarding?error=${encodeURIComponent(friendlyErrorMessage(error))}`);
  }

  if (user.email) {
    const ownerEmail = user.email;

    // The trial end date as the database actually set it, so a promo code
    // that lengthened the trial shows up correctly in the welcome email.
    const { data: practice } = await supabase
      .from("practices")
      .select("trial_ends_at")
      .limit(1)
      .maybeSingle();
    const trialEndsAt = practice?.trial_ends_at ?? null;

    await sendNewPracticeSignupEmail({
      practiceName,
      ownerFullName,
      ownerEmail,
    });

    // The founder's welcome to the new owner. after() sends it right after the
    // redirect response, so onboarding doesn't wait on it; best-effort, like the
    // notice above. This action only gets here once per account (the RPC above
    // refuses a second practice), so there is no repeat-send to guard against.
    after(async () => {
      await sendWelcomeEmail({ ownerEmail, ownerFullName, practiceName, trialEndsAt });
    });
  }

  redirect("/dashboard");
}
