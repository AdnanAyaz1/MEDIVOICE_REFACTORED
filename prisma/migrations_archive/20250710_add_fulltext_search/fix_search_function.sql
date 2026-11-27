DROP FUNCTION IF EXISTS search_documents(text, text, int);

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
  tsquery_str := regexp_replace(lower(search_query), '\s+', ' | ', 'g');
  
  -- Filter out short words (less than 2 chars)
  tsquery_str := regexp_replace(tsquery_str, '\b\w{1}\b', '', 'g');
  
  -- Clean up extra pipes and spaces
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
