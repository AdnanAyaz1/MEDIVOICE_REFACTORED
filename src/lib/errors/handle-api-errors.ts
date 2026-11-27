import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client"; 
import { AppError } from "./app-errors"; 
import Stripe from "stripe";

export function handleApiError(error: unknown) {
  // 1. Application errors
  if (error instanceof AppError) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        code: error.code,
      },
      { status: error.statusCode }
    );
  }

  // 2. Zod validation errors
  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        success: false,
        error: "Validation failed",
        code: "VALIDATION_ERROR",
        details: error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  // 3. Prisma known database errors
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        return NextResponse.json(
          {
            success: false,
            error: "A record with this information already exists.",
            code: "DUPLICATE_RECORD",
          },
          { status: 409 }
        );

      case "P2003":
      case "P2014":
        return NextResponse.json(
          {
            success: false,
            error: "This operation conflicts with existing relationships.",
            code: "RELATION_CONFLICT",
          },
          { status: 409 }
        );

      case "P2025":
        return NextResponse.json(
          {
            success: false,
            error: "The requested record was not found.",
            code: "RECORD_NOT_FOUND",
          },
          { status: 404 }
        );

      case "P2034":
        return NextResponse.json(
          {
            success: false,
            error: "A concurrent database operation prevented this request.",
            code: "TRANSACTION_CONFLICT",
          },
          { status: 409 }
        );
    }
  }

  // 4. Invalid JSON
  if (error instanceof SyntaxError) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid JSON request body.",
        code: "INVALID_JSON",
      },
      { status: 400 }
    );
  }

  // 5. Stripe errors
if (error instanceof Stripe.errors.StripeError) {
  console.error("Stripe Error:", {
    type: error.type,
    code: error.code,
    message: error.message,
    requestId: error.requestId,
  });

  if (error instanceof Stripe.errors.StripeSignatureVerificationError) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid webhook signature.",
        code: "INVALID_WEBHOOK_SIGNATURE",
      },
      { status: 400 }
    );
  }

  if (error instanceof Stripe.errors.StripeCardError) {
    return NextResponse.json(
      {
        success: false,
        error: "Your payment could not be processed.",
        code: "PAYMENT_FAILED",
      },
      { status: 402 }
    );
  }

  if (error instanceof Stripe.errors.StripeRateLimitError) {
    return NextResponse.json(
      {
        success: false,
        error: "Payment service is temporarily busy. Please try again.",
        code: "PAYMENT_SERVICE_BUSY",
      },
      { status: 503 }
    );
  }

  if (error instanceof Stripe.errors.StripeConnectionError) {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to connect to the payment service.",
        code: "PAYMENT_SERVICE_UNAVAILABLE",
      },
      { status: 503 }
    );
  }

  if (error instanceof Stripe.errors.StripeAPIError) {
    return NextResponse.json(
      {
        success: false,
        error: "The payment service encountered an error.",
        code: "PAYMENT_SERVICE_ERROR",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      success: false,
      error: "Unable to process the payment request.",
      code: "PAYMENT_REQUEST_ERROR",
    },
    { status: 500 }
  );
}

  // 5. Unexpected errors
  console.error("Unhandled API Error:", error);

  return NextResponse.json(
    {
      success: false,
      error: "Something went wrong. Please try again later.",
      code: "INTERNAL_SERVER_ERROR",
    },
    { status: 500 }
  );
}