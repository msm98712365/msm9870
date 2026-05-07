# SaaS Billing & Subscription Logic

## Subscription Tiers
1. **Free**: Limited messages, 1 mini-site page, no custom domain.
2. **Basic (₪199/mo)**: Unlimited messages, full mini-site, WhatsApp automated reminders.
3. **Pro (₪399/mo)**: AI smart tagging, eCommerce capabilities, inventory management.
4. **Scale (Custom)**: Multi-clinic support, priority support.

## Billing Workflow
1. **Registration**: Clinic owner signs up and selects a tier.
2. **Payment Processing**: Integrated via Stripe or PayPlus.
3. **Webhook Listener**: Firebase Cloud Function listens for payment success/failure.
4. **Access Control**: Firestore `clinics/{id}/subscriptionStatus` is updated.
5. **Renewal**: Automated monthly billing.

## Handling Failed Payments
1. **Trigger**: Payment provider sends a `payment_failed` webhook.
2. **Action**: 
   - Update `subscriptionStatus` to `past_due`.
   - Send automated WhatsApp alert via Green API to the clinic owner.
   - Grace period: 3 days.
3. **Suspension**: If not paid within 3 days, set status to `suspended` and restrict app access.
