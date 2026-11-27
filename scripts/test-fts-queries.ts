try {
  process.loadEnvFile('.env.local');
} catch {}
import { prisma } from '../src/server/lib/prisma';

async function test() {
  const clinicId = '6d096781-b501-4dc7-945c-006ebc294c5a';
  const testQueries = [
    'Can I eat or drink before surgery?',
    'What should I do with my blood pressure medications before surgery?',
    'How much does a root canal cost?',
    'How much is a tooth extraction?',
    'Do you take Aetna or Delta dental?',
    'Can someone drive me home after sedation?',
    'What are your emergency hours on Saturday?',
    'What is your HIPAA privacy policy?',
  ];

  console.log('=== TESTING ADVANCED FULL-TEXT SEARCH FOR VOICE AGENT ===\n');

  for (const q of testQueries) {
    // 1. Full text search using websearch_to_tsquery and plainto_tsquery
    const results = (await prisma.$queryRawUnsafe(`
      SELECT dc.heading, d.title, dc.content,
             ts_rank_cd(dc.search_vector, plainto_tsquery('english', $1)) as rank
      FROM document_chunks dc
      JOIN documents d ON d.id = dc.document_id
      WHERE d.clinic_id = $2::uuid
        AND (
          dc.search_vector @@ plainto_tsquery('english', $1)
          OR dc.content ILIKE ('%' || $1 || '%')
          OR dc.heading ILIKE ('%' || $1 || '%')
        )
      ORDER BY rank DESC, LENGTH(dc.content) DESC
      LIMIT 3
    `, q, clinicId)) as any[];

    console.log(`Query: "${q}"`);
    if (results.length > 0) {
      for (const [i, r] of results.entries()) {
        console.log(`  [${i+1}] "${r.title}" > "${r.heading}" (rank: ${r.rank})`);
        console.log(`      Snippet: ${r.content.slice(0, 150).replace(/\n/g, ' ')}...`);
      }
    } else {
      console.log('  -> [MISS] No match found');
    }
    console.log('');
  }
}

test().finally(() => process.exit(0));
