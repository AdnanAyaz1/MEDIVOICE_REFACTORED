import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const clinicId = 'dev-clinic-001';

  const docs = [
    { title: 'Office Hours & Services', category: 'general', keywords: '{hours,services,location}', content: 'Our clinic is open Monday-Friday 8:00 AM - 5:00 PM. We offer primary care, preventive screenings, chronic disease management, and minor procedures.' },
    { title: 'Insurance & Billing FAQ', category: 'billing', keywords: '{insurance,billing,payment,copay}', content: 'We accept most major insurance plans. Copays are due at time of service. For uninsured patients, we offer competitive self-pay rates and payment plans.' },
    { title: 'Appointment Scheduling Policy', category: 'appointment', keywords: '{appointment,scheduling,cancellation}', content: 'Appointments can be scheduled online or by calling our office. We require 24-hour notice for cancellations. New patients should arrive 15 minutes early for paperwork.' },
    { title: 'Pre-Visit Instructions', category: 'appointment', keywords: '{pre-visit,preparation,instructions}', content: 'Please bring your insurance card, photo ID, and list of current medications. Fasting may be required for certain lab tests - check with our office when scheduling.' },
    { title: 'Services & Treatments', category: 'services', keywords: '{services,treatments,procedures}', content: 'We offer comprehensive primary care including annual physicals, immunizations, lab work, EKGs, minor surgery, and chronic disease management for diabetes, hypertension, and asthma.' },
    { title: 'Privacy Policy (HIPAA)', category: 'general', keywords: '{privacy,hipaa,confidential}', content: 'We are committed to protecting your health information in accordance with HIPAA regulations. Your medical records are confidential and will only be shared with your explicit consent.' },
  ];

  for (const doc of docs) {
    await prisma.$executeRaw`
      INSERT INTO "Document" ("id", "clinicId", "title", "content", "keywords", "category", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), ${clinicId}, ${doc.title}, ${doc.content}, ${doc.keywords}::text[], ${doc.category}, NOW(), NOW())
    `;
  }

  console.log(`Documents: ${docs.length}`);
  console.log('Document seeding complete!');
}

main()
  .catch((e) => {
    console.error('Document seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
