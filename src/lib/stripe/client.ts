import Stripe from "stripe";
import { serverEnv } from "@/lib/stripe/env";

let cached: Stripe | null = null;

export function getStripe(): Stripe | null {
  const key = serverEnv("STRIPE_SECRET_KEY");
  if (!key) return null;
  if (!cached) cached = new Stripe(key);
  return cached;
}
