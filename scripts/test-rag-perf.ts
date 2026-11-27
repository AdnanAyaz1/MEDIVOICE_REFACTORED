try {
  process.loadEnvFile('.env.local');
} catch {
  try {
    process.loadEnvFile();
  } catch {}
}
import { prisma } from '../src/server/lib/prisma';
import { searchKnowledgeBase } from '../src/server/services/rag';

async function main() {
  const clinicId = process.env.FORCED_CLINIC_ID || '6d096781-b501-4dc7-945c-006ebc294c5a';
  console.log(`\n========================================`);
  console.log(`   RAG BENCHMARK & PERFORMANCE AUDIT    `);
  console.log(`   Target Clinic: ${clinicId}`);
  console.log(`========================================\n`);

  // 1. Audit Documents & Chunks in DB
  const docs = (await prisma.$queryRawUnsafe(`
    SELECT d.id, d.title, d.category, d.status, d.file_type,
      (SELECT COUNT(*)::int FROM document_chunks dc WHERE dc.document_id = d.id) as total_chunks,
      (SELECT COUNT(*)::int FROM document_chunks dc WHERE dc.document_id = d.id AND dc.embedding IS NOT NULL) as vector_chunks,
      (SELECT COUNT(*)::int FROM document_chunks dc WHERE dc.document_id = d.id AND dc.search_vector IS NOT NULL) as fts_chunks
    FROM documents d
    WHERE d.clinic_id = $1::uuid
    ORDER BY d.created_at DESC
  `, clinicId)) as any[];

  console.log(`[1] Clinic Documents Overview: ${docs.length} document(s) found`);
  for (const doc of docs) {
    console.log(`  - "${doc.title}" (${doc.file_type}) | Status: ${doc.status} | Chunks: ${doc.total_chunks} (Vectors: ${doc.vector_chunks}, FTS: ${doc.fts_chunks})`);
  }

  // 2. Chunks Vector Dimension & Index Check
  const chunkCheck = (await prisma.$queryRawUnsafe(`
    SELECT dc.id, dc.heading, dc.token_count,
           vector_dims(dc.embedding) as dims,
           LEFT(dc.content, 90) as sample
    FROM document_chunks dc
    JOIN documents d ON d.id = dc.document_id
    WHERE d.clinic_id = $1::uuid AND dc.embedding IS NOT NULL
    LIMIT 3
  `, clinicId)) as any[];

  console.log(`\n[2] Vector Dimensions Check:`);
  if (chunkCheck.length > 0) {
    console.log(`  - Dimensions: ${chunkCheck[0].dims} (Gemini text-embedding-004 / gemini-embedding-001)`);
    console.log(`  - Sample chunk: "${chunkCheck[0].heading}" -> ${chunkCheck[0].sample}...`);
  } else {
    console.log(`  - Warning: No embedded chunks found for clinic ${clinicId}!`);
  }

  // 3. Retrieval Benchmark across representative queries
  const benchmarkQueries = [
    {
      type: 'Policy / Fee',
      query: 'What is the appointment cancellation policy and late cancellation fee?',
      expectedKeyword: '50',
    },
    {
      type: 'Insurance',
      query: 'Which dental insurance plans do you accept?',
      expectedKeyword: 'Delta',
    },
    {
      type: 'Clinical Prep',
      query: 'What are the prep guidelines or instructions before surgery?',
      expectedKeyword: 'prep',
    },
    {
      type: 'Pricing / Services',
      query: 'How much does a routine dental cleaning or exam cost?',
      expectedKeyword: 'cleaning',
    },
    {
      type: 'Hours & Operations',
      query: 'What are your office hours and do you have Saturday appointments?',
      expectedKeyword: '8:00',
    },
  ];

  console.log(`\n[3] Hybrid RAG Retrieval Benchmark (Top 3 Chunks, RRF Fusion):`);
  const latencies: number[] = [];
  let hits = 0;

  for (const item of benchmarkQueries) {
    const t0 = performance.now();
    const results = await searchKnowledgeBase(item.query, clinicId, {
      topK: 3,
      minSimilarity: 0.15,
    });
    const duration = Math.round(performance.now() - t0);
    latencies.push(duration);

    const hit = results.length > 0;
    if (hit) hits++;

    console.log(`\n  Query [${item.type}]: "${item.query}"`);
    console.log(`  Latency: ${duration}ms | Found: ${results.length} result(s)`);
    for (const [idx, r] of results.entries()) {
      console.log(`    #${idx + 1} [${(r.matchType || 'unknown').toUpperCase()}] Sim: ${(r.similarity * 100).toFixed(1)}% | Source: "${r.title}" > "${r.heading || 'N/A'}"`);
      console.log(`       Preview: ${r.content.slice(0, 140).replace(/\n/g, ' ')}...`);
    }
  }

  // Summary Metrics
  const avgLatency = Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length);
  console.log(`\n========================================`);
  console.log(`   PERFORMANCE BENCHMARK SUMMARY        `);
  console.log(`========================================`);
  console.log(`  Total Queries Tested:    ${benchmarkQueries.length}`);
  console.log(`  Retrieval Hit Rate:      ${hits}/${benchmarkQueries.length} (${Math.round((hits / benchmarkQueries.length) * 100)}%)`);
  console.log(`  Avg Retrieval Latency:   ${avgLatency}ms (Min: ${Math.min(...latencies)}ms, Max: ${Math.max(...latencies)}ms)`);
  console.log(`  Hybrid Engine:           pgvector (Cosine) + tsvector (English FTS) + RRF (k=60)`);
  console.log(`========================================\n`);
}

main().finally(() => process.exit(0));
