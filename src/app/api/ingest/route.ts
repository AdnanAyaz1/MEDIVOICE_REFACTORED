import { NextRequest, NextResponse } from 'next/server';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';
import { AppError } from '@/lib/errors/app-errors';
import { handleApiError } from '@/lib/errors/handle-api-errors';
import { prisma } from '@/lib/prisma';
import { chunkText } from '@/lib/rag/chunks';
import { embedChunks } from '@/lib/rag/embed';
import { loadCsvFile, loadDocxFile, loadPdfFile, loadTextFile } from '@/lib/rag/loaders';
import { storeDocument } from '@/lib/rag/store';

export async function POST(req: NextRequest) {
  try {
    // 1. Authenticate and authorize clinic admin
    const { clinic } = await getClinicAdmin();

    // 2. Get uploaded file
    const formData = await req.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      throw new AppError('No file provided.', 400, 'NO_FILE_PROVIDED');
    }

    // 2.5. Prevent duplicate document uploads for the same clinic
    const existingDocument = await prisma.document.findFirst({
      where: {
        clinicId: clinic.id,
        fileName: file.name,
      },
      select: { id: true },
    });

    if (existingDocument) {
      throw new AppError(
        `A document named "${file.name}" has already been uploaded.`,
        409,
        'DUPLICATE_DOCUMENT'
      );
    }

    // 3. Extract text based on file type
    let content: string;

    switch (file.name.split('.').pop()?.toLowerCase()) {
      case 'txt':
        content = await loadTextFile(file);
        break;

      case 'docx':
        content = await loadDocxFile(file);
        break;

      case 'pdf':
        content = await loadPdfFile(file);
        break;

      case 'csv': {
        const rows = await loadCsvFile(file);
        content = rows
          .map((row) =>
            Object.entries(row)
              .map(([key, value]) => `${key}: ${value}`)
              .join(', ')
          )
          .join('\n');
        break;
      }

      default:
        throw new AppError(
          'Unsupported file format. Supported formats: txt, docx, pdf, csv.',
          400,
          'UNSUPPORTED_FILE_FORMAT'
        );
    }

    if (!content.trim()) {
      throw new AppError('Document contains no readable text.', 400, 'EMPTY_DOCUMENT');
    }

    // 4. Split extracted text into chunks
    const chunks = await chunkText(content, file.name);

    if (!chunks.length) {
      throw new AppError('No chunks generated from document.', 400, 'NO_CHUNKS_GENERATED');
    }

    // 5. Generate embeddings
    const embeddedChunks = await embedChunks(chunks);

    // 6. Store document and embeddings in PostgreSQL scoped to clinic
    const result = await storeDocument(clinic.id, file.name, embeddedChunks);

    // 7. Return uniform response
    return NextResponse.json({
      success: true,
      fileName: file.name,
      documentId: result.documentId,
      totalCharacters: content.length,
      totalChunks: result.totalChunks,
      embeddingDimensions: embeddedChunks[0]?.embedding.length,
      message: 'Document processed and stored successfully',
    });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
