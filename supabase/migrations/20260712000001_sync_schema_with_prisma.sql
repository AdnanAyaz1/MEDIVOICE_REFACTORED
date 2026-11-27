-- MediVoice Schema Sync Migration
-- Migration: 20260712000001_sync_schema_with_prisma
-- Adds missing tables and aligns existing tables with Prisma schema

-- ============================================================
-- 1. FIX CLINICS — add missing columns
-- ============================================================
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT UNIQUE;
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS subscription_status TEXT NOT NULL DEFAULT 'trialing';
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS trial_ends_at TIMESTAMPTZ;

-- ============================================================
-- 2. FIX STAFF_USERS — rename clerk_user_id → auth_user_id
-- ============================================================
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'staff_users' AND column_name = 'clerk_user_id'
  ) AND NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'staff_users' AND column_name = 'auth_user_id'
  ) THEN
    ALTER TABLE staff_users RENAME COLUMN clerk_user_id TO auth_user_id;
    -- Rename the index too
    ALTER INDEX IF EXISTS idx_staff_users_clerk RENAME TO idx_staff_users_auth;
  END IF;
END $$;

-- ============================================================
-- 3. FIX CALL_LOGS — add missing columns
-- ============================================================
ALTER TABLE call_logs ADD COLUMN IF NOT EXISTS patient_id UUID REFERENCES patients(id) ON DELETE SET NULL;
ALTER TABLE call_logs ADD COLUMN IF NOT EXISTS patient_name TEXT;
-- key_topics already exists as TEXT[] in the migration

-- ============================================================
-- 4. FIX APPOINTMENTS — add missing column
-- ============================================================
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS patient_id UUID REFERENCES patients(id) ON DELETE SET NULL;

-- ============================================================
-- 5. CREATE PATIENTS table
-- ============================================================
CREATE TABLE IF NOT EXISTS patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  patient_id TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  date_of_birth TIMESTAMPTZ,
  email TEXT,
  address TEXT,
  insurance_info JSONB,
  medical_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_patients_clinic_patient ON patients(clinic_id, patient_id);
CREATE INDEX IF NOT EXISTS idx_patients_clinic ON patients(clinic_id);
CREATE INDEX IF NOT EXISTS idx_patients_phone ON patients(phone);

-- Add FK from call_logs and appointments to patients
DO $$
BEGIN
  -- call_logs.patient_id FK
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'call_logs_patient_id_fkey'
  ) THEN
    ALTER TABLE call_logs ADD CONSTRAINT call_logs_patient_id_fkey
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE SET NULL;
  END IF;

  -- appointments.patient_id FK
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'appointments_patient_id_fkey'
  ) THEN
    ALTER TABLE appointments ADD CONSTRAINT appointments_patient_id_fkey
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE SET NULL;
  END IF;
END $$;

-- ============================================================
-- 6. RECREATE DOCUMENTS — match Prisma schema structure
-- ============================================================
-- The old migration had a simple documents table with content+embedding.
-- Prisma expects: storageKey, status, fileType, mimeType, etc.
-- We drop and recreate to match Prisma exactly.

-- Drop old documents table and related objects
DROP TABLE IF EXISTS document_chunks CASCADE;
DROP TABLE IF EXISTS document_processing CASCADE;
DROP TABLE IF EXISTS documents CASCADE;

CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  storage_key TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  current_step TEXT,
  file_type TEXT,
  mime_type TEXT,
  file_size INTEGER,
  original_filename TEXT,
  page_count INTEGER,
  summary TEXT,
  keywords TEXT[] DEFAULT '{}',
  category TEXT NOT NULL DEFAULT 'general',
  search_vector TSVECTOR,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  processed_at TIMESTAMPTZ,
  logical_name TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  is_latest BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE INDEX idx_documents_clinic ON documents(clinic_id);
CREATE INDEX idx_documents_category ON documents(category);
CREATE INDEX idx_documents_search ON documents USING GIN(search_vector);

-- ============================================================
-- 7. CREATE DOCUMENT_CHUNKS — vector embeddings per chunk
-- ============================================================
CREATE TABLE document_chunks (
  id TEXT PRIMARY KEY,
  document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  chunk_index INTEGER NOT NULL,
  content TEXT NOT NULL,
  page_start INTEGER,
  page_end INTEGER,
  section TEXT,
  heading TEXT,
  token_count INTEGER,
  keywords TEXT[] DEFAULT '{}',
  embedding VECTOR(1536),
  search_vector TSVECTOR,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX idx_chunks_doc_index ON document_chunks(document_id, chunk_index);
CREATE INDEX idx_chunks_document ON document_chunks(document_id);
CREATE INDEX idx_chunks_search ON document_chunks USING GIN(search_vector);

-- Vector similarity index for embeddings
CREATE INDEX idx_chunks_embedding ON document_chunks
  USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 100);

-- ============================================================
-- 8. CREATE DOCUMENT_PROCESSING — processing pipeline tracking
-- ============================================================
CREATE TABLE document_processing (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  step TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  duration INTEGER,
  error TEXT,
  retry_count INTEGER NOT NULL DEFAULT 0,
  worker_version TEXT NOT NULL DEFAULT '1.0',
  metadata JSONB
);

CREATE INDEX idx_doc_processing_document ON document_processing(document_id);

-- ============================================================
-- 9. CREATE SUBSCRIPTIONS — billing tracking
-- ============================================================
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  stripe_subscription_id TEXT NOT NULL UNIQUE,
  stripe_price_id TEXT NOT NULL,
  stripe_current_period_end TIMESTAMPTZ,
  plan TEXT NOT NULL DEFAULT 'starter',
  status TEXT NOT NULL DEFAULT 'active',
  cancel_at_period_end BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_clinic ON subscriptions(clinic_id);
CREATE INDEX idx_subscriptions_stripe ON subscriptions(stripe_subscription_id);

-- ============================================================
-- 10. ADD RELATIONS TO CLINICS
-- ============================================================
-- patients and subscriptions FKs already defined viaCREATE TABLE

-- ============================================================
-- 11. TRIGGERS for new tables
-- ============================================================
CREATE TRIGGER update_patients_updated_at
  BEFORE UPDATE ON patients
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at
  BEFORE UPDATE ON subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- 12. RLS for new tables
-- ============================================================
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_processing ENABLE ROW LEVEL SECURITY;

-- Clinic isolation policies
CREATE POLICY "patients_isolation" ON patients
  FOR ALL USING (clinic_id = (auth.jwt() ->> 'clinic_id')::uuid);

CREATE POLICY "subscriptions_isolation" ON subscriptions
  FOR ALL USING (clinic_id = (auth.jwt() ->> 'clinic_id')::uuid);

-- Document chunks — join through documents for clinic isolation
CREATE POLICY "document_chunks_isolation" ON document_chunks
  FOR ALL USING (
    document_id IN (
      SELECT id FROM documents WHERE clinic_id = (auth.jwt() ->> 'clinic_id')::uuid
    )
  );

-- Document processing — join through documents for clinic isolation
CREATE POLICY "document_processing_isolation" ON document_processing
  FOR ALL USING (
    document_id IN (
      SELECT id FROM documents WHERE clinic_id = (auth.jwt() ->> 'clinic_id')::uuid
    )
  );

-- ============================================================
-- 13. UPDATE RAG FUNCTION — search chunks instead of documents
-- ============================================================
DROP FUNCTION IF EXISTS search_documents(vector(1536), uuid, int, float);

CREATE OR REPLACE FUNCTION search_documents(
  query_embedding vector(1536),
  p_clinic_id uuid,
  match_count int DEFAULT 5,
  match_threshold float DEFAULT 0.7
)
RETURNS TABLE (
  id uuid,
  title text,
  content text,
  similarity float
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    d.id,
    d.title,
    dc.content,
    1 - (dc.embedding <=> query_embedding) AS similarity
  FROM document_chunks dc
  JOIN documents d ON d.id = dc.document_id
  WHERE d.clinic_id = p_clinic_id
    AND dc.embedding IS NOT NULL
    AND 1 - (dc.embedding <=> query_embedding) > match_threshold
  ORDER BY similarity DESC
  LIMIT match_count;
END;
$$;
