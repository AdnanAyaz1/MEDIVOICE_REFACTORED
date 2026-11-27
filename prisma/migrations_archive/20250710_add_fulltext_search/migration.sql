-- Enable pg_trgm extension for fuzzy matching
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Drop the unused embedding column
ALTER TABLE "Document" DROP COLUMN IF EXISTS "embedding";

-- Add new columns to Document table
ALTER TABLE "Document" ADD COLUMN "keywords" TEXT[] DEFAULT '{}';
ALTER TABLE "Document" ADD COLUMN "category" TEXT DEFAULT 'general';

-- Add searchVector column (tsvector for full-text search)
ALTER TABLE "Document" ADD COLUMN "searchVector" tsvector;

-- Create GIN index for fast full-text search
CREATE INDEX idx_document_search_vector ON "Document" USING GIN("searchVector");

-- Create index for category filtering
CREATE INDEX idx_document_category ON "Document"("category");

-- Create trigger to auto-update searchVector when title or content changes
CREATE OR REPLACE FUNCTION update_document_search_vector()
RETURNS TRIGGER AS $$
BEGIN
  NEW."searchVector" := 
    setweight(to_tsvector('english', COALESCE(NEW.title, '')), 'A') ||
    setweight(to_tsvector('english', COALESCE(NEW.content, '')), 'B') ||
    setweight(to_tsvector('english', COALESCE(array_to_string(NEW.keywords, ' '), '')), 'A');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_search_vector
  BEFORE INSERT OR UPDATE OF title, content, keywords
  ON "Document"
  FOR EACH ROW
  EXECUTE FUNCTION update_document_search_vector();

-- Create function to search documents with ranking
CREATE OR REPLACE FUNCTION search_documents(
  search_query TEXT,
  clinic_id TEXT,
  max_results INT DEFAULT 3
)
RETURNS TABLE (
  id TEXT,
  title TEXT,
  content TEXT,
  rank REAL
) AS $$
DECLARE
  tsquery_str TEXT;
BEGIN
  -- Convert search query to tsquery format: "office hours" -> "office | hours"
  tsquery_str := regexp_replace(
    lower(search_query),
    '\s+',
    ' | ',
    'g'
  );
  
  -- Filter out short words (less than 2 chars)
  tsquery_str := regexp_replace(tsquery_str, '\b\w{1}\b', '', 'g');
  -- Clean up extra spaces
  tsquery_str := regexp_replace(tsquery_str, '\s*\|\s*', ' | ', 'g');
  tsquery_str := regexp_replace(tsquery_str, '^\s*\|\s*|\s*\|\s*$', '', 'g');
  tsquery_str := regexp_replace(tsquery_str, '\s+', ' ', 'g');
  tsquery_str := trim(tsquery_str);
  
  -- Only proceed if we have a valid query
  IF tsquery_str = '' OR tsquery_str IS NULL THEN
    RETURN;
  END IF;
  
  RETURN QUERY
  SELECT 
    d.id,
    d.title,
    d.content,
    ts_rank_cd(d."searchVector", to_tsquery('english', tsquery_str))::REAL as rank
  FROM "Document" d
  WHERE d."clinicId" = clinic_id
    AND d."searchVector" @@ to_tsquery('english', tsquery_str)
  ORDER BY rank DESC
  LIMIT max_results;
END;
$$ LANGUAGE plpgsql;

-- Create function for fuzzy search (when full-text finds nothing)
CREATE OR REPLACE FUNCTION fuzzy_search_documents(
  search_query TEXT,
  clinic_id TEXT,
  max_results INT DEFAULT 3,
  similarity_threshold REAL DEFAULT 0.1
)
RETURNS TABLE (
  id TEXT,
  title TEXT,
  content TEXT,
  similarity REAL
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    d.id,
    d.title,
    d.content,
    GREATEST(
      similarity(d.title, search_query),
      similarity(d.content, search_query)
    ) as sim
  FROM "Document" d
  WHERE d."clinicId" = clinic_id
    AND (
      similarity(d.title, search_query) > similarity_threshold
      OR similarity(d.content, search_query) > similarity_threshold
    )
  ORDER BY sim DESC
  LIMIT max_results;
END;
$$ LANGUAGE plpgsql;
