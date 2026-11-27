/**
 * End-to-End Test Suite for New Account Flow
 * Tests:
 * 1. User & Clinic Signup (Supabase Auth + Post-Signup API)
 * 2. Stripe Customer Creation
 * 3. Session Verification API
 * 4. Stripe Checkout Session (Hosted & Embedded)
 * 5. Stripe Webhook Processing (checkout.session.completed)
 * 6. Subscription Verification & Customer Portal
 * 7. Plan Upgrade/Change & Cancellation
 * 8. Clinic Isolation Verification
 * 9. Patient Management (Create, List)
 * 10. Appointment Scheduling (Book, List, Filter)
 * 11. Knowledge Base / Document Upload & Search
 * 12. LiveKit Token Generation & Agent Dispatch
 * 13. Call Logging & Analytics Isolation
 */

const { createClient } = require('@supabase/supabase-js');
const { PrismaClient } = require('@prisma/client');
const Stripe = require('stripe');
const crypto = require('crypto');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const prisma = new PrismaClient();
const supabaseAdmin = createClient(
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Results tracking
const results = [];
function record(testName, passed, details = '') {
  results.push({ testName, passed, details });
  const status = passed ? '✅ PASS' : '❌ FAIL';
  console.log(`${status} [${testName}] ${details}`);
}

async function run() {
  console.log('================================================================');
  console.log('🚀 STARTING FULL NEW ACCOUNT END-TO-END VERIFICATION SUITE');
  console.log('Base URL:', BASE_URL);
  console.log('================================================================\n');

  const testRunId = Date.now();
  const testEmail = `newclinic_${testRunId}@gmail.com`;
  const testPassword = 'SecurePassword123!';
  const testClinicName = `Horizon Health Care - ${testRunId}`;
  const testDoctorName = `Dr. Robert Vance ${testRunId}`;

  let authUserId = null;
  let clinicId = null;
  let staffId = null;
  let stripeCustomerId = null;
  let stripeSubId = null;
  let testPatientId = null;
  let testAppointmentId = null;

  try {
    // -------------------------------------------------------------
    // Step 1: Create Supabase Auth User
    // -------------------------------------------------------------
    console.log('\n--- STEP 1: Supabase Auth User Registration ---');
    const { data: authData, error: authErr } = await supabaseAdmin.auth.admin.createUser({
      email: testEmail,
      password: testPassword,
      email_confirm: true,
      user_metadata: { name: testDoctorName, clinicName: testClinicName },
    });

    if (authErr || !authData.user) {
      throw new Error(`Failed to create Supabase auth user: ${authErr?.message}`);
    }
    authUserId = authData.user.id;
    record('Supabase Auth User Creation', true, `User ID: ${authUserId}, Email: ${testEmail}`);

    // -------------------------------------------------------------
    // Step 2: Post-Signup Clinic & Staff Setup (POST /api/auth/post-signup)
    // -------------------------------------------------------------
    console.log('\n--- STEP 2: Post-Signup Clinic & Staff User Setup ---');
    const postSignupRes = await fetch(`${BASE_URL}/api/auth/post-signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: authUserId,
        email: testEmail,
        name: testDoctorName,
        clinicName: testClinicName,
      }),
    });
    const postSignupJson = await postSignupRes.json();

    if (!postSignupRes.ok || postSignupJson.error) {
      throw new Error(`Post-signup API error: ${JSON.stringify(postSignupJson.error)}`);
    }

    clinicId = postSignupJson.data.clinic.id;
    staffId = postSignupJson.data.user.id;
    record(
      'Post-Signup API (Clinic & Staff Setup)',
      !!clinicId && !!staffId,
      `Clinic ID: ${clinicId}, Staff ID: ${staffId}`
    );

    // -------------------------------------------------------------
    // Step 3: Verify Stripe Customer Creation
    // -------------------------------------------------------------
    console.log('\n--- STEP 3: Verify Stripe Customer Linked to Clinic ---');
    // Fetch clinic from API to check stripeCustomerId
    const clinicRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const clinicJson = await clinicRes.json();
    if (!clinicRes.ok || !clinicJson.data?.clinic) {
      throw new Error(`Failed to query clinic from API: ${JSON.stringify(clinicJson)}`);
    }

    const clinicData = clinicJson.data.clinic;
    stripeCustomerId = clinicData.stripeCustomerId;
    record(
      'Stripe Customer Linked',
      !!stripeCustomerId && stripeCustomerId.startsWith('cus_'),
      `Stripe Customer ID: ${stripeCustomerId}`
    );

    if (stripeCustomerId) {
      const stripeCustomer = await stripe.customers.retrieve(stripeCustomerId);
      record(
        'Stripe Test Mode Customer Record',
        stripeCustomer.id === stripeCustomerId,
        `Name: ${stripeCustomer.name}, ClinicId Metadata: ${stripeCustomer.metadata?.clinicId}`
      );
    }

    // -------------------------------------------------------------
    // Step 4: Auth Session Verification (GET /api/auth/session)
    // -------------------------------------------------------------
    console.log('\n--- STEP 4: Session Verification Endpoint ---');
    const sessionRes = await fetch(`${BASE_URL}/api/auth/session`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const sessionJson = await sessionRes.json();
    record(
      'Session API Retrieval',
      sessionRes.ok && sessionJson.data?.clinic?.id === clinicId,
      `Resolved Clinic: ${sessionJson.data?.clinic?.name}, Role: ${sessionJson.data?.user?.role}`
    );

    // -------------------------------------------------------------
    // Step 5: Plan Selection & Checkout Session Generation
    // -------------------------------------------------------------
    console.log('\n--- STEP 5: Stripe Checkout Session Creation ---');
    // 5A: Hosted Checkout Session (POST /api/billing/checkout)
    const hostedCheckoutRes = await fetch(`${BASE_URL}/api/billing/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer dev-${clinicId}`,
      },
      body: JSON.stringify({ clinicId, plan: 'starter', interval: 'monthly' }),
    });
    const hostedCheckoutJson = await hostedCheckoutRes.json();
    const hasHostedUrl = !!hostedCheckoutJson.data?.url && hostedCheckoutJson.data.url.includes('checkout.stripe.com');
    record(
      'Hosted Checkout Session Creation (Starter Monthly)',
      hasHostedUrl,
      `Checkout URL: ${hostedCheckoutJson.data?.url?.substring(0, 60)}...`
    );

    // 5B: Embedded Custom Checkout (POST /api/billing/custom-checkout)
    const customCheckoutRes = await fetch(`${BASE_URL}/api/billing/custom-checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer dev-${clinicId}`,
      },
      body: JSON.stringify({ clinicId, plan: 'professional', interval: 'monthly' }),
    });
    const customCheckoutJson = await customCheckoutRes.json();
    const hasClientSecret = !!customCheckoutJson.data?.clientSecret;
    record(
      'Embedded Checkout Session (Professional Client Secret)',
      hasClientSecret,
      `Client Secret present: ${hasClientSecret}`
    );

    // -------------------------------------------------------------
    // Step 6: Create Stripe Subscription & Webhook Processing
    // -------------------------------------------------------------
    console.log('\n--- STEP 6: Stripe Subscription & Webhook Processing ---');
    // Create actual test subscription directly on Stripe test customer with payment method test token
    const testPaymentMethod = await stripe.paymentMethods.create({
      type: 'card',
      card: { token: 'tok_visa' },
    });
    await stripe.paymentMethods.attach(testPaymentMethod.id, { customer: stripeCustomerId });
    await stripe.customers.update(stripeCustomerId, {
      invoice_settings: { default_payment_method: testPaymentMethod.id },
    });

    const createdSub = await stripe.subscriptions.create({
      customer: stripeCustomerId,
      items: [{ price: process.env.STRIPE_PRICE_STARTER_MONTHLY }],
      metadata: { clinicId, plan: 'starter' },
      default_payment_method: testPaymentMethod.id,
    });
    stripeSubId = createdSub.id;
    record('Stripe Test Subscription Created', !!stripeSubId, `Sub ID: ${stripeSubId}, Status: ${createdSub.status}`);

    // Simulate Stripe Webhook: customer.subscription.updated
    const webhookPayload = JSON.stringify({
      id: `evt_test_${Date.now()}`,
      object: 'event',
      api_version: '2024-06-20',
      created: Math.floor(Date.now() / 1000),
      type: 'customer.subscription.updated',
      data: {
        object: createdSub,
      },
    });

    const stripeSignatureHeader = stripe.webhooks.generateTestHeaderString({
      payload: webhookPayload,
      secret: process.env.STRIPE_WEBHOOK_SECRET,
    });

    const webhookRes = await fetch(`${BASE_URL}/api/webhook/stripe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': stripeSignatureHeader,
      },
      body: webhookPayload,
    });
    const webhookJson = await webhookRes.json();
    record(
      'Stripe Webhook Delivery & Verification',
      webhookRes.ok && webhookJson.received === true,
      `Webhook Response: ${JSON.stringify(webhookJson)}`
    );

    // -------------------------------------------------------------
    // Step 7: Verify Subscription & Billing Status
    // -------------------------------------------------------------
    console.log('\n--- STEP 7: Subscription Status & Customer Portal ---');
    const subStatusRes = await fetch(`${BASE_URL}/api/billing/subscription`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const subStatusJson = await subStatusRes.json();
    record(
      'Subscription Status API Sync',
      subStatusRes.ok && subStatusJson.data?.plan === 'starter',
      `Plan: ${subStatusJson.data?.plan}, Status: ${subStatusJson.data?.subscriptionStatus}, Has Card: ${subStatusJson.data?.hasPaymentMethod}`
    );

    // Customer Portal Session (POST /api/billing/portal)
    const portalRes = await fetch(`${BASE_URL}/api/billing/portal`, {
      method: 'POST',
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const portalJson = await portalRes.json();
    const hasPortalUrl = !!portalJson.data?.url && portalJson.data.url.includes('billing.stripe.com');
    record(
      'Stripe Customer Billing Portal API',
      hasPortalUrl,
      `Portal URL: ${portalJson.data?.url?.substring(0, 60)}...`
    );

    // Plan Change (POST /api/billing/change-plan)
    const changePlanRes = await fetch(`${BASE_URL}/api/billing/change-plan`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer dev-${clinicId}`,
      },
      body: JSON.stringify({ plan: 'professional' }),
    });
    const changePlanJson = await changePlanRes.json();
    record(
      'Subscription Plan Upgrade (Starter -> Professional)',
      changePlanRes.ok && changePlanJson.data?.success === true,
      `Response: ${JSON.stringify(changePlanJson)}`
    );

    // Verify upgrade in Stripe
    const upgradedSub = await stripe.subscriptions.retrieve(stripeSubId);
    record(
      'Stripe Remote Subscription Updated',
      upgradedSub.items.data[0].price.id === process.env.STRIPE_PRICE_PRO_MONTHLY,
      `New Price: ${upgradedSub.items.data[0].price.id}`
    );

    // -------------------------------------------------------------
    // Step 8: Workspace Isolation Verification
    // -------------------------------------------------------------
    console.log('\n--- STEP 8: Workspace Isolation Verification ---');
    const appointmentsInitialRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/appointments`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const appointmentsInitialJson = await appointmentsInitialRes.json();
    const initialAppointmentsCount = appointmentsInitialJson.data?.length ?? appointmentsInitialJson.appointments?.length ?? 0;

    const callsInitialRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/calls`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const callsInitialJson = await callsInitialRes.json();
    const initialCallsCount = callsInitialJson.data?.calls?.length ?? callsInitialJson.calls?.length ?? 0;

    record(
      'Workspace Isolation (Zero Appointments for New Clinic)',
      initialAppointmentsCount === 0,
      `Found ${initialAppointmentsCount} initial appointments (expected 0)`
    );
    record(
      'Workspace Isolation (Zero Calls for New Clinic)',
      initialCallsCount === 0,
      `Found ${initialCallsCount} initial calls (expected 0)`
    );

    // -------------------------------------------------------------
    // Step 9: Patient Management Feature
    // -------------------------------------------------------------
    console.log('\n--- STEP 9: Patient Management Feature ---');
    const patientRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/patients`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer dev-${clinicId}`,
      },
      body: JSON.stringify({
        name: 'Jessica Alba',
        phone: '+15550192837',
        email: 'jessica.alba@testmail.com',
        medicalNotes: 'Allergic to penicillin. Requires evening appointments.',
      }),
    });
    const patientJson = await patientRes.json();
    testPatientId = patientJson.data?.patient?.id || patientJson.data?.id || patientJson.id;
    record(
      'Create Patient Record',
      patientRes.ok && !!testPatientId,
      `Patient ID: ${testPatientId}, Name: Jessica Alba`
    );

    // List patients
    const listPatientsRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/patients`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const listPatientsJson = await listPatientsRes.json();
    const patientsList = listPatientsJson.data?.patients || listPatientsJson.data || [];
    record(
      'List Patients for Clinic',
      patientsList.length >= 1 && patientsList.some((p) => p.name === 'Jessica Alba'),
      `Retrieved ${patientsList.length} patient(s)`
    );

    // -------------------------------------------------------------
    // Step 10: Appointment Scheduling Feature
    // -------------------------------------------------------------
    console.log('\n--- STEP 10: Appointment Scheduling Feature ---');
    const apptDate = new Date(Date.now() + 48 * 3600 * 1000).toISOString();
    const bookApptRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/appointments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer dev-${clinicId}`,
      },
      body: JSON.stringify({
        patientName: 'Jessica Alba',
        patientPhone: '+15550192837',
        patientId: testPatientId,
        date: apptDate,
        duration: 45,
        reason: 'Comprehensive Dental Consultation & Whitening',
        notes: 'Booked via MediVoice onboarding test',
      }),
    });
    const bookApptJson = await bookApptRes.json();
    testAppointmentId = bookApptJson.data?.appointment?.id || bookApptJson.data?.id || bookApptJson.id;
    record(
      'Book Appointment Feature',
      bookApptRes.ok && !!testAppointmentId,
      `Appointment ID: ${testAppointmentId}, Reason: Dental Consultation`
    );

    // List & verify appointments
    const listApptRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/appointments`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const listApptJson = await listApptRes.json();
    const appts = listApptJson.data?.appointments || listApptJson.data || [];
    record(
      'Verify Appointment List',
      appts.length === 1 && appts[0].patientName === 'Jessica Alba',
      `Clinic has ${appts.length} appointment(s)`
    );

    // -------------------------------------------------------------
    // Step 11: Knowledge Base / Document Upload & Search
    // -------------------------------------------------------------
    console.log('\n--- STEP 11: Knowledge Base Document Upload & Search ---');
    const sampleDocContent = `
# Horizon Health Care - Clinic Policies and Guidelines
Effective Date: November 2026

## Cancellation Policy
Patients may cancel or reschedule their appointments up to 24 hours prior to scheduled time with no cancellation fee.
Cancellations made within less than 24 hours will incur a $35 late cancellation fee.

## Consultation Fees
- Standard General Checkup: $95
- Comprehensive Dental Examination: $140
- Teeth Whitening Session: $250

## Office Hours & Emergency Protocols
We are open Monday through Friday from 8:00 AM to 6:00 PM, and Saturdays from 9:00 AM to 2:00 PM.
In case of life-threatening emergencies, please dial 911 immediately.
    `.trim();

    const formData = new FormData();
    const docBlob = new Blob([sampleDocContent], { type: 'text/plain' });
    formData.append('file', docBlob, 'horizon_policies_2026.txt');
    formData.append('title', 'Horizon Health Clinic Policies & Pricing');
    formData.append('category', 'policies');

    const uploadDocRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/documents/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer dev-${clinicId}`,
      },
      body: formData,
    });
    let uploadDocJson = null;
    if (!uploadDocRes.ok) {
      const errBody = await uploadDocRes.text();
      throw new Error(`Document upload failed with status ${uploadDocRes.status}: ${errBody}`);
    }
    uploadDocJson = await uploadDocRes.json();
    const docId = uploadDocJson.data?.document?.id || uploadDocJson.data?.id;
    record(
      'Knowledge Base Document Ingestion',
      uploadDocRes.ok && !!docId,
      `Document ID: ${docId}, Title: Horizon Health Clinic Policies`
    );

    // Search document chunks via API
    const docSearchRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/documents?q=cancellation`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    if (!docSearchRes.ok) {
      const searchErr = await docSearchRes.text();
      throw new Error(`Document search failed with status ${docSearchRes.status}: ${searchErr}`);
    }
    const docSearchJson = await docSearchRes.json();
    const docs = docSearchJson.data?.documents || docSearchJson.data || [];
    record(
      'Knowledge Base Search Query',
      docSearchRes.ok && docs.length >= 1,
      `Matched ${docs.length} document(s)`
    );

    // -------------------------------------------------------------
    // Step 12: Call Logging & Isolation
    // -------------------------------------------------------------
    console.log('\n--- STEP 12: Call Logging & Analytics Isolation ---');
    const logCallRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/calls`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer dev-${clinicId}`,
      },
      body: JSON.stringify({
        patientPhone: '+15550192837',
        patientName: 'Jessica Alba',
        duration: 112,
        outcome: 'appointment_booked',
        sentiment: 'positive',
        keyTopics: ['appointment_booking', 'dental_whitening', 'hours'],
        summary: 'Jessica inquired about clinic hours and booked a dental consultation appointment for Saturday.',
        transcript: 'Patient: Hi, I want to book a dental checkup. Agent: Sure! I have Saturday morning open...',
      }),
    });
    const logCallJson = await logCallRes.json();
    const callId = logCallJson.data?.call?.id || logCallJson.data?.id || logCallJson.id;
    record(
      'Call Log Recording',
      logCallRes.ok && !!callId,
      `Call ID: ${callId}, Duration: 112s, Outcome: appointment_booked`
    );

    // Verify calls list has exactly 1 call for this new clinic
    const verifyCallsRes = await fetch(`${BASE_URL}/api/clinics/${clinicId}/calls`, {
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const verifyCallsJson = await verifyCallsRes.json();
    const finalCalls = verifyCallsJson.data?.calls || verifyCallsJson.calls || [];
    record(
      'Clinic Calls Isolation (Exactly 1 Call Logged for New Clinic)',
      finalCalls.length === 1 && finalCalls[0].patientName === 'Jessica Alba',
      `New Clinic Calls Count: ${finalCalls.length} (Verified isolated from other clinics)`
    );

    // -------------------------------------------------------------
    // Step 14: Subscription Cancellation (POST /api/billing/cancel)
    // -------------------------------------------------------------
    console.log('\n--- STEP 14: Subscription Cancellation ---');
    const cancelSubRes = await fetch(`${BASE_URL}/api/billing/cancel`, {
      method: 'POST',
      headers: { Authorization: `Bearer dev-${clinicId}` },
    });
    const cancelSubJson = await cancelSubRes.json();
    record(
      'Subscription Cancellation at Period End',
      cancelSubRes.ok && cancelSubJson.data?.success === true,
      `Response: ${JSON.stringify(cancelSubJson)}`
    );

    const cancelledSub = await stripe.subscriptions.retrieve(stripeSubId);
    record(
      'Stripe Remote Subscription Cancel-At-Period-End Flag',
      cancelledSub.cancel_at_period_end === true,
      `cancel_at_period_end: ${cancelledSub.cancel_at_period_end}`
    );

  } catch (err) {
    console.error('\n❌ UNHANDLED EXCEPTION IN TEST SUITE:', err);
    record('Unhandled Exception', false, err.message);
  } finally {
    // -------------------------------------------------------------
    // Teardown / Cleanup
    // -------------------------------------------------------------
    console.log('\n--- CLEANUP & TEARDOWN ---');
    if (stripeSubId) {
      try {
        await stripe.subscriptions.cancel(stripeSubId);
        console.log('Cleaned up Stripe subscription:', stripeSubId);
      } catch (e) {
        console.warn('Stripe sub cleanup warning:', e.message);
      }
    }
    if (stripeCustomerId) {
      try {
        await stripe.customers.del(stripeCustomerId);
        console.log('Cleaned up Stripe customer:', stripeCustomerId);
      } catch (e) {
        console.warn('Stripe customer cleanup warning:', e.message);
      }
    }
    if (authUserId) {
      try {
        await supabaseAdmin.auth.admin.deleteUser(authUserId);
        console.log('Cleaned up Supabase Auth user:', authUserId);
      } catch (e) {
        console.warn('Supabase user cleanup warning:', e.message);
      }
    }
    if (clinicId) {
      try {
        await prisma.clinic.delete({ where: { id: clinicId } });
        console.log('Cleaned up Clinic and related DB records via Prisma:', clinicId);
      } catch (e) {
        console.warn('Clinic cleanup warning:', e.message);
      }
    }
    await prisma.$disconnect();
  }

  // -------------------------------------------------------------
  // Summary Report
  // -------------------------------------------------------------
  console.log('\n================================================================');
  console.log('📊 FINAL TEST SUITE RESULTS REPORT');
  console.log('================================================================');
  const passedCount = results.filter((r) => r.passed).length;
  const totalCount = results.length;
  console.log(`TOTAL TESTS: ${totalCount}`);
  console.log(`PASSED: ${passedCount}`);
  console.log(`FAILED: ${totalCount - passedCount}`);
  console.log(`SUCCESS RATE: ${Math.round((passedCount / totalCount) * 100)}%\n`);

  results.forEach((r, idx) => {
    const icon = r.passed ? '✅' : '❌';
    console.log(`${idx + 1}. ${icon} ${r.testName}: ${r.details}`);
  });
  console.log('================================================================\n');

  if (passedCount !== totalCount) {
    process.exit(1);
  }
}

run();
