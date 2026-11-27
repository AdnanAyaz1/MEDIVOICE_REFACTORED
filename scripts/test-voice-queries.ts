try {
  process.loadEnvFile('.env.local');
} catch {}
import { prisma } from '../src/server/lib/prisma';
import { embedText } from '../src/server/services/embeddings';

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

  console.log('=== TESTING PGVECTOR RETRIEVAL FOR ALL VOICE AGENT QUERIES ===\n');

  for (const q of testQueries) {
    const embedding = await embedText(q);
    const embeddingStr = `[${embedding.join(',')}]`;

    const results = (await prisma.$queryRawUnsafe(`
      SELECT dc.heading, d.title, dc.content,
             1 - (dc.embedding <=> $1::vector) as similarity
      FROM document_chunks dc
      JOIN documents d ON d.id = dc.document_id
      WHERE d.clinic_id = $2::uuid AND dc.embedding IS NOT NULL
      ORDER BY dc.embedding <=> $1::vector ASC
      LIMIT 2
    `, embeddingStr, clinicId)) as any[];

    console.log(`Query: "${q}"`);
    for (const [i, r] of results.entries()) {
      console.log(`  #${i+1} [Sim: ${(r.similarity * 100).toFixed(1)}%] "${r.title}" > "${r.heading}"`);
      console.log(`      Content: ${r.content.slice(0, 160).replace(/\n/g, ' ')}...`);
    }
    console.log('');
  }
}

test().finally(() => process.exit(0));
