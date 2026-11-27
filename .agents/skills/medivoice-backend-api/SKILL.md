---
name: medivoice-backend-api
description: Architectural standards, endpoint conventions, and uniform error handling rules for MediVoice Next.js App Router API routes, services, and webhooks. Use whenever creating, modifying, or refactoring backend routes.
metadata:
  version: "1.0.0"
  author: "MediVoice Engineering"
  date: "November 2026"
---

# MediVoice Backend API & Error Handling Standards

This skill documents and enforces the backend API architecture, endpoint conventions, and error-handling standards across the MediVoice codebase.

---

## 1. Core Philosophy

1. **Zero Ad-Hoc Catch Blocks**:
   - Never return manual error responses like `NextResponse.json({ error }, { status })` inside endpoint `catch` blocks.
   - Every single Next.js App Router route handler must end its `catch` block with:
     ```typescript
     catch (error: unknown) {
       return handleApiError(error);
     }
     ```

2. **Single Response Contract**:
   - **Success**: Always `{ success: true, ...data }`
   - **Error**: Handled by `handleApiError`, returning uniform JSON:
     ```typescript
     {
       success: false,
       error: string,       // Human-readable message safe for client display
       code: string,        // Machine-readable enum code (e.g. 'RECORD_NOT_FOUND', 'VALIDATION_ERROR')
       details?: unknown[]  // Field-level validation issues (for ZodError)
     }
     ```

3. **Throw `AppError` for Domain & Business Logic**:
   - Instead of manually formatting 400, 401, 403, 404, or 409 responses, throw `new AppError(message, statusCode, code)`.
   - `handleApiError` will automatically extract the status code, message, and error code.

---

## 2. Multi-Tier Error Translation Hierarchy

`handleApiError` (`@/lib/errors/handle-api-errors`) inspects incoming errors in this exact order:

| Error Type | Trigger | Resulting Status & Code |
| :--- | :--- | :--- |
| **`AppError`** | Thrown domain errors (`new AppError(...)`) | Uses provided `statusCode` and `code` |
| **`ZodError`** | `schema.parse(body)` validation failure | `400 VALIDATION_ERROR` with field details |
| **`PrismaClientKnownRequestError`** | Database constraint violations | `409 DUPLICATE_RECORD` (P2002)<br>`409 RELATION_CONFLICT` (P2003/P2014)<br>`404 RECORD_NOT_FOUND` (P2025)<br>`409 TRANSACTION_CONFLICT` (P2034) |
| **`SyntaxError`** | Malformed / unparseable JSON body | `400 INVALID_JSON` |
| **`StripeError`** | Stripe API or webhook errors | `400 INVALID_WEBHOOK_SIGNATURE`<br>`402 PAYMENT_FAILED`<br>`503 PAYMENT_SERVICE_BUSY`<br>`503 PAYMENT_SERVICE_UNAVAILABLE`<br>`502 PAYMENT_SERVICE_ERROR` |
| **Unhandled `Error`** | Unexpected exceptions, null references | Logs error to console, returns `500 INTERNAL_SERVER_ERROR` with safe message |

---

## 3. Standard Route Handler Pattern

Every API endpoint must adhere to this concise 4-step structure:

```typescript
import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { AppError } from '@/lib/errors/app-errors';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { myRequestSchema } from '@/lib/validations';

export async function POST(req: Request) {
  try {
    // 1. Authentication & Authorization
    const { clinic, user } = await getClinicAdmin();

    // 2. Input Validation (Zod)
    const body = await req.json();
    const data = myRequestSchema.parse(body);

    // 3. Business Logic / Database Operations
    const result = await someService({ clinicId: clinic.id, ...data });

    // 4. Return Uniform Success
    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
```

---

## 4. Webhook Endpoint Standards

Stripe and third-party webhooks must strictly follow these rules:

1. **Read Raw Body First**:
   - Webhook signatures are computed over the raw payload. Always read `await req.text()`. Never call `req.json()` before signature verification.

2. **Verify Signature with SDK**:
   - Use `stripe.webhooks.constructEvent(body, signature, secret)`.
   - Missing headers or secrets throw `AppError`:
     ```typescript
     if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
       throw new AppError('Missing webhook signature or secret.', 400, 'INVALID_WEBHOOK_SIGNATURE');
     }
     ```
   - Any signature mismatch naturally throws `StripeSignatureVerificationError`, which `handleApiError` catches and converts to `400 INVALID_WEBHOOK_SIGNATURE`.

3. **Idempotent Operations**:
   - Webhook events can be delivered multiple times. Always use `upsert` or unique transaction identifiers (`stripeSubscriptionId`, `stripeEventId`).

4. **Return Standard Confirmation**:
   - Return `NextResponse.json({ success: true, received: true });` so Stripe recognizes delivery.

5. **Universal Catch Block**:
   - Never silence or swallow errors; catch and delegate to `handleApiError(error)`.

```typescript
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { AppError } from '@/lib/errors/app-errors';

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
      throw new AppError('Missing webhook signature or secret.', 400, 'INVALID_WEBHOOK_SIGNATURE');
    }

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    // Process event...

    return NextResponse.json({ success: true, received: true });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
```

---

## 5. Summary Checklist for Backend Changes

- [ ] All inputs validated via Zod schemas using `.parse()`
- [ ] No manual 400/404/500 `NextResponse.json` in catch blocks
- [ ] Business logic rejections use `throw new AppError(...)`
- [ ] Success responses follow `{ success: true, ... }`
- [ ] Catch block delegates exclusively to `return handleApiError(error);`
