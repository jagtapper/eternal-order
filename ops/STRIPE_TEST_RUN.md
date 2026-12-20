# Stripe test run

`/protocol` is a Next.js App Router site on Netlify. Checkout fulfillment uses App Router routes, which Netlify serves at the same paths. No extra `netlify.toml` redirect is required.

- `GET /api/stripe/claim?session_id=cs_...`
- `GET /api/stripe/download?token=...`
- `POST /api/stripe/webhook`

The Codex ZIP is not in git. A valid download token returns `302` to a short-lived S3/R2 URL when `CODEX_S3_BUCKET` and credentials are set, otherwise to `CODEX_DOWNLOAD_URL`.

## Environment variables

Server secrets, never `NEXT_PUBLIC_`:

| Name | Required | Role |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | yes | Stripe API |
| `STRIPE_WEBHOOK_SECRET` | yes | Webhook signature |
| `DOWNLOAD_SIGNING_SECRET` | yes | HMAC for 7-day download tokens |
| `PUBLIC_SITE_URL` | yes | `https://eternalorder.org` in production |
| `CODEX_DOWNLOAD_URL` | yes, unless S3/R2 is configured | Object URL for the ZIP |
| `CODEX_S3_BUCKET` | optional | Enables a presigned Codex redirect and private print files |
| `CODEX_S3_KEY` | optional | Defaults to `satya-longevity-codex-v1.zip` |
| `CODEX_S3_REGION` | optional | Or `AWS_REGION`. R2 commonly uses `auto` |
| `CODEX_S3_ENDPOINT` | optional | R2 or other S3-compatible endpoint |
| `AWS_ACCESS_KEY_ID` | optional | Or `CODEX_S3_ACCESS_KEY_ID` |
| `AWS_SECRET_ACCESS_KEY` | optional | Or `CODEX_S3_SECRET_ACCESS_KEY` |
| `CODEX_S3_ACCESS_KEY_ID` | optional | R2 access key, if not using the AWS names |
| `CODEX_S3_SECRET_ACCESS_KEY` | optional | R2 secret, if not using the AWS names |
| `GELATO_API_KEY` | optional | Skips Gelato orders when unset |
| `RESEND_API_KEY` | optional | Skips receipt email when unset |
| `RESEND_FROM_EMAIL` | optional | Defaults to `Eternal Order <codex@eternalorder.org>` |

Public checkout links, read by `/protocol`:

| Name | Role |
| --- | --- |
| `NEXT_PUBLIC_STRIPE_CODEX_URL` | Codex Payment Link |
| `NEXT_PUBLIC_POD_SRIYANTRA_URL` | Sri Yantra Payment Link |
| `NEXT_PUBLIC_POD_YUGAWHEEL_URL` | Maha-Yuga Wheel Payment Link |
| `NEXT_PUBLIC_CODEX_PRICE_USD` | Optional display price, default `27` |

Provisioner-only, not read by the site:

- `GELATO_SRI_YANTRA_UID`
- `GELATO_YUGA_WHEEL_UID`
- `SRI_YANTRA_PRINT_KEY` — private R2 object, for example `pod-prints/sri-yantra-16x20.png`
- `YUGA_WHEEL_PRINT_KEY` — private R2 object, for example `pod-prints/maha-yuga-wheel-16x20.png`
- `SRI_YANTRA_PRINT_URL` — public fallback when a print key is unset
- `YUGA_WHEEL_PRINT_URL` — public fallback when a print key is unset

Gelato fulfillment reads Stripe metadata in this order: `print_asset_key`, then `print_asset_url`. A key is turned into a 24-hour presigned GET against `CODEX_S3_BUCKET`, so the full-resolution PNG can stay private. Codex downloads still use a 300-second presigned URL. If the key cannot be signed, the webhook falls back to `print_asset_url`. If neither resolves, the order fails.

Webhook retries are remembered in Netlify Blobs (`stripe-webhook-events`). If Blobs is unavailable, the function falls back to an in-memory set for that instance only.

## Local recipe

```bash
# Terminal 1
npm run dev

# Terminal 2
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Put the printed `whsec_...` in `.env.local` as `STRIPE_WEBHOOK_SECRET`, with `STRIPE_SECRET_KEY`, `DOWNLOAD_SIGNING_SECRET`, and `PUBLIC_SITE_URL=http://localhost:3000`.

```bash
stripe trigger checkout.session.completed
```

A triggered session proves signature verification. It usually is not `paid` and has no `fulfillment_type`, so it will not mint a download. For the claim path, complete a test Payment Link checkout whose metadata includes `fulfillment_type=digital_codex`, then open:

```text
http://localhost:3000/protocol?claim_session=cs_test_...
```

`GET /api/stripe/claim?session_id=cs_test_...` should return `downloadUrl`. Opening that URL should `302` when `CODEX_DOWNLOAD_URL` is set, `401` for a bad token, and `410` after the token expires.

Provision the catalog only when you intend to talk to Stripe:

```bash
node scripts/provision-stripe-catalog.mjs
```

That writes the three `buy.stripe.com` URLs into gitignored `.env.local`.
