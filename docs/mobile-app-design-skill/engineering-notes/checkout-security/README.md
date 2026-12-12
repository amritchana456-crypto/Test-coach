# Checkout security: the server decides what to charge

**Scope:** Optional engineering reference, separate from the mobile design skill. Use it when planning or reviewing your own checkout, not for visual design. The supplied clip illustrates incorrect pricing when the backend treats the shopper's screen as a trusted price source. The reusable lesson is the defense, not the demonstration.

## Before launch

1. **Keep prices on the server.** The checkout screen can show a quote and submit the shopper's choices. The backend resolves the chosen products or plans to prices it controls. It validates quantities and discount eligibility and computes the amount and currency, including any taxes and shipping. An amount displayed or supplied by the app is not authority to charge.
2. **Tie payment to one order.** Use the provider's server-side integration to create checkout from the trusted price or total. Record the expected amount and currency, plus the provider's payment or session reference, against the order. If a valid quote changes before payment, show the revised total before the shopper confirms.
3. **Confirm on the backend, then fulfill once.** A success screen is not proof of payment. Verify the provider's event signature and check the provider's payment record against the order for paid status, correct amount and currency. Keep pending payments pending. Make fulfillment safe to repeat so duplicate events don't grant access or ship goods twice.

**Review evidence:** Trace where the price comes from and what transitions the order to Paid. In sandbox tests for your own app, cover a normal payment, an expired discount, payment still pending, a mismatch between the payment record and the order, and a duplicate notification. Verify the recorded amount and whether fulfillment occurred, not just what the success screen says.

**Official references:** [Stripe Checkout Session creation](https://docs.stripe.com/api/checkout/sessions/create), [Stripe fulfillment](https://docs.stripe.com/checkout/fulfillment), and [Stripe webhook signature verification](https://docs.stripe.com/webhooks/signature). These are examples; follow the equivalent documentation for your payment provider. No UI library enforces these rules.
