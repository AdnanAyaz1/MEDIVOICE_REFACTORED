import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Better Auth user (required for StaffUser.authUserId)
  const authUser = await prisma.user.create({
    data: {
      id: 'dev-user-001',
      name: 'Dr. Sarah Chen',
      email: 'admin@medivoice-demo.com',
      emailVerified: true,
      role: 'admin',
    },
  });
  console.log('Auth User:', authUser.email);

  // Create clinic
  const clinic = await prisma.clinic.create({
    data: {
      name: 'MediVoice Demo Clinic',
      phone: '+1 (555) 123-4567',
      address: '123 Medical Center Dr, Suite 100, New York, NY 10001',
      timezone: 'America/New_York',
    },
  });
  console.log('Clinic:', clinic.name);

  // Create staff user linked to auth user
  const staff = await prisma.staffUser.create({
    data: {
      authUserId: authUser.id,
      clinicId: clinic.id,
      email: 'admin@medivoice-demo.com',
      name: 'Dr. Sarah Chen',
      role: 'admin',
    },
  });
  console.log('Staff:', staff.name);

  // Create patients
  const patients = [
    {
      patientId: 'P-00001',
      name: 'Sarah Johnson',
      phone: '+1 (555) 234-5678',
      email: 'sarah.j@email.com',
    },
    {
      patientId: 'P-00002',
      name: 'Mike Chen',
      phone: '+1 (555) 345-6789',
      email: 'mike.c@email.com',
    },
    {
      patientId: 'P-00003',
      name: 'Emily Davis',
      phone: '+1 (555) 456-7890',
      email: 'emily.d@email.com',
    },
    {
      patientId: 'P-00004',
      name: 'James Wilson',
      phone: '+1 (555) 567-8901',
      email: 'james.w@email.com',
    },
    {
      patientId: 'P-00005',
      name: 'Lisa Brown',
      phone: '+1 (555) 678-9012',
      email: 'lisa.b@email.com',
    },
    {
      patientId: 'P-00006',
      name: 'Robert Taylor',
      phone: '+1 (555) 789-0123',
      email: 'robert.t@email.com',
    },
    {
      patientId: 'P-00007',
      name: 'Jennifer Martinez',
      phone: '+1 (555) 890-1234',
      email: 'jennifer.m@email.com',
    },
    {
      patientId: 'P-00008',
      name: 'David Anderson',
      phone: '+1 (555) 901-2345',
      email: 'david.a@email.com',
    },
  ];

  const createdPatients = [];
  for (const p of patients) {
    const patient = await prisma.patient.create({
      data: {
        clinicId: clinic.id,
        ...p,
      },
    });
    createdPatients.push(patient);
  }
  console.log(`Patients: ${createdPatients.length}`);

  // Create calls
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const callData = [
    {
      patientIdx: 0,
      duration: 225,
      outcome: 'completed',
      sentiment: 'positive',
      hoursAgo: 0.5,
      summary:
        'Patient called to confirm upcoming appointment. Discussed pre-appointment instructions.',
    },
    {
      patientIdx: 1,
      duration: 312,
      outcome: 'completed',
      sentiment: 'positive',
      hoursAgo: 1.2,
      summary:
        'Patient requested prescription refill. AI processed request and confirmed with pharmacy.',
    },
    {
      patientIdx: 2,
      duration: 30,
      outcome: 'missed',
      sentiment: null,
      hoursAgo: 2.5,
      summary: null,
    },
    {
      patientIdx: 3,
      duration: 242,
      outcome: 'completed',
      sentiment: 'neutral',
      hoursAgo: 3.1,
      summary:
        'Patient inquired about lab results. AI provided available results and scheduled follow-up.',
    },
    {
      patientIdx: 4,
      duration: 138,
      outcome: 'completed',
      sentiment: 'positive',
      hoursAgo: 4.8,
      summary: 'Patient called to reschedule appointment. New appointment booked for next week.',
    },
    {
      patientIdx: 5,
      duration: 180,
      outcome: 'completed',
      sentiment: 'positive',
      hoursAgo: 6.2,
      summary:
        'Patient asked about office hours and services. AI provided comprehensive information.',
    },
    {
      patientIdx: 6,
      duration: 45,
      outcome: 'transferred',
      sentiment: 'neutral',
      hoursAgo: 7.5,
      summary: 'Patient had billing question. AI transferred to billing department.',
    },
    {
      patientIdx: 7,
      duration: 270,
      outcome: 'completed',
      sentiment: 'positive',
      hoursAgo: 8.9,
      summary:
        'Patient called about insurance coverage. AI looked up verified insurance information.',
    },
    {
      patientIdx: 0,
      duration: 195,
      outcome: 'completed',
      sentiment: 'positive',
      hoursAgo: 25.3,
      summary:
        'Patient called to confirm appointment for next day. Reminder instructions provided.',
    },
    {
      patientIdx: 1,
      duration: 156,
      outcome: 'completed',
      sentiment: 'neutral',
      hoursAgo: 26.8,
      summary: 'Patient called to update contact information. Details updated in system.',
    },
    {
      patientIdx: 3,
      duration: 90,
      outcome: 'missed',
      sentiment: null,
      hoursAgo: 28.1,
      summary: null,
    },
    {
      patientIdx: 4,
      duration: 340,
      outcome: 'completed',
      sentiment: 'positive',
      hoursAgo: 30.5,
      summary:
        'Patient called about post-operative care instructions. AI provided detailed guidance.',
    },
  ];

  for (const call of callData) {
    const createdAt = new Date(today.getTime() - call.hoursAgo * 60 * 60 * 1000);
    await prisma.callLog.create({
      data: {
        clinicId: clinic.id,
        patientId: createdPatients[call.patientIdx].id,
        vapiCallId: `dev-call-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        livekitRoomId: `room-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        patientPhone: createdPatients[call.patientIdx].phone,
        duration: call.duration,
        outcome: call.outcome,
        sentiment: call.sentiment,
        summary: call.summary,
        keyTopics: call.summary ? call.summary.split(' ').slice(0, 5) : [],
        createdAt,
      },
    });
  }
  console.log(`Calls: ${callData.length}`);

  // Create appointments
  const appointmentData = [
    {
      patientIdx: 0,
      patientName: 'Sarah Johnson',
      hoursFromNow: 2,
      status: 'scheduled',
      duration: 30,
    },
    { patientIdx: 1, patientName: 'Mike Chen', hoursFromNow: 5, status: 'scheduled', duration: 45 },
    {
      patientIdx: 3,
      patientName: 'James Wilson',
      hoursFromNow: 24,
      status: 'scheduled',
      duration: 30,
    },
    {
      patientIdx: 4,
      patientName: 'Lisa Brown',
      hoursFromNow: 48,
      status: 'scheduled',
      duration: 60,
    },
    {
      patientIdx: 5,
      patientName: 'Robert Taylor',
      hoursFromNow: 72,
      status: 'scheduled',
      duration: 30,
    },
    {
      patientIdx: 6,
      patientName: 'Jennifer Martinez',
      hoursFromNow: -24,
      status: 'completed',
      duration: 30,
    },
    {
      patientIdx: 7,
      patientName: 'David Anderson',
      hoursFromNow: -48,
      status: 'completed',
      duration: 45,
    },
    {
      patientIdx: 2,
      patientName: 'Emily Davis',
      hoursFromNow: -72,
      status: 'cancelled',
      duration: 30,
    },
  ];

  for (const apt of appointmentData) {
    const date = new Date(now.getTime() + apt.hoursFromNow * 60 * 60 * 1000);
    await prisma.appointment.create({
      data: {
        clinicId: clinic.id,
        patientId: createdPatients[apt.patientIdx].id,
        patientName: apt.patientName,
        patientPhone: createdPatients[apt.patientIdx].phone,
        date,
        duration: apt.duration,
        status: apt.status,
      },
    });
  }
  console.log(`Appointments: ${appointmentData.length}`);

  // Create documents (without content field - Document schema doesn't have it)
  const documentData = [
    {
      title: 'Office Hours & Services',
      category: 'general',
      keywords: ['hours', 'services', 'location'],
      summary:
        'Clinic hours Mon-Fri 8AM-5PM. Primary care, preventive screenings, chronic disease management.',
    },
    {
      title: 'Insurance & Billing FAQ',
      category: 'billing',
      keywords: ['insurance', 'billing', 'payment', 'copay'],
      summary: 'Accepts most major insurance. Copays due at service. Self-pay options available.',
    },
    {
      title: 'Appointment Scheduling Policy',
      category: 'appointment',
      keywords: ['appointment', 'scheduling', 'cancellation'],
      summary: '24-hour cancellation notice required. New patients arrive 15 min early.',
    },
    {
      title: 'Pre-Visit Instructions',
      category: 'appointment',
      keywords: ['pre-visit', 'preparation', 'instructions'],
      summary: 'Bring insurance card, photo ID, medication list. Fasting may be required for labs.',
    },
    {
      title: 'Services & Treatments',
      category: 'services',
      keywords: ['services', 'treatments', 'procedures'],
      summary:
        'Annual physicals, immunizations, lab work, EKGs, minor surgery, chronic disease management.',
    },
    {
      title: 'Privacy Policy (HIPAA)',
      category: 'general',
      keywords: ['privacy', 'hipaa', 'confidential'],
      summary: 'HIPAA compliant. Medical records confidential with explicit consent.',
    },
  ];

  for (const doc of documentData) {
    await prisma.document.create({
      data: {
        clinicId: clinic.id,
        title: doc.title,
        summary: doc.summary,
        keywords: doc.keywords,
        category: doc.category,
        status: 'completed',
      },
    });
  }
  console.log(`Documents: ${documentData.length}`);

  console.log('\nSeeding complete!');
  console.log(`Clinic ID: ${clinic.id}`);
  console.log(`Auth User ID: ${authUser.id}`);
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
