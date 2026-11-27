import {
  Mic,
  Calendar,
  MessageSquare,
  Brain,
  Globe,
  Shield,
  BarChart3,
  FileText,
  Plug,
  Upload,
  Settings,
  Phone,
  TrendingDown,
  Clock,
  Zap,
  Building2,
  Smile,
  Stethoscope,
  Siren,
  Smartphone,
  Moon,
  Timer,
  Frown,
} from 'lucide-react';
import type {
  NavLink,
  Stat,
  Feature,
  InteractiveFeature,
  Step,
  ImplementationStep,
  Certification,
  Testimonial,
  Plan,
  FAQ,
  Article,
  TechSpecCategory,
  TechSpecFeature,
  FooterLinks,
  ChatPair,
  QuizQuestion,
  QuizRecommendation,
  Scenario,
} from '@/types/landing';

// ── Navigation ──────────────────────────────────────────────
export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Security', href: '#security' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

// ── Hero ────────────────────────────────────────────────────
export const TRUSTED_LOGOS = [
  'Cerner',
  'Epic',
  'Allscripts',
  'athenahealth',
  'eClinicalWorks',
] as const;

// ── Stats ───────────────────────────────────────────────────
export const STATS: Stat[] = [
  {
    icon: TrendingDown,
    value: '60%',
    label: 'Reduction in Call Handling Time',
    description:
      'Automate routine patient calls and free up your staff for what matters most.',
  },
  {
    icon: Clock,
    value: '24/7',
    label: 'Patient Availability',
    description:
      'Never miss a call. Your AI agent handles inquiries around the clock.',
  },
  {
    icon: Zap,
    value: 'Instant',
    label: 'Prescription Refill Processing',
    description:
      'Patients get immediate answers — no hold times, no callbacks needed.',
  },
];

// ── Features ────────────────────────────────────────────────
export const FEATURES: Feature[] = [
  {
    icon: Mic,
    title: 'Voice Intelligence',
    description:
      'Natural-sounding voices with empathetic tonal modulation, designed specifically to reduce patient anxiety and improve engagement.',
  },
  {
    icon: Calendar,
    title: 'Appointment Scheduling',
    description:
      'Bi-directional EHR integration that handles scheduling, cancellations, and reminders automatically without human intervention.',
  },
  {
    icon: MessageSquare,
    title: 'Smart RAG Responses',
    description:
      'Retrieval-Augmented Generation (RAG) ensures every answer is grounded in your practice\'s specific protocols and medical knowledge base.',
  },
];

export const PLATFORM_FEATURES: Feature[] = [
  {
    icon: Brain,
    title: 'EHR Compatibility',
    description:
      'Integrates with Epic, Cerner, Allscripts, and 50+ other EHR systems.',
  },
  {
    icon: Globe,
    title: 'Multi-Language Support',
    description:
      'Serve diverse patient populations with support for 12+ languages.',
  },
  {
    icon: Shield,
    title: 'Custom Voice Profiles',
    description:
      'Match your practice tone with customizable voice and personality settings.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description:
      'Track call metrics, patient satisfaction, and operational efficiency.',
  },
  {
    icon: FileText,
    title: 'HIPAA-Grade Security',
    description:
      'Enterprise-grade encryption and compliance with healthcare regulations.',
  },
  {
    icon: Plug,
    title: 'API-First Integration',
    description:
      'Connect with your existing tools through our robust REST and webhook APIs.',
  },
];

// ── Voice Demo ──────────────────────────────────────────────
export const VOICE_DEMO_FEATURES = [
  'Medical terminology comprehension',
  'Natural conversation flow with pauses',
  'Multi-language support (12+ languages)',
  'Emotional intelligence and empathy',
] as const;

// ── How It Works ────────────────────────────────────────────
export const STEPS: Step[] = [
  {
    icon: Upload,
    number: '01',
    title: 'Connect',
    description:
      'Integrate with your EHR system and upload your practice knowledge base.',
  },
  {
    icon: Settings,
    number: '02',
    title: 'Configure',
    description:
      'Customize voice, personality, and call flows to match your practice.',
  },
  {
    icon: Phone,
    number: '03',
    title: 'Test',
    description:
      'Run test calls to ensure accuracy and perfect the patient experience.',
  },
  {
    icon: BarChart3,
    number: '04',
    title: 'Optimize',
    description:
      'Monitor performance and continuously improve with AI-powered insights.',
  },
];

// ── Implementation Steps ────────────────────────────────────
export const IMPLEMENTATION_STEPS: readonly ImplementationStep[] = [
  {
    number: 1,
    title: 'Connect',
    description:
      'Integrate your current phone lines and EHR systems with our secure gateway via plug-and-play modules.',
  },
  {
    number: 2,
    title: 'Configure',
    description:
      'Define your triage rules, medical knowledge base, and voice personality through our intuitive dashboard.',
  },
  {
    number: 3,
    title: 'Go Live',
    description:
      'Deploy your AI agents. Monitor live transcripts and see immediate improvements in administrative efficiency.',
  },
];

// ── Security ────────────────────────────────────────────────
export const CERTIFICATIONS: readonly Certification[] = [
  {
    name: 'HIPAA',
    description: 'Full compliance with healthcare data protection',
  },
  {
    name: 'GDPR',
    description: 'European data privacy regulation compliance',
  },
  {
    name: 'SOC 2',
    description: 'Enterprise-grade security controls audited',
  },
  {
    name: 'HITRUST',
    description: 'Healthcare industry security framework',
  },
];

export const SECURITY_FEATURES = [
  'End-to-end encryption for all calls',
  'PHI data never stored on our servers',
  'Annual third-party security audits',
  'Role-based access controls',
] as const;

// ── Testimonials ────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'MediVoice has transformed how we handle patient calls. Our staff can focus on in-person care while the AI handles scheduling and FAQs flawlessly.',
    author: 'Dr. Sarah Chen',
    role: 'Medical Director',
    practice: 'Pacific Health Group',
    rating: 5,
    stat: '40%',
    statLabel: 'fewer missed calls',
  },
  {
    quote:
      'The implementation was surprisingly smooth. Within a week, our AI agent was handling 70% of incoming calls without any human intervention.',
    author: 'Dr. Michael Rodriguez',
    role: 'Practice Owner',
    practice: 'Sunrise Family Medicine',
    rating: 5,
    stat: '70%',
    statLabel: 'calls automated',
  },
  {
    quote:
      'Our patients love the 24/7 availability. They can schedule appointments and get answers at midnight without waiting until morning.',
    author: 'Dr. Emily Watson',
    role: 'Clinic Director',
    practice: 'Atlanta Medical Associates',
    rating: 5,
    stat: '4.9/5',
    statLabel: 'patient satisfaction',
  },
];

// ── Pricing ─────────────────────────────────────────────────
export const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: '$499',
    period: '/month',
    description: 'Perfect for small practices getting started with AI voice.',
    features: [
      'Up to 500 calls/month',
      'Basic scheduling integration',
      'FAQ automation',
      'Email support',
      'Standard analytics',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: '$1,299',
    period: '/month',
    description: 'For growing practices that need advanced features.',
    features: [
      'Unlimited calls',
      'Full EHR integration',
      'Custom voice profiles',
      'Multi-language support',
      'Advanced analytics dashboard',
      'Priority support',
      'Custom call flows',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations with custom requirements.',
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Custom AI training',
      'On-premise deployment option',
      'SLA guarantee',
      'API access',
      'White-label option',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

// ── FAQ ─────────────────────────────────────────────────────
export const FAQS: FAQ[] = [
  {
    question: 'How does MediVoice integrate with our existing EHR?',
    answer:
      'MediVoice integrates with Epic, Cerner, Allscripts, and 50+ other EHR systems through secure HL7/FHIR APIs. Our team handles the entire integration process, typically completing it within 3-5 business days.',
  },
  {
    question: 'Is MediVoice HIPAA compliant?',
    answer:
      'Absolutely. MediVoice is built from the ground up for healthcare compliance. We are fully HIPAA compliant, SOC 2 certified, and undergo annual third-party security audits. All data is encrypted in transit and at rest.',
  },
  {
    question: "Can patients tell they're speaking with an AI?",
    answer:
      "Our voice AI is designed to sound natural and empathetic. While we always disclose that patients are speaking with an AI assistant, the experience is so natural that many patients comment on how helpful and pleasant the interaction is.",
  },
  {
    question: 'How long does implementation take?',
    answer:
      'Most practices are up and running within 5-7 business days. This includes EHR integration, knowledge base setup, voice customization, and testing. Our dedicated implementation team guides you through every step.',
  },
  {
    question: "What happens when the AI can't handle a call?",
    answer:
      "When the AI encounters a complex situation it can't resolve, it seamlessly transfers the call to a human staff member with full context. The patient never experiences a disconnect, and your team has all the information they need.",
  },
  {
    question: "Can I customize the AI's voice and personality?",
    answer:
      "Yes! You can customize the voice tone, speaking pace, personality traits, and even the greeting message to match your practice's brand and style. We offer multiple voice options across genders and accents.",
  },
];

// ── Interactive Features (expandable) ────────────────────────
export const INTERACTIVE_FEATURES: InteractiveFeature[] = [
  {
    icon: Mic,
    title: 'Voice Intelligence',
    shortDescription:
      'Natural-sounding voices with empathetic tonal modulation, designed specifically to reduce patient anxiety.',
    fullDescription:
      'Our proprietary voice engine uses neural TTS with medical-specific fine-tuning. It adapts tone based on patient sentiment — softer for anxious callers, warmer for elderly patients, and clear for non-native speakers.',
    stats: [
      { label: 'Naturalness', value: '97%' },
      { label: 'Languages', value: '12+' },
      { label: 'Voice Options', value: '20+' },
    ],
  },
  {
    icon: Calendar,
    title: 'Appointment Scheduling',
    shortDescription:
      'Bi-directional EHR integration that handles scheduling, cancellations, and reminders automatically.',
    fullDescription:
      'Syncs in real-time with Epic, Cerner, Allscripts, and 50+ EHR systems. Patients can book, reschedule, or cancel appointments without human intervention. Smart conflict resolution prevents double-booking.',
    stats: [
      { label: 'EHR Systems', value: '50+' },
      { label: 'Booking Speed', value: '< 30s' },
      { label: 'No-Show Reduction', value: '45%' },
    ],
  },
  {
    icon: MessageSquare,
    title: 'Smart RAG Responses',
    shortDescription:
      'Retrieval-Augmented Generation ensures every answer is grounded in your practice\'s specific protocols.',
    fullDescription:
      'Our RAG pipeline indexes your clinical protocols, FAQ documents, and knowledge base. Every AI response is citation-backed and medically accurate — never hallucinated. Updates propagate instantly across all channels.',
    stats: [
      { label: 'Accuracy', value: '98.5%' },
      { label: 'Response Time', value: '< 200ms' },
      { label: 'Citation Rate', value: '100%' },
    ],
  },
];

// ── Lab / Articles ──────────────────────────────────────────
export const ARTICLES: Article[] = [
  {
    title: 'The Future of AI in Healthcare',
    description:
      'How voice AI is transforming patient engagement and clinical workflows.',
    category: 'Industry Insights',
    readTime: '5 min read',
    image: '/images/voice-diagnosis.png',
  },
  {
    title: 'Reducing No-Shows with Automated Calls',
    description:
      'Study shows 45% reduction in missed appointments with AI-powered reminders.',
    category: 'Research',
    readTime: '4 min read',
    image: '/images/automated-scheduling.jpg',
  },
  {
    title: 'Patient Satisfaction: Voice vs. Text',
    description:
      'Why patients prefer voice interactions over chatbots for medical inquiries.',
    category: 'Patient Experience',
    readTime: '6 min read',
    image: '/images/patient-satisfaction.jpg',
  },
];

// ── Technical Specifications ─────────────────────────────────
export const TECH_SPECS: TechSpecCategory[] = [
  {
    category: 'AI Engine',
    specs: [
      { label: 'Model', value: 'GPT-4o + Custom Fine-tuned' },
      { label: 'Response Time', value: '< 200ms' },
      { label: 'Accuracy', value: '98.5%' },
      { label: 'Languages', value: '12+' },
    ],
  },
  {
    category: 'Voice',
    specs: [
      { label: 'STT Provider', value: 'Deepgram Nova-2' },
      { label: 'TTS Provider', value: 'Eleven Labs' },
      { label: 'Latency', value: '< 300ms' },
      { label: 'Voice Options', value: '20+ Premium' },
    ],
  },
  {
    category: 'Security',
    specs: [
      { label: 'Encryption', value: 'AES-256 + TLS 1.3' },
      { label: 'Compliance', value: 'HIPAA, SOC 2' },
      { label: 'Data Retention', value: 'Configurable' },
      { label: 'Audit Logs', value: 'Full' },
    ],
  },
];

// ── Tech Specs Features ─────────────────────────────────────
export const TECH_SPECS_FEATURES: TechSpecFeature[] = [
  {
    icon: Zap,
    title: 'Sub-200ms Latency',
    description:
      'Proprietary voice core ensures near-instant response times for natural conversation flow.',
  },
  {
    icon: Globe,
    title: 'FHIR R4 Compliant',
    description:
      'Native support for HL7 FHIR standards for seamless interoperability with modern EHRs.',
  },
  {
    icon: Shield,
    title: 'FIPS 140-2 Encryption',
    description:
      'Government-grade encryption for all data at rest and in transit.',
  },
];

// ── Tech Specs Table ────────────────────────────────────────
export const TECH_SPECS_TABLE = [
  { label: 'Voice Synthesis', value: 'Neural TTS v4.2' },
  { label: 'Speech Recognition', value: '99.2% Accuracy' },
  { label: 'Max Concurrent Calls', value: 'Unlimited (Auto-scaling)' },
  { label: 'API Uptime', value: '99.99% Guaranteed' },
  { label: 'Deployment', value: 'Cloud / Hybrid / On-Prem' },
];

// ── Footer ──────────────────────────────────────────────────
export const FOOTER_LINKS: FooterLinks = {
  Product: ['Features', 'Pricing', 'Integrations', 'API Docs', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  Resources: [
    'Documentation',
    'Help Center',
    'Community',
    'Webinars',
    'Case Studies',
  ],
  Legal: ['Privacy Policy', 'Terms of Service', 'HIPAA Compliance', 'Security'],
};

// ── Shared Animation ────────────────────────────────────────
export const EASE = [0.22, 1, 0.36, 1] as const;

// ── Voice Demo ──────────────────────────────────────────────
export const CHAT_PAIRS: ChatPair[] = [
  {
    user: '"I need to reschedule my physical for next Tuesday. Is Dr. Miller available?"',
    ai: '"I can certainly help with that. Dr. Miller has an opening at 10:15 AM on Tuesday. Shall I book that for you?"',
  },
  {
    user: '"Can you refill my blood pressure medication?"',
    ai: '"I\'ve sent the refill request to your pharmacy. It should be ready for pickup by 3 PM today. Would you like me to confirm with the pharmacy?"',
  },
  {
    user: '"What are the office hours for the downtown location?"',
    ai: '"The downtown office is open Monday through Friday, 8 AM to 6 PM, and Saturday 9 AM to 1 PM. We\'re closed on Sundays."',
  },
];

// ── Live Counter ────────────────────────────────────────────
export const TARGET_COUNT = 1_247_893;

// ── Practice Quiz ───────────────────────────────────────────
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'What type of practice do you run?',
    subtitle: 'This helps us tailor the AI to your specific needs.',
    answers: [
      { label: 'Primary Care', icon: Building2 },
      { label: 'Dental', icon: Smile },
      { label: 'Specialty', icon: Stethoscope },
      { label: 'Urgent Care', icon: Siren },
    ],
  },
  {
    question: 'How many patient calls do you receive per day?',
    subtitle: 'We\'ll recommend the right plan for your volume.',
    answers: [
      { label: 'Under 50', icon: Phone },
      { label: '50-200', icon: Smartphone },
      { label: '200-500', icon: Globe },
      { label: '500+', icon: Building2 },
    ],
  },
  {
    question: 'What\'s your biggest challenge?',
    subtitle: 'We\'ll show you how MediVoice solves it.',
    answers: [
      { label: 'Missed calls', icon: Phone },
      { label: 'After-hours coverage', icon: Moon },
      { label: 'Long hold times', icon: Timer },
      { label: 'Staff burnout', icon: Frown },
    ],
  },
];

export const QUIZ_RECOMMENDATIONS: QuizRecommendation[] = [
  {
    plan: 'Starter',
    price: '$299/mo',
    description: 'Perfect for small practices looking to automate after-hours calls and reduce missed appointments.',
    features: ['500 AI calls/mo', 'Appointment scheduling', 'Basic FAQ responses', 'Email support'],
  },
  {
    plan: 'Professional',
    price: '$599/mo',
    description: 'Ideal for growing practices that need full scheduling, prescription management, and insurance verification.',
    features: ['2,000 AI calls/mo', 'Full scheduling suite', 'Prescription refills', 'Insurance verification', 'Priority support'],
  },
  {
    plan: 'Enterprise',
    price: 'Custom',
    description: 'For large practices and health systems requiring custom integrations, dedicated support, and SLA guarantees.',
    features: ['Unlimited AI calls', 'Custom EHR integrations', 'Dedicated account manager', 'SLA guarantee', 'On-site training'],
  },
];

// ── Interactive Phone ───────────────────────────────────────
export const SCENARIOS: Scenario[] = [
  {
    title: 'Schedule Appointment',
    subtitle: 'Patient books a checkup',
    userSpeech: 'Hi, I\'d like to schedule a routine checkup with Dr. Smith.',
    aiResponse: 'Of course! Dr. Smith has availability on Tuesday at 2:30 PM and Wednesday at 10:00 AM. Which works better for you?',
    icon: Calendar,
  },
  {
    title: 'Refill Prescription',
    subtitle: 'Quick medication refill',
    userSpeech: 'I need to refill my lisinopril prescription.',
    aiResponse: 'I\'ve sent the refill request to your pharmacy. It should be ready for pickup by 3 PM today. Is there anything else you need?',
    icon: FileText,
  },
  {
    title: 'Check Lab Results',
    subtitle: 'Get test results',
    userSpeech: 'Can I get my lab results from last week?',
    aiResponse: 'Your lab results are ready. Dr. Johnson has reviewed them and everything looks normal. Would you like me to send you a copy?',
    icon: Shield,
  },
  {
    title: 'Office Hours',
    subtitle: 'Location information',
    userSpeech: 'What are your office hours for the downtown location?',
    aiResponse: 'The downtown office is open Monday through Friday, 8 AM to 6 PM, and Saturday 9 AM to 1 PM. We\'re closed on Sundays.',
    icon: Clock,
  },
];

// ── Interactive Chat ────────────────────────────────────────
export const AI_RESPONSES: Record<string, string> = {
  appointment: 'I\'d be happy to help you schedule an appointment. What day and time works best for you?',
  prescription: 'I can help with that. Can you tell me which medication you need refilled?',
  results: 'Your lab results are ready. Dr. Johnson has reviewed them and everything looks normal.',
  hours: 'Our office hours are Monday-Friday 8 AM to 6 PM, and Saturday 9 AM to 1 PM.',
  insurance: 'We accept most major insurance plans. Would you like me to verify your coverage?',
  default: 'I understand. Let me help you with that. Can you provide more details?',
};

export const CHAT_SUGGESTIONS = [
  'Schedule an appointment',
  'Refill a prescription',
  'Check lab results',
  'Office hours',
];

export const SOCIAL_LINKS = ['Twitter', 'LinkedIn', 'GitHub'] as const;

