# DayVault MVP — TODO

## 1. বহুভাষী public landing ও authenticated navigation
- [ ] Landing page-এ তিনটি utility module-এর value proposition, how-it-works, monthly/yearly pricing comparison, FAQ ও language switcher থাকবে।
- [ ] Interface browser/selection language অনুসারে বদলাবে; English fallback থাকবে; Bengali ও English UI সম্পূর্ণ অনূদিত হবে; RTL ভাষা বেছে নিলে `dir="rtl"` হবে; তারিখ ব্যবহারকারীর locale/timezone অনুসারে প্রদর্শিত হবে।
- [ ] Sign In / Sign Up Manus OAuth দিয়ে চালু হবে; অপ্রমাণিত Preview user বা development-only login bypass থাকবে না। Dashboard-এ active QR count, upcoming routines, capsules, storage/plan overview ও navigation থাকবে।

## 2. QR Item Guard এবং privacy-safe finder inbox
- [ ] মালিক item name, category (keys/umbrella/bottle/bag/other), optional safe note/return instruction দিয়ে item তৈরি/সম্পাদনা করতে পারবেন; প্রতিটি item-এর unique URL ও scan-able QR থাকবে।
- [ ] QR single label এবং multi-label sheet print/download করা যাবে। মালিক Lost বা Active/Found status বদলাতে পারবেন; Lost হলে public page-এ মালিকের custom safe message দেখানো যাবে।
- [ ] Public scan page item name ও অনুমোদিত safe instructions দেখাবে এবং finder-এর anonymous message নেবে; মালিকের private phone/email কখনো প্রকাশ করবে না। Finder message owner inbox/dashboard-এ সংরক্ষিত থাকবে; form validation/rate limit থাকবে।
- [ ] Free plan-এ সর্বোচ্চ 3 active QR item; Pro-তে unlimited items, custom notes, alerts/history UI-এর প্রাসঙ্গিক ক্ষমতা।

## 3. Life Routine Vault
- [ ] Starter templates home maintenance/filter, vehicle checks, document/ID/insurance renewal, health checkup ও plant care অন্তর্ভুক্ত করবে; custom routine-ও তৈরি করা যাবে।
- [ ] Routine weekly, monthly, every-X-months, yearly অথবা one-time due date-এ নির্ধারণ করা যাবে; Due Soon, Overdue ও Completed তালিকা থাকবে; এক ক্লিকে সম্পন্ন করে completion history-তে রাখা ও পরের cycle নির্ধারণ করা হবে।
- [ ] Free plan-এ সর্বোচ্চ 3 active routine; Pro-তে unlimited routines/custom templates ও shared/family routine UI থাকবে। UI-তে notifications-এর পছন্দ থাকবে; provider কনফিগার না থাকলে বাস্তব email/SMS/Push delivery সক্রিয় বলা হবে না।

## 4. Family Time Capsule ও ব্যক্তিগত স্মৃতি
- [ ] Authenticated family/account scope-এ ছবি/গল্পের স্মৃতি এবং who/when/where/why metadata যোগ ও timeline-এ দেখা যাবে; private content public feed, ads, likes বা public comments পাবে না।
- [ ] নির্দিষ্ট ভবিষ্যৎ তারিখের capsule তৈরি হবে; unlock date আসার আগে গল্প/ফাইল public finder বা unauthorized server response-এ ফাঁস হবে না; তারিখ পার হলে অনুমোদিত সদস্য দেখতে পারবেন।
- [ ] Free plan-এ 100 MB storage ও সর্বোচ্চ 1 locked capsule সীমা UI-তে দেখানো হবে; Pro comparison-এ 25–100 GB+ configurable storage ও unlimited capsules থাকবে। Free-তে private photo storage কনফিগার/authorized হলে তবেই upload/serving চালু হবে।

## 5. Configurable subscriptions, account/settings, PWA readiness
- [ ] Free plan `$0`; Pro monthly `$4.99`; Pro yearly `$39.99`; yearly savings badge “2 months free” UI-তে থাকবে; dollar prices/periods/limits shared configuration-এর এক জায়গায় পরিবর্তনযোগ্য হবে।
- [ ] Stripe subscription checkout/webhook/customer portal যুক্ত করার উপযোগী boundary থাকবে; Stripe setup/active keys না থাকলে checkout charge বা entitlement-কে success বলে দেখানো হবে না; raw card data অ্যাপ সার্ভারে রাখা হবে না।
- [ ] Account settings-এ email/profile, language, timezone, currency, notification channel preferences ও subscription overview; invoices/payment method থাকলে provider-configured অবস্থাই দেখাবে।
- [ ] Mobile-friendly layout এবং PWA-ready manifest/app metadata থাকবে; publish, email/SMS delivery, real provider OTP ও external social login কেবল প্রয়োজনীয় credentials/setup ও পৃথক go-live পরবর্তী ধাপে চালু হবে।


## 6. Current implementation / acceptance status (2026-12-07)

### Implemented in this MVP
- [x] React/Express/tRPC/Drizzle SaaS application with Manus OAuth as the sign-in provider; persistent application sessions, protected user APIs and admin-only procedures.
- [x] Database-backed QR items, finder inbox, routines and completion history, time-locked private capsules (including private photo objects), profile preferences, activity logs and visitor counters.
- [x] Bengali/English and additional locale dictionaries with RTL direction handling; responsive workspace and public landing page.
- [x] Admin customer search by name/email/phone, account plan/status controls, last login and record counts, recent activity, visitor/subscriber counts, editable prices, optional Stripe Price ID fields, and app name/icon controls.
- [x] Editable Pro price defaults are $4.99 monthly and $39.99 yearly. Landing and billing views read the saved settings; payment checkout intentionally remains disabled.
- [x] PWA install prompt and iOS Safari instructions, standalone manifest, service worker, fallback app icons and admin-managed manifest branding.
- [x] Static files are in Vite's configured `client/public` directory. HTTP checks returned valid JSON for `/manus-routes.json` and `/manifest.webmanifest`, JavaScript for `/sw.js`, an SVG icon, and `200 {"status":"ok"}` for `/api/health`.
- [x] Latest TypeScript check and production client/server build succeeded; scan of application source found no embedded localhost or temporary preview hostnames.

### Still required before production / not represented as live functionality
- [ ] Run an end-to-end interactive test with an authorized Manus account, including admin-only flows, OAuth callback on the final custom domain, installation on real Android/iOS devices, and upload/download against production object storage.
- [ ] Connect and test Stripe checkout, webhook signature verification, subscription lifecycle and customer portal before enabling paid entitlements. Price IDs alone are configuration fields, not a payment integration.
- [ ] Configure domain DNS, HTTPS/SSL, production OAuth callback, storage/database secrets, backup/monitoring and deploy/publish separately.
- [ ] A domain migration cannot rewrite already printed QR URLs. Keep the former domain as an HTTPS redirect/alias to the new domain (or reissue QR labels) if old QR codes must continue to resolve.
- [ ] Email/phone OTP and outbound email/SMS/push notifications remain future provider integrations; the current experience does not claim delivery or OTP is active.
