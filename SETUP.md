# Setup Guide — Getting Notifications Live

Payments are on hold for now — the site currently just collects the design
and order details and notifies you by email and text. Here's what's left to
get that working.

## 1. Resend (sends you an email the instant someone submits a design or a question)

1. Create a free account at resend.com.
2. Add and verify a domain you own (Resend → Domains). This is required — you
   can't send from a domain you don't control. If you don't have a domain yet,
   you can buy one cheaply (Namecheap, Google Domains successor, etc.).
3. Create an API key (Resend → API Keys) → set as `RESEND_API_KEY`.
4. Set `RESEND_FROM` to an address on that verified domain, e.g. `orders@yourdomain.com`.
5. Set `OWNER_EMAIL` to the inbox where YOU want to receive these notifications.

## 2. Twilio (texts you the instant someone submits a design or a question)

1. Create an account at twilio.com (has a free trial with credit).
2. Buy/claim a phone number capable of sending SMS.
3. From the Twilio Console dashboard, copy your **Account SID** and **Auth Token** →
   set as `TWILIO_ACCOUNT_SID` and `TWILIO_AUTH_TOKEN`.
4. Set `TWILIO_FROM_NUMBER` to the Twilio number you claimed (format: `+15551234567`).
5. Set `OWNER_PHONE` to your own cell number, same format.

## 3. Add the environment variables

**Locally** (for testing on your machine): copy `.env.example` to `.env.local`
and fill in the values.

**On Vercel** (for the live site): go to your project → Settings → Environment
Variables, and add each one there, then redeploy.

## 4. Test it

Submit a test design on the live site and confirm you get both the email
(with the design attached) and the text message.

## When you're ready to add payments back

The order form already collects everything you need (name, email, phone,
size, description, design file) — adding Stripe Checkout back in later is a
small, self-contained change and won't require touching the rest of the site.
Just let me know when you want that turned back on.
