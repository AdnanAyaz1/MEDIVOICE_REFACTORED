try {
  process.loadEnvFile('.env.local');
} catch {}
import { prisma } from '../src/server/lib/prisma';

async function test() {
  const chunks = (await prisma.$queryRawUnsafe(`
    SELECT d.title, dc.heading, dc.content
    FROM document_chunks dc
    JOIN documents d ON d.id = dc.document_id
    WHERE d.clinic_id = '6d096781-b501-4dc7-945c-006ebc294c5a'::uuid
    ORDER BY d.title, dc.chunk_index
  `)) as any[];

  console.log(`Total Chunks: ${chunks.length}`);
  for (const c of chunks) {
    console.log(`=== Document: "${c.title}" | Heading: "${c.heading}" ===`);
    console.log(`${c.content.replace(/\n/g, ' ')}\n`);
  }
}

test().finally(() => process.exit(0));
